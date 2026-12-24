import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { chromium } from 'playwright';
import {
  createPackedConsumer,
  runInstalledCli,
} from '../helpers/packed-consumer.js';
import { projectRoot } from '../helpers/project.js';
import { serveDirectory } from '../helpers/static-server.js';

async function listFiles(root, directory = root) {
  const files = [];
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    const absolutePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...await listFiles(root, absolutePath));
    } else if (entry.isFile()) {
      files.push(path.relative(root, absolutePath).split(path.sep).join('/'));
    }
  }
  return files.sort();
}

test('packed package builds and runs a real TypeScript SPA', { timeout: 120_000 }, async t => {
  const fixture = path.join(projectRoot, 'examples', 'task-list');
  const consumer = await createPackedConsumer(t, fixture, {
    installTypeScript: true,
  });

  assert.match(consumer.tarball, /obf-minify-build-\d+\.\d+\.\d+[\w.-]*\.tgz$/);
  const build = runInstalledCli(
    consumer.root,
    ['--src', 'src', '--out', 'dist'],
    { cwd: consumer.root, env: consumer.env },
  );
  assert.match(build.stdout, /Build complete/);

  const outputDirectory = path.join(consumer.root, 'dist');
  const files = await listFiles(outputDirectory);
  assert.ok(files.some(file => /^ts\/app\.[a-f0-9]{8}\.js$/.test(file)));
  assert.ok(files.some(file => /^ts\/store\.[a-f0-9]{8}\.js$/.test(file)));
  assert.ok(files.some(file => /^ts\/ready\.[a-f0-9]{8}\.js$/.test(file)));
  assert.ok(files.some(file => /^css\/app\.[a-f0-9]{8}\.css$/.test(file)));
  assert.ok(files.some(file => /^css\/theme\.[a-f0-9]{8}\.css$/.test(file)));
  assert.ok(files.some(file => /^assets\/grid\.[a-f0-9]{8}\.svg$/.test(file)));
  assert.ok(!files.includes('ts/app.js'));
  assert.ok(!files.includes('css/app.css'));
  assert.ok(!files.includes('assets/grid.svg'));

  const textFiles = files.filter(file => /\.(?:html|css|js)$/.test(file));
  for (const file of textFiles) {
    const content = await readFile(path.join(outputDirectory, file), 'utf8');
    assert.doesNotMatch(
      content,
      /(?:\.\/)?(?:app|store|ready|theme)\.(?:js|css)|grid\.svg|logo\.svg/,
      `Unhashed local reference remains in ${file}`,
    );
  }

  const { origin } = await serveDirectory(t, outputDirectory);
  const browser = await chromium.launch({ headless: true });
  t.after(() => browser.close());
  const page = await browser.newPage();
  const failures = [];

  page.on('pageerror', error => failures.push(`pageerror: ${error.message}`));
  page.on('console', message => {
    if (message.type() === 'error') failures.push(`console: ${message.text()}`);
  });
  page.on('response', response => {
    if (response.url().startsWith(origin) && response.status() >= 400) {
      failures.push(`response: ${response.status()} ${response.url()}`);
    }
  });

  await page.goto(origin, { waitUntil: 'networkidle' });
  const progress = page.getByTestId('progress');
  const boxes = page.getByTestId('tasks').getByRole('checkbox');
  assert.equal(await progress.textContent(), '2 of 5 done');

  await page.getByTestId('title').fill('Write to the first visitors');
  await page.getByTestId('add').click();
  assert.equal(await progress.textContent(), '2 of 6 done');

  await page.getByRole('button', { name: 'Delete: Click every link' }).click();
  await page.getByRole('radio', { name: 'To do' }).check();
  assert.deepEqual(
    await page.getByTestId('tasks').locator('span').allTextContents(),
    ['Add text descriptions to images', 'Compress the code', 'Write to the first visitors'],
  );

  await page.reload({ waitUntil: 'networkidle' });
  assert.equal(await progress.textContent(), '2 of 5 done');
  for (let index = 0; index < await boxes.count(); index += 1) {
    await boxes.nth(index).check();
  }
  // This block comes from a module that is loaded on demand.
  await page.getByTestId('ready').getByText('Everything is ready').waitFor();
  assert.equal(
    await page.getByTestId('logo').evaluate(image => image.naturalWidth > 0),
    true,
  );
  assert.match(
    await page.locator('.task--done').first().evaluate(
      element => (
        element.ownerDocument.defaultView.getComputedStyle(element).backgroundImage
      ),
    ),
    /grid\.[a-f0-9]{8}\.svg#dots/,
  );
  assert.deepEqual(failures, []);
});
