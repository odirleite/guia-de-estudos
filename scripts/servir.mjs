// Servidor estático mínimo (sem dependências) para desenvolver/testar o PWA.
// Uso: node scripts/servir.mjs [porta]   (padrão 8080)
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const porta = Number(process.argv[2] || 8080);
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
};

http
  .createServer((req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      let caminho = decodeURIComponent(url.pathname);
      if (caminho === '/') caminho = '/index.html';
      const arquivo = path.normalize(path.join(raiz, caminho));
      if (!arquivo.startsWith(raiz)) throw new Error('path traversal');
      if (!fs.existsSync(arquivo) || fs.statSync(arquivo).isDirectory()) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        return res.end('404 — não encontrado');
      }
      const tipo = MIME[path.extname(arquivo).toLowerCase()] || 'application/octet-stream';
      // sw.js e index.html sempre revalidados para atualização do PWA ser imediata
      const cache = /(sw\.js|index\.html)$/.test(arquivo)
        ? 'no-cache'
        : 'public, max-age=3600';
      res.writeHead(200, { 'Content-Type': tipo, 'Cache-Control': cache });
      fs.createReadStream(arquivo).pipe(res);
    } catch {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('400 — requisição inválida');
    }
  })
  .listen(porta, () => console.log(`HU Estuda em http://localhost:${porta}/`));
