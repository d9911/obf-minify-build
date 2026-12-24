import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { createFixture, projectRoot, runCli } from './helpers/project.js';

test('help exits successfully without reading a source directory', () => {
  const result = runCli(['--help'], { cwd: tmpdir() });

  assert.equal(result.status, 0);
  assert.match(result.stdout, /Usage: (?:npx )?obf-minify-build/);
  assert.equal(result.stderr, '');
});

test('missing source exits with an actionable error', () => {
  const result = runCli([
    '--src',
    '/definitely/missing/obf-minify-build-source',
    '--out',
    '/tmp/obf-minify-build-unused',
  ]);

  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Source directory does not exist/);
});

test('version prints the package version', async () => {
  const { version } = JSON.parse(
    await readFile(path.join(projectRoot, 'package.json'), 'utf8'),
  );
  const result = runCli(['--version'], { cwd: tmpdir() });

  assert.equal(result.status, 0);
  assert.equal(result.stdout.trim(), version);
  assert.equal(result.stderr, '');
});

test('unknown options fail before starting a build', () => {
  const result = runCli(['--unknown']);

  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Unknown option: --unknown/);
});

test('options that require values report a concise error', () => {
  const result = runCli(['--src']);

  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /--src requires a value/);
});

test('CLI awaits a successful build with paths containing spaces', async t => {
  const { src, out } = await createFixture(t, {
    'index.html': '<h1> CLI works </h1>',
  });

  const result = runCli(['--src', src, '--out', out]);

  assert.equal(result.status, 0);
  assert.match(result.stdout, /Build complete/);
  assert.equal(await readFile(path.join(out, 'index.html'), 'utf8'), '<h1>CLI works</h1>');
});

test('--no-hash keeps file names and --no-hash-for keeps the listed ones', async t => {
  const { src, out } = await createFixture(t, {
    'app.js': 'navigator.serviceWorker.register("sw.js");',
    'sw.js': 'self.ready = true;',
  });

  const hashed = runCli(['--src', src, '--out', out]);
  assert.match(hashed.stderr, /app\.js: renamed files are still used.*sw\.js/);

  const partly = runCli(['--src', src, '--out', out, '--no-hash-for', 'sw.js']);
  assert.equal(partly.stderr, '');
  assert.match((await readdir(out)).join(), /^app\.[a-f0-9]{8}\.js,sw\.js$/);

  runCli(['--src', src, '--out', out, '--no-hash']);
  assert.deepEqual((await readdir(out)).sort(), ['app.js', 'sw.js']);
});

test('--no-make remains accepted as a deprecated no-op', async t => {
  const { src, out } = await createFixture(t, {
    'index.html': '<p>compatibility</p>',
  });

  const result = runCli(['--no-make', '--src', src, '--out', out]);

  assert.equal(result.status, 0);
  assert.match(result.stderr, /--no-make is deprecated/);
});

test('TypeScript CLI error explains how to install the optional peer', async t => {
  const { root, src, out } = await createFixture(t, {
    'app.ts': 'const answer: number = 42;',
  });

  const result = runCli(['--src', src, '--out', out], { cwd: root });

  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /npm install --save-dev typescript/);
});
