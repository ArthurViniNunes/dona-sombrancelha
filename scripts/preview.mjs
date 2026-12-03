import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const host = '127.0.0.1';
const port = 4173;
const origin = `http://${host}:${port}`;
const root = fileURLToPath(new URL('../public', import.meta.url));
const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, origin).pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }

  const localPath = pathname === '/' ? '/index.html' : pathname;
  const filename = resolve(root, `.${localPath}`);
  if (!filename.startsWith(root + sep) || !contentTypes[extname(filename).toLowerCase()]) {
    response.writeHead(404).end('Arquivo não encontrado.');
    return;
  }

  try {
    const body = await readFile(filename);
    response.writeHead(200, {
      'Content-Type': contentTypes[extname(filename).toLowerCase()],
      'Content-Length': body.length,
      'Cache-Control': 'no-store',
    });
    response.end(request.method === 'HEAD' ? undefined : body);
  } catch (error) {
    if (['ENOENT', 'ENOTDIR', 'EISDIR'].includes(error.code)) {
      response.writeHead(404).end('Arquivo não encontrado.');
      return;
    }
    console.error(error);
    response.writeHead(500).end('Não foi possível abrir o arquivo.');
  }
});

server.on('error', (error) => {
  console.error(error.code === 'EADDRINUSE'
    ? `A porta ${port} já está em uso. Feche a prévia anterior e execute npm run dev.`
    : error.message);
  process.exitCode = 1;
});

server.listen(port, host, () => console.log(`Prévia disponível em ${origin}/`));
