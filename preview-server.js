const fs = require('fs');
const http = require('http');
const path = require('path');

const root = path.join(__dirname, 'build');
const port = process.env.PORT || 3001;
const types = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.ico': 'image/x-icon',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.webp': 'image/webp',
};

http
  .createServer((request, response) => {
    const urlPath = request.url.split('?')[0];
    const filePath = path.join(root, urlPath === '/' ? 'index.html' : urlPath);

    if (!filePath.startsWith(root)) {
      response.writeHead(403);
      response.end('Forbidden');
      return;
    }

    fs.readFile(filePath, (error, data) => {
      if (error) {
        fs.readFile(path.join(root, 'index.html'), (fallbackError, fallbackData) => {
          response.writeHead(fallbackError ? 404 : 200, { 'Content-Type': 'text/html' });
          response.end(fallbackError ? 'Not found' : fallbackData);
        });
        return;
      }

      response.writeHead(200, { 'Content-Type': types[path.extname(filePath)] || 'application/octet-stream' });
      response.end(data);
    });
  })
  .listen(port, '127.0.0.1', () => {
    console.log(`Static preview on http://127.0.0.1:${port}`);
  });
