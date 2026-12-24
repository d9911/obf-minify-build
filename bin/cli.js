#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { HELP, parseArguments } from '../lib/cli/arguments.js';
import { choosePort } from '../lib/cli/choose-port.js';
import { describeBuild } from '../lib/cli/report.js';
import { serveFolder } from '../lib/dev/server.js';
import { watchSources } from '../lib/dev/watch.js';
import { build } from '../lib/index.js';

async function readVersion() {
  const metadata = await readFile(new URL('../package.json', import.meta.url), 'utf8');
  return JSON.parse(metadata).version;
}

async function buildAndReport(options) {
  const result = await build(options);
  for (const line of describeBuild(result, options)) console.log(line);
  for (const warning of result.warnings) console.error(`Warning: ${warning}`);
  return result;
}

async function main(args) {
  const command = parseArguments(args);
  if (command.help) {
    console.log(HELP);
    return;
  }
  if (command.version) {
    console.log(await readVersion());
    return;
  }
  if (command.noMake) {
    console.error('Warning: --no-make is deprecated; Node.js is always the build engine.');
  }

  // The question about a busy port comes first, before the build takes time.
  const port = command.serve ? await choosePort(command.port) : null;
  const { sourceDir, outputDir } = await buildAndReport(command.build);
  if (command.serve) {
    const { url } = await serveFolder({ root: outputDir, port });
    console.log(`Open ${url}`);
  }
  if (!command.serve && !command.watch) return;

  await watchSources({
    sourceDir,
    cwd: process.cwd(),
    async onChange() {
      try {
        await buildAndReport(command.build);
      } catch (error) {
        // A typo in one file must not end the session: the last good build stays.
        console.error(`Error: ${error.message}`);
      }
    },
  });
  console.log('Waiting for changes. Press Ctrl+C to stop');
}

try {
  await main(process.argv.slice(2));
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
}
