import { stat } from 'node:fs/promises';
import path from 'node:path';
import { discoverFiles } from '../build/files.js';

// Milliseconds between two looks at the files. Polling is used because Node.js 18
// cannot watch nested folders on Linux.
const POLL_INTERVAL_MS = 400;

async function describeFile(filePath) {
  try {
    const { mtimeMs, size } = await stat(filePath);
    return `${filePath}:${mtimeMs}:${size}`;
  } catch (error) {
    if (error.code === 'ENOENT') return `${filePath}:missing`;
    throw error;
  }
}

async function takeSnapshot(sourceDir, configPath) {
  const sources = await discoverFiles(sourceDir);
  const filePaths = [
    configPath,
    ...sources.map(relativePath => path.join(sourceDir, relativePath)),
  ];
  return (await Promise.all(filePaths.map(describeFile))).join('\n');
}

/**
 * Calls onChange after a file in the source folder or obfuscator.json changes.
 * The next look happens only after onChange has finished.
 * Returns a function that stops watching.
 */
export async function watchSources({
  sourceDir,
  cwd,
  onChange,
  interval = POLL_INTERVAL_MS,
}) {
  const configPath = path.join(cwd, 'obfuscator.json');
  let previous = await takeSnapshot(sourceDir, configPath);
  let timer;
  let stopped = false;

  async function look() {
    let current;
    try {
      current = await takeSnapshot(sourceDir, configPath);
    } catch (error) {
      // The folder can disappear for a moment, for example while Git switches branches.
      if (error.code !== 'ENOENT') throw error;
      current = previous;
    }
    if (!stopped && current !== previous) {
      previous = current;
      await onChange();
    }
    if (!stopped) timer = setTimeout(look, interval);
  }

  timer = setTimeout(look, interval);
  return () => {
    stopped = true;
    clearTimeout(timer);
  };
}
