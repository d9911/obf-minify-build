const DEFAULT_PORT = 8080;
const LAST_PORT = 65535;

export const HELP = `Usage: obf-minify-build [options]

Prepares a static site for publishing: compresses the code, gives files hashed
names, and fixes the links to them.

Folders:
  --src <dir>                    Source files (default: src)
  --out <dir>                    Result, deleted and created again (default: build)

While you work:
  --watch                        Build again after every change
  --serve                        Show the result in the browser, includes --watch
  --port <number>                Port for --serve (default: ${DEFAULT_PORT})

One file:
  --inline-css                   Put local styles inside the HTML
  --inline-js                    Put local scripts inside the HTML
  --inline-all                   Both at once
  --generate-index               Create index.html when there is no HTML

File names and code:
  --no-hash                      Keep all names, for sites with a service worker
  --no-hash-for <list>           Keep names of files whose path contains a word
  --skip-obfuscation             Only compress JavaScript, no encoding or renaming
  --skip-obfuscation-for <list>  The same for files whose path contains a word

  --version, -v                  Show the version
  --help, -h                     Show this help

Examples:
  npx obf-minify-build --src src --out dist
  npx obf-minify-build --serve
  npx obf-minify-build --no-hash-for sw.js,img/
`;

const TEXT_OPTIONS = new Map([
  ['--src', 'src'],
  ['--out', 'out'],
]);

const LIST_OPTIONS = new Map([
  ['--no-hash-for', 'noHashFor'],
  ['--skip-obfuscation-for', 'skipObfuscationFor'],
]);

const SWITCHES = new Map([
  ['--inline-css', 'inlineCss'],
  ['--inline-js', 'inlineJs'],
  ['--inline-all', 'inlineAll'],
  ['--generate-index', 'generateIndex'],
  ['--no-hash', 'noHash'],
  ['--skip-obfuscation', 'skipObfuscation'],
]);

function parseList(value) {
  return value.split(',').map(item => item.trim()).filter(Boolean);
}

function parsePort(value) {
  const port = Number(value);
  if (!Number.isInteger(port) || port < 0 || port > LAST_PORT) {
    throw new Error(`--port requires a number from 0 to ${LAST_PORT}`);
  }
  return port;
}

/** Splits the command line into options of build() and of the command itself. */
export function parseArguments(args) {
  const parsed = {
    build: {},
    help: false,
    version: false,
    watch: false,
    serve: false,
    port: DEFAULT_PORT,
    noMake: false,
  };
  const queue = [...args];

  function takeValue(name) {
    const value = queue.shift();
    if (!value || value.startsWith('--')) throw new Error(`${name} requires a value`);
    return value;
  }

  while (queue.length > 0) {
    const name = queue.shift();
    if (TEXT_OPTIONS.has(name)) {
      parsed.build[TEXT_OPTIONS.get(name)] = takeValue(name);
    } else if (LIST_OPTIONS.has(name)) {
      parsed.build[LIST_OPTIONS.get(name)] = parseList(takeValue(name));
    } else if (SWITCHES.has(name)) {
      parsed.build[SWITCHES.get(name)] = true;
    } else if (name === '--port') {
      parsed.port = parsePort(takeValue(name));
    } else if (name === '--watch') {
      parsed.watch = true;
    } else if (name === '--serve') {
      parsed.serve = true;
    } else if (name === '--help' || name === '-h') {
      parsed.help = true;
    } else if (name === '--version' || name === '-v') {
      parsed.version = true;
    } else if (name === '--no-make') {
      parsed.noMake = true;
    } else {
      throw new Error(`Unknown option: ${name}`);
    }
  }
  return parsed;
}
