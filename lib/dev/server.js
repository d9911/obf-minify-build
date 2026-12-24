import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';

// The page is a draft on the developer's computer, so other devices cannot open it.
const HOST = '127.0.0.1';

const CONTENT_TYPES = {
  '.avif': 'image/avif',
  '.css': 'text/css; charset=utf-8',
  '.gif': 'image/gif',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.mp4': 'video/mp4',
  '.png': 'image/png',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.wasm': 'application/wasm',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
};

// Absolute path of the requested file, or null when it is outside the folder.
function findFile(root, requestUrl) {
  const pathname = decodeURIComponent(requestUrl.split(/[?#]/, 1)[0]);
  if (pathname.includes('\0')) return null;
  const filePath = path.join(root, pathname.endsWith('/') ? `${pathname}index.html` : pathname);
  return filePath.startsWith(root + path.sep) ? filePath : null;
}

function sendText(response, status, text) {
  response.writeHead(status, { 'content-type': 'text/plain; charset=utf-8' });
  response.end(text);
}

async function answer(root, request, response) {
  let filePath;
  try {
    filePath = findFile(root, request.url);
  } catch {
    filePath = null;
  }
  if (!filePath) {
    sendText(response, 400, 'Bad address');
    return;
  }

  try {
    const content = await readFile(filePath);
    response.writeHead(200, {
      'cache-control': 'no-store',
      'content-type': CONTENT_TYPES[path.extname(filePath).toLowerCase()]
        ?? 'application/octet-stream',
    });
    response.end(content);
  } catch (error) {
    if (error.code === 'EISDIR') {
      response.writeHead(302, { location: `${request.url.split('?')[0]}/` });
      response.end();
    } else if (error.code === 'ENOENT' || error.code === 'ENOTDIR') {
      sendText(response, 404, 'Not found');
    } else {
      sendText(response, 500, error.message);
    }
  }
}

/** Shows a folder at a local address. Port 0 takes any free port. */
export async function serveFolder({ root, port }) {
  const server = createServer((request, response) => (
    answer(path.resolve(root), request, response)
  ));

  await new Promise((resolve, reject) => {
    server.once('error', error => {
      reject(error.code === 'EADDRINUSE'
        ? new Error(`Port ${port} is busy. Choose another one with --port`, { cause: error })
        : error);
    });
    server.listen(port, HOST, resolve);
  });

  return {
    url: `http://${HOST}:${server.address().port}/`,
    close: () => new Promise(resolve => {
      server.close(resolve);
      server.closeAllConnections?.();
    }),
  };
}
