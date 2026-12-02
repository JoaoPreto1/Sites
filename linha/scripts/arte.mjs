// Gera a imagem do pano que aparece antes de o 3D arrancar (public/img/pano-*.webp) e os ícones,
// com o Chrome sem janela a partir de scripts/arte.html. Uso: npm run arte  (CHROME=caminho para outro browser)
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, writeFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const pub = join(root, 'public');
const chromePath = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };

// scripts/arte.html vem da pasta scripts; o resto (js, vendor, favicon) vem de public
const server = createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const base = url.startsWith('/scripts/') ? root : pub;
  const path = normalize(join(base, url));
  if (!path.startsWith(normalize(base))) return res.writeHead(403).end();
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
const chrome = spawn(chromePath, ['--headless=new', `--remote-debugging-port=${port}`, '--hide-scrollbars', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', `--user-data-dir=${process.env.TEMP ?? '/tmp'}/linha-arte`, 'about:blank']);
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

await send('Emulation.setDeviceMetricsOverride', { width: 1600, height: 1000, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: page });
for (let i = 0; i < 80 && !(await evaluate("window.pronto === true")); i++) await wait(250);
const erro = await evaluate("window.erro || (typeof desenhar)");
console.log("estado:", erro);

async function shoot(name, widths, { format = 'webp', quality = 80, file }) {
  const { w, h } = await evaluate(`desenhar(${JSON.stringify(name)})`);
  await wait(400);
  for (const width of widths) {
    const shot = await send('Page.captureScreenshot', { format, quality, clip: { x: 0, y: 0, width: w, height: h, scale: width / w } });
    writeFileSync(file(width), Buffer.from(shot.result.data, 'base64'));
  }
  console.log('ok', name);
}

await shoot('poster', [1600, 800], { quality: 62, file: (w) => join(pub, `img/pano-${w}.webp`) });
await shoot('icone', [512, 180], { format: 'png', file: (w) => join(pub, w === 512 ? 'icon-512.png' : 'apple-touch-icon.png') });

ws.close();
chrome.kill();
server.close();
