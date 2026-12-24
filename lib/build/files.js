import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

// Service files that never belong to a published site.
const IGNORED_NAMES = new Set([
  '.git',
  '.gitkeep',
  '.keep',
  '.DS_Store',
  'Icon\r',
  'Thumbs.db',
  'desktop.ini',
]);

// Relative paths use "/" on every platform, like the URLs that refer to them.
export async function discoverFiles(root) {
  const discovered = [];

  async function visit(directory, prefix) {
    const entries = await readdir(directory, { withFileTypes: true });
    entries.sort((left, right) => left.name.localeCompare(right.name));

    for (const entry of entries) {
      if (IGNORED_NAMES.has(entry.name)) continue;
      const relativePath = `${prefix}${entry.name}`;
      if (entry.isDirectory()) {
        await visit(path.join(directory, entry.name), `${relativePath}/`);
      } else if (entry.isFile()) {
        discovered.push(relativePath);
      }
    }
  }

  await visit(root, '');
  return discovered;
}

export async function prepareOutput(outputDir) {
  await rm(outputDir, { recursive: true, force: true });
  await mkdir(outputDir, { recursive: true });
}

export async function readSourceFiles(sourceDir, relativePaths) {
  const files = new Map();
  for (const relativePath of relativePaths) {
    files.set(relativePath, await readFile(path.join(sourceDir, relativePath)));
  }
  return files;
}

export async function writeOutputFile(outputDir, relativePath, content) {
  const target = path.join(outputDir, relativePath);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, content);
}
