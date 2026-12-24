// Faz as imagens 3D paradas da página inicial, com os mesmos modelos do site.
// node scripts/estudio.mjs e abrir http://localhost:4190 no Chrome: as imagens ficam em public/img
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { extname } from 'node:path';
const raiz = new URL('../', import.meta.url);
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript' };
createServer(async (req, res) => {
  const u = req.url.split('?')[0];
  try {
    if (req.method === 'POST') {
      const nome = u.match(/^\/guardar\/([a-z0-9-]+\.webp)$/)?.[1];
      if (!nome) return res.writeHead(400).end();
      const partes = [];
      for await (const p of req) partes.push(p);
      await writeFile(new URL(`public/img/${nome}`, raiz), Buffer.concat(partes));
      return res.end('ok');
    }
    const f = u === '/' ? 'scripts/estudio.html' : u === '/scripts/moveis.js' ? 'scripts/moveis.js' : `public${u}`;
    if (u.includes('..')) return res.writeHead(400).end();
    const b = await readFile(new URL(f, raiz));
    res.writeHead(200, { 'Content-Type': TIPOS[extname(f)] ?? 'application/octet-stream' }).end(b);
  } catch {
    res.writeHead(404).end();
  }
}).listen(4190, '127.0.0.1', () => console.log('http://localhost:4190'));
