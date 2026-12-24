import { execFile } from 'node:child_process';
import { createServer } from 'node:net';
import { setTimeout as wait } from 'node:timers/promises';
import { promisify } from 'node:util';

const run = promisify(execFile);
const HOST = '127.0.0.1';
const LAST_PORT = 65535;

// How long a program may take to save its work and close, in milliseconds.
const STOP_TIMEOUT_MS = 5000;
const STOP_CHECK_MS = 100;

export function isPortFree(port) {
  return new Promise((resolve, reject) => {
    const probe = createServer();
    probe.once('error', error => (
      error.code === 'EADDRINUSE' ? resolve(false) : reject(error)
    ));
    probe.listen(port, HOST, () => probe.close(() => resolve(true)));
  });
}

export async function findFreePort(first) {
  for (let port = first; port <= LAST_PORT; port += 1) {
    if (await isPortFree(port)) return port;
  }
  throw new Error(`No free port from ${first} to ${LAST_PORT}`);
}

/** Reads "lsof -F pc": a line "p<PID>" and then a line "c<name>" for every program. */
export function parseLsof(output) {
  const programs = [];
  for (const line of output.split('\n')) {
    if (line.startsWith('p')) programs.push({ pid: Number(line.slice(1)), name: '' });
    if (line.startsWith('c')) programs.at(-1).name = line.slice(1);
  }
  return programs;
}

/** Reads "netstat -ano". The state is not checked, because Windows translates it. */
export function parseNetstat(output, port) {
  const pids = new Set();
  for (const line of output.split('\n')) {
    const [protocol, local, remote, ...rest] = line.trim().split(/\s+/);
    // Only a listening socket has the remote port 0.
    if (protocol !== 'TCP' || !local.endsWith(`:${port}`) || !remote.endsWith(':0')) continue;
    pids.add(Number(rest.at(-1)));
  }
  return [...pids];
}

async function findOnWindows(port) {
  const { stdout } = await run('netstat', ['-ano']);
  return Promise.all(parseNetstat(stdout, port).map(async pid => {
    const { stdout: row } = await run(
      'tasklist',
      ['/FI', `PID eq ${pid}`, '/FO', 'CSV', '/NH'],
    );
    return { pid, name: row.match(/^"([^"]+)"/)?.[1] ?? '' };
  }));
}

async function findOnUnix(port) {
  const { stdout } = await run('lsof', ['-nP', `-iTCP:${port}`, '-sTCP:LISTEN', '-Fpc']);
  return parseLsof(stdout);
}

/** Programs that listen on the port. Empty when the system does not tell. */
export async function findPortUsers(port) {
  try {
    return process.platform === 'win32' ? await findOnWindows(port) : await findOnUnix(port);
  } catch {
    // The tool is missing, or the program belongs to another user.
    return [];
  }
}

/** Asks the programs to close and tells whether the port has become free. */
export async function stopPortUsers(users, port) {
  for (const { pid } of users) {
    try {
      process.kill(pid, 'SIGTERM');
    } catch (error) {
      if (error.code === 'EPERM') return false;
      if (error.code !== 'ESRCH') throw error;
    }
  }
  for (let passed = 0; passed < STOP_TIMEOUT_MS; passed += STOP_CHECK_MS) {
    if (await isPortFree(port)) return true;
    await wait(STOP_CHECK_MS);
  }
  return false;
}
