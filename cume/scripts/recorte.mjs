// Recorta o céu da fotografia principal: tudo o que é azul e está ligado ao topo fica transparente.
// Gera public/img/fotos/heroi-frente-{480,800,1200,1920}.webp (com transparência) e mostra as cores do céu
// para o gradiente que fica por trás do nome. Uso: npm run recorte  (precisa do Google Chrome)
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const fotos = fileURLToPath(new URL('../public/img/fotos/', import.meta.url));
const chromePath = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const page = `<!doctype html><meta charset="utf-8"><body><script>
window.recortar = async (w) => {
  const img = new Image(); img.src = '/heroi-' + w + '.webp'; await img.decode();
  const W = img.naturalWidth, H = img.naturalHeight;
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  x.drawImage(img, 0, 0); const d = x.getImageData(0, 0, W, H); const px = d.data;
  const isSky = (i) => { const r = px[i*4], g = px[i*4+1], b = px[i*4+2]; return b > 110 && b - r > 40 && b >= g; };
  const sky = new Uint8Array(W * H); const stack = [];
  for (let i = 0; i < W; i++) if (isSky(i)) { sky[i] = 1; stack.push(i); }
  while (stack.length) { const i = stack.pop(); const xx = i % W;
    for (const j of [i - 1, i + 1, i - W, i + W]) { if (j < 0 || j >= W * H || sky[j]) continue; if (Math.abs((j % W) - xx) > 1) continue; if (isSky(j)) { sky[j] = 1; stack.push(j); } } }
  // cores do céu: média no topo e junto à montanha
  let top = [0,0,0,0], low = [0,0,0,0];
  for (let i = 0; i < W * H; i++) if (sky[i]) { const y = (i / W) | 0; const acc = y < H * 0.1 ? top : y > H * 0.3 ? low : null; if (acc) { acc[0] += px[i*4]; acc[1] += px[i*4+1]; acc[2] += px[i*4+2]; acc[3]++; } }
  for (let i = 0; i < W * H; i++) if (sky[i]) px[i * 4 + 3] = 0;
  x.putImageData(d, 0, 0);
  // borda suave, sem serrilhado
  const c2 = document.createElement('canvas'); c2.width = W; c2.height = H; const y2 = c2.getContext('2d');
  y2.filter = 'blur(' + Math.max(0.6, W / 1600) + 'px)'; y2.drawImage(c, 0, 0); y2.filter = 'none';
  y2.globalCompositeOperation = 'source-in'; y2.drawImage(img, 0, 0);
  const hex = (a) => '#' + a.slice(0, 3).map((v) => Math.round(v / Math.max(1, a[3])).toString(16).padStart(2, '0')).join('');
  return { data: c2.toDataURL('image/webp', w >= 1920 ? 0.55 : w >= 1200 ? 0.6 : 0.66), top: hex(top), low: hex(low) };
};
window.pronto = true;
</script>`;

const server = createServer((req, res) => {
  if (req.url === '/') return res.writeHead(200, { 'Content-Type': 'text/html' }).end(page);
  try {
    const body = readFileSync(join(fotos, decodeURIComponent(req.url.slice(1))));
    res.writeHead(200, { 'Content-Type': 'image/webp' }).end(body);
  } catch {
    res.writeHead(404).end();
  }
}).listen(0);

const port = 9600 + Math.floor(Math.random() * 300);
const chrome = spawn(chromePath, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${process.env.TEMP ?? '/tmp'}/cume-recorte`, 'about:blank']);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let targets;
for (let i = 0; i < 40 && !targets; i++) {
  await wait(250);
  targets = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()).catch(() => null);
}
const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pending = new Map();
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    pending.get(m.id)(m);
    pending.delete(m.id);
  }
};
const send = (method, params = {}) => new Promise((r) => {
  const i = ++id;
  pending.set(i, r);
  ws.send(JSON.stringify({ id: i, method, params }));
});
await send('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/` });
for (let i = 0; i < 40; i++) {
  await wait(200);
  const r = await send('Runtime.evaluate', { expression: 'window.pronto === true', returnByValue: true });
  if (r.result.result.value) break;
}
for (const w of [480, 800, 1200, 1920]) {
  const r = await send('Runtime.evaluate', { expression: `recortar(${w})`, awaitPromise: true, returnByValue: true });
  const { data, top, low } = r.result.result.value;
  writeFileSync(join(fotos, `heroi-frente-${w}.webp`), Buffer.from(data.split(',')[1], 'base64'));
  console.log('ok', w, 'céu', top, '→', low);
}
ws.close();
chrome.kill();
server.close();
