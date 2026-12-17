'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const publicRoot = path.join(__dirname, 'public');
const port = Number(process.env.PORT) || 3000;
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.glb': 'model/gltf-binary'
};

const server = http.createServer((request, response) => {
  const requestUrl = new URL(request.url, 'http://localhost');
  if (requestUrl.pathname === '/health') {
    response.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
    response.end(JSON.stringify({ ok: true }));
    return;
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { allow: 'GET, HEAD' });
    response.end('Method not allowed');
    return;
  }
  let pathname;
  try {
    pathname = decodeURIComponent(requestUrl.pathname);
  } catch {
    response.writeHead(400);
    response.end('Bad request');
    return;
  }
  const filePath = path.resolve(publicRoot, '.' + pathname);
  if (!filePath.startsWith(publicRoot + path.sep) && filePath !== publicRoot) {
    response.writeHead(403);
    response.end('Forbidden');
    return;
  }
  fs.stat(filePath, (error, stat) => {
    const target = !error && stat.isDirectory() ? path.join(filePath, 'index.html') : filePath;
    fs.readFile(target, (readError, data) => {
      if (readError) {
        response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
        response.end('Not found');
        return;
      }
      response.writeHead(200, {
        'content-type': mime[path.extname(target).toLowerCase()] || 'application/octet-stream',
        'cache-control': 'no-cache'
      });
      response.end(request.method === 'HEAD' ? undefined : data);
    });
  });
});

server.listen(port, '0.0.0.0', () => {
  console.log('Outersec listening on ' + port);
});
