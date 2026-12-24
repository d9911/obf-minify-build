import { createInterface } from 'node:readline/promises';
import {
  findFreePort,
  findPortUsers,
  isPortFree,
  stopPortUsers,
} from '../dev/port.js';

// The usual exit code of a program stopped with Ctrl+C.
const INTERRUPTED = 130;

/** Asks in the terminal. No answer means "no". */
async function askInTerminal(question) {
  const terminal = createInterface({ input: process.stdin, output: process.stdout });
  terminal.once('SIGINT', () => {
    console.log();
    process.exit(INTERRUPTED);
  });
  try {
    const closed = new Promise(resolve => {
      terminal.once('close', () => resolve(''));
    });
    const answer = await Promise.race([terminal.question(question), closed]);
    return /^y(es)?$/i.test(answer.trim());
  } finally {
    terminal.close();
  }
}

/**
 * Returns the wanted port when it is free. Otherwise names the program that uses
 * it and offers to stop that program. After "no" the next free port is taken.
 * Without a terminal nobody can answer, so nothing is stopped and an error is thrown.
 */
export async function choosePort(port, {
  confirm = askInTerminal,
  isInteractive = process.stdin.isTTY && process.stdout.isTTY,
  log = console.log,
} = {}) {
  if (port === 0 || await isPortFree(port)) return port;
  if (!isInteractive) {
    throw new Error(`Port ${port} is busy. Choose another one with --port`);
  }

  const users = await findPortUsers(port);
  if (users.length === 0) {
    log(`Port ${port} is busy.`);
  } else {
    const names = users.map(({ pid, name }) => `${name || 'unknown program'} (PID ${pid})`);
    log(`Port ${port} is used by ${names.join(', ')}.`);
    if (await confirm('Stop it and use this port? [y/N] ')) {
      if (await stopPortUsers(users, port)) return port;
      log('It did not stop.');
    }
  }

  const free = await findFreePort(port + 1);
  log(`Using port ${free} instead.`);
  return free;
}
