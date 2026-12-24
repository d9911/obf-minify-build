import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { readFile, writeFile } from 'node:fs/promises';
import { get } from 'node:http';
import path from 'node:path';
import test from 'node:test';
import { parseArguments } from '../lib/cli/arguments.js';
import { choosePort } from '../lib/cli/choose-port.js';
import { describeBuild } from '../lib/cli/report.js';
import { findPortUsers, parseLsof, parseNetstat } from '../lib/dev/port.js';
import { serveFolder } from '../lib/dev/server.js';
import { createFixture, projectRoot } from './helpers/project.js';

// Sends the path as it is; fetch() would remove "../" before the request.
function request(url, requestPath) {
  return new Promise((resolve, reject) => {
    const { hostname, port } = new URL(url);
    get({ hostname, port, path: requestPath }, response => {
      let body = '';
      response.on('data', chunk => { body += chunk; });
      response.on('end', () => resolve({
        status: response.statusCode,
        type: response.headers['content-type'],
        body,
      }));
    }).on('error', reject);
  });
}

async function stop(child) {
  if (child.exitCode !== null || child.signalCode !== null) return;
  const exited = once(child, 'exit');
  child.kill();
  await exited;
}

function waitForOutput(child, pattern) {
  return new Promise((resolve, reject) => {
    let output = '';
    const timer = setTimeout(() => {
      reject(new Error(`No ${pattern} in:\n${output}`));
    }, 15_000);
    const read = chunk => {
      output += chunk;
      const match = output.match(pattern);
      if (!match) return;
      clearTimeout(timer);
      child.stdout.off('data', read);
      child.stderr.off('data', read);
      resolve(match);
    };
    child.stdout.on('data', read);
    child.stderr.on('data', read);
  });
}

test('the local server shows only files of its folder', async t => {
  const { src } = await createFixture(t, {
    'index.html': '<h1>Home</h1>',
    'app.js': 'window.a = 1;',
    'docs/index.html': '<h1>Docs</h1>',
    '../secret.txt': 'secret',
  });
  const { url, close } = await serveFolder({ root: src, port: 0 });
  try {
    assert.match((await request(url, '/')).body, /Home/);
    assert.match((await request(url, '/app.js?v=1')).type, /text\/javascript/);
    assert.equal((await request(url, '/docs')).status, 302);
    assert.match((await request(url, '/docs/')).body, /Docs/);
    assert.equal((await request(url, '/missing.js')).status, 404);
    for (const address of ['/../secret.txt', '/%2e%2e/secret.txt', '/%', '/a%00b']) {
      assert.equal((await request(url, address)).status, 400, address);
    }

    const port = Number(new URL(url).port);
    await assert.rejects(serveFolder({ root: src, port }), /is busy.*--port/);
  } finally {
    await close();
  }
});

test('--serve builds again after a change and survives a broken file', async t => {
  const { root, src, out } = await createFixture(t, { 'index.html': '<h1>First</h1>' });
  const child = spawn(
    process.execPath,
    [
      path.join(projectRoot, 'bin', 'cli.js'),
      '--src', src, '--out', out, '--serve', '--port', '0',
    ],
    { cwd: root },
  );

  // Windows cannot delete the folder of the test while the server runs in it.
  try {
    const [, url] = await waitForOutput(child, /Open (\S+)[\s\S]*Waiting for changes/);
    assert.match((await request(url, '/')).body, /First/);

    const failed = waitForOutput(child, /Error: index\.html: unterminated HTML tag/);
    await writeFile(path.join(src, 'index.html'), '<h1 class="broken>');
    await failed;
    assert.match((await request(url, '/')).body, /First/);

    const built = waitForOutput(child, /HTML, CSS, JS:/);
    await writeFile(path.join(src, 'index.html'), '<h1>Second page</h1>');
    await built;
    assert.match(await readFile(path.join(out, 'index.html'), 'utf8'), /Second/);
  } finally {
    await stop(child);
  }
});

test('the port must be a real port number', () => {
  assert.equal(parseArguments(['--serve', '--port', '3000']).port, 3000);
  for (const value of ['abc', '70000', '1.5']) {
    assert.throws(() => parseArguments(['--port', value]), /number from 0 to 65535/);
  }
});

test('the report shows both sizes and explains why the code has grown', () => {
  const result = {
    files: { html: 1, css: 0, js: 1, assets: 0, copied: 0 },
    outputDir: '/site',
    sizes: { source: 2000, output: 1500 },
  };
  assert.deepEqual(describeBuild(result, {}), [
    'Build complete: 2 files → /site',
    'HTML, CSS, JS: 2.0 kB → 1.5 kB (-25%)',
  ]);

  const grown = { ...result, sizes: { source: 900, output: 1200 } };
  assert.match(describeBuild(grown, {}).join('\n'), /\(\+33%\)\n.*--skip-obfuscation/);
  assert.equal(describeBuild(grown, { inlineAll: true }).length, 2);
});

async function occupyPort(t) {
  const child = spawn(process.execPath, ['-e', `
    const server = require('node:http').createServer();
    server.listen(0, '127.0.0.1', () => console.log('port ' + server.address().port));
  `]);
  t.after(() => stop(child));
  const [, port] = await waitForOutput(child, /port (\d+)/);
  return { child, port: Number(port) };
}

test('a busy port is freed only after "yes"', async t => {
  const { child, port } = await occupyPort(t);
  const lines = [];
  const options = { isInteractive: true, log: line => lines.push(line) };
  const users = await findPortUsers(port);

  const other = await choosePort(port, { ...options, confirm: async () => false });
  assert.ok(other > port);
  assert.equal(child.exitCode ?? child.signalCode, null);
  assert.equal(lines.at(-1), `Using port ${other} instead.`);

  await assert.rejects(choosePort(port, { isInteractive: false }), /is busy.*--port/);

  if (users.length === 0) {
    t.diagnostic('The system does not tell which program uses the port');
    return;
  }
  assert.equal(users[0].pid, child.pid);
  assert.match(lines[0], new RegExp(`used by .*PID ${child.pid}`));
  assert.equal(await choosePort(port, { ...options, confirm: async () => true }), port);
});

test('programs are read from the output of lsof and netstat', () => {
  assert.deepEqual(parseLsof('p412\ncnode\nf23\np98\ncPython\n'), [
    { pid: 412, name: 'node' },
    { pid: 98, name: 'Python' },
  ]);
  assert.deepEqual(parseNetstat([
    '  Proto  Local Address    Foreign Address   State        PID',
    '  TCP    127.0.0.1:8080   0.0.0.0:0         LISTENING    412',
    '  TCP    [::]:8080        [::]:0            ABH\u00d6REN    412',
    '  TCP    127.0.0.1:8080   127.0.0.1:50123   ESTABLISHED  412',
    '  TCP    127.0.0.1:18080  0.0.0.0:0         LISTENING    77',
  ].join('\r\n'), 8080), [412]);
});
