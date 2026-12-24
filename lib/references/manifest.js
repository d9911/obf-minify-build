import { createHash } from 'node:crypto';
import path from 'node:path/posix';
import { HASHED_EXTENSIONS } from '../build/extensions.js';
import { rewriteCssReferences } from './css.js';
import { rewriteHtmlReferences } from './html.js';
import { rewriteJavaScriptReferences } from './javascript.js';
import { rewriteJsonReferences } from './json.js';

// Eight hexadecimal characters of SHA-256 are enough to tell versions apart.
const HASH_LENGTH = 8;

const REWRITERS = new Map([
  ['.html', rewriteHtmlReferences],
  ['.css', (source, owner, manifest) => (
    rewriteCssReferences(source, owner, manifest)
  )],
  ['.js', rewriteJavaScriptReferences],
  ['.webmanifest', (source, owner, manifest) => (
    rewriteJsonReferences(source, owner, manifest)
  )],
]);

export function rewriteReferences(files, manifest, warnings) {
  const rewritten = new Map();
  for (const [relativePath, content] of files) {
    const rewrite = REWRITERS.get(path.extname(relativePath).toLowerCase());
    rewritten.set(
      manifest[relativePath] ?? relativePath,
      rewrite
        ? rewrite(content.toString('utf8'), relativePath, manifest, warnings)
        : content,
    );
  }
  return rewritten;
}

function sha256(...parts) {
  const hash = createHash('sha256');
  for (const part of parts) hash.update(part);
  return hash.digest('hex');
}

// Maps every hashed file to its new name. The hash covers the file and all local
// files it refers to: when a dependency changes, its importers are renamed too.
export function createManifest(files, keepsName = () => false) {
  const hashed = new Map(
    [...files].filter(([relativePath]) => (
      HASHED_EXTENSIONS.has(path.extname(relativePath).toLowerCase())
      && !keepsName(relativePath)
    )),
  );
  const digests = new Map();
  const dependencies = new Map();

  for (const [relativePath, content] of hashed) {
    digests.set(relativePath, sha256(content));
    const found = new Set();
    // A manifest that rewrites nothing and records what was asked for.
    const recorder = new Proxy({}, {
      get(_, target) {
        if (hashed.has(target)) found.add(target);
        return undefined;
      },
    });
    REWRITERS.get(path.extname(relativePath).toLowerCase())
      ?.(content.toString('utf8'), relativePath, recorder, []);
    dependencies.set(relativePath, found);
  }

  const manifest = {};
  for (const [relativePath, content] of hashed) {
    const reachable = new Set([relativePath]);
    for (const current of reachable) {
      for (const dependency of dependencies.get(current)) reachable.add(dependency);
    }
    reachable.delete(relativePath);
    const parts = [...reachable].sort()
      .map(dependency => `\0${dependency}\0${digests.get(dependency)}`);
    const hash = sha256(content, ...parts).slice(0, HASH_LENGTH);
    const extension = path.extname(relativePath);
    manifest[relativePath] = (
      `${relativePath.slice(0, -extension.length)}.${hash}${extension}`
    );
  }
  return manifest;
}
