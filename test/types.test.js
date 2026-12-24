import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { promisify } from 'node:util';
import { projectRoot } from './helpers/project.js';

test('type declarations describe the options and the result of build()', async t => {
  // Inside the project, so the package can be imported by its own name.
  const folder = await mkdtemp(path.join(projectRoot, 'test', 'types-'));
  t.after(() => rm(folder, { recursive: true, force: true }));
  const file = path.join(folder, 'example.ts');
  await writeFile(file, `
    import { build, type BuildResult } from 'obf-minify-build';
    const result: BuildResult = await build({ src: 'src', noHashFor: ['sw.js'] });
    const saved: number = result.sizes.source - result.sizes.output;
    const name: string | undefined = result.manifest['app.js'];
    // @ts-expect-error An unknown option is a mistake.
    await build({ sorce: 'src' });
    export { name, saved };
  `);

  const compiler = path.join(projectRoot, 'node_modules', 'typescript', 'bin', 'tsc');
  const { stdout } = await promisify(execFile)(process.execPath, [
    compiler, file, '--noEmit', '--strict', '--target', 'ES2022',
    '--module', 'NodeNext', '--moduleResolution', 'NodeNext',
  ], { cwd: folder }).catch(error => assert.fail(error.stdout || error.message));
  assert.equal(stdout, '');
});
