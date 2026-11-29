// Gera as imagens do site a partir de scripts/arte.html, com o Chrome sem janela:
// a Lua nas oito fases (fundo transparente), a arte de cada espetáculo, a imagem de partilha e os ícones.
// Uso: npm run arte   (precisa do Google Chrome instalado; CHROME=caminho para outro)
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const out = join(root, 'public/img/arte');
mkdirSync(out, { recursive: true });
const chromePath = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2' };

const server = createServer((req, res) => {
  const path = normalize(join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (!path.startsWith(normalize(root))) return res.writeHead(403).end();
  let body;
  try {
    body = readFileSync(path);
  } catch {
    return res.writeHead(404).end();
  }
  res.writeHead(200, { 'Content-Type': TYPES[extname(path)] ?? 'application/octet-stream' }).end(body);
}).listen(0);
const page = `http://127.0.0.1:${server.address().port}/scripts/arte.html`;

const port = 9400 + Math.floor(Math.random() * 300);
const chrome = spawn(chromePath, ['--headless=new', `--remote-debugging-port=${port}`, '--hide-scrollbars', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', `--user-data-dir=${process.env.TEMP ?? '/tmp'}/zenite-arte`, 'about:blank']);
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
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.result.value;

await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 1200, deviceScaleFactor: 1, mobile: false });
await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
await send('Page.navigate', { url: page });
for (let i = 0; i < 60 && !(await evaluate('window.pronto === true')); i++) await wait(250);

async function shoot(name, widths, { format = 'webp', quality = 80, file } = {}) {
  const { w, h } = await evaluate(`desenhar(${JSON.stringify(name)})`);
  await wait(300);
  for (const width of widths) {
    const scale = width / w;
    const shot = await send('Page.captureScreenshot', { format, quality, clip: { x: 0, y: 0, width: w, height: h, scale } });
    const target = file ? file(width) : join(out, `${name}-${width}.${format}`);
    writeFileSync(target, Buffer.from(shot.result.data, 'base64'));
  }
  console.log('ok', name);
}

for (let k = 0; k < 8; k++) await shoot(`lua-fase-${k}`, [480, 800, 1200], { quality: 82 });
for (const name of ['saturno', 'andromeda', 'lua', 'nebulosa', 'estrelas', 'telescopio', 'cupula']) await shoot(name, [480, 800, 1200], { quality: 78 });
await shoot('og', [1200], { format: 'jpeg', quality: 84, file: () => join(root, 'public/img/og.jpg') });
await shoot('icone', [512, 180], { format: 'png', file: (w) => join(root, w === 512 ? 'public/icon-512.png' : 'public/apple-touch-icon.png') });

ws.close();
chrome.kill();
server.close();
