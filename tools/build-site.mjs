// Builds the project page with the package itself: src/ and the engine from
// lib/transform/ go through build(), the result is written to build/.
// Usage: node tools/build-site.mjs  (no dependencies)
import { cp, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from '../lib/index.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const temporary = await mkdtemp(path.join(tmpdir(), 'obf-minify-build-site-'));

try {
  await cp(path.join(root, 'src'), temporary, { recursive: true });
  await cp(path.join(root, 'lib', 'transform'), path.join(temporary, 'engine'), {
    recursive: true,
  });
  const result = await build({
    cwd: root,
    src: temporary,
    out: 'build',
    skipObfuscation: true,
  });
  if (result.warnings.length > 0) throw new Error(result.warnings.join('\n'));
  const total = Object.values(result.files).reduce((sum, count) => sum + count, 0);
  console.log(`Site: ${total} files in ${result.outputDir}`);
} finally {
  await rm(temporary, { recursive: true, force: true });
}
