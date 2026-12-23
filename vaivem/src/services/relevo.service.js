// O relevo do mapa. Os quadrados vêm dos Terrain Tiles; aqui soma-se a correção de dados/relevo.gz,
// que põe o Douro plano, os cais ao nível da água e o chão à altura das pontes.
import fs from 'node:fs';
import zlib from 'node:zlib';

// A correção cobre estes quadrados de zoom 15, um valor por píxel, em decímetros
export const Z = 15, X0 = 15590, Y0 = 12262, NX = 16, NY = 10, L = 256;
const ficheiro = new URL('../../dados/relevo.gz', import.meta.url);
let mudar = null;
if (fs.existsSync(ficheiro)) { const b = zlib.gunzipSync(fs.readFileSync(ficheiro)); mudar = new Int16Array(b.buffer, b.byteOffset, b.length / 2); }

export function lerPng(b) {
  let p = 8, larg = 0, canais = 3; const partes = [];
  while (p < b.length) { const n = b.readUInt32BE(p), t = b.toString('latin1', p + 4, p + 8); if (t === 'IHDR') { larg = b.readUInt32BE(p + 8); canais = b[p + 17] === 6 ? 4 : 3; } if (t === 'IDAT') partes.push(b.subarray(p + 8, p + 8 + n)); p += 12 + n; }
  const d = zlib.inflateSync(Buffer.concat(partes)), l = larg * canais, s = new Uint8Array(l * larg), h = new Float32Array(larg * larg);
  for (let y = 0; y < larg; y++) {
    const f = d[y * (l + 1)];
    for (let x = 0; x < l; x++) {
      const v = d[y * (l + 1) + 1 + x], a = x >= canais ? s[y * l + x - canais] : 0, c = y ? s[(y - 1) * l + x] : 0, e = x >= canais && y ? s[(y - 1) * l + x - canais] : 0;
      let q = 0;
      if (f === 1) q = a; else if (f === 2) q = c; else if (f === 3) q = (a + c) >> 1; else if (f === 4) { const r = a + c - e, i = Math.abs(r - a), j = Math.abs(r - c), k = Math.abs(r - e); q = i <= j && i <= k ? a : j <= k ? c : e; }
      s[y * l + x] = v + q;
    }
  }
  for (let i = 0; i < h.length; i++) h[i] = s[i * canais] * 256 + s[i * canais + 1] + s[i * canais + 2] / 256 - 32768;
  return h;
}
const crc = (b) => zlib.crc32(b) >>> 0;
const pedaco = (nome, d) => { const c = Buffer.concat([Buffer.from(nome, 'latin1'), d]), o = Buffer.alloc(c.length + 8); o.writeUInt32BE(d.length, 0); c.copy(o, 4); o.writeUInt32BE(crc(c), c.length + 4); return o; };
function fazerPng(h) {
  const l = L * 3, d = Buffer.alloc((l + 1) * L), antes = Buffer.alloc(l), linha = Buffer.alloc(l);
  for (let y = 0; y < L; y++) {
    // De 1/16 em 1/16 de metro: chega para o desenho e o ficheiro fica leve
    for (let x = 0; x < L; x++) { const v = Math.round((h[y * L + x] + 32768) * 16) * 16; linha[x * 3] = v >> 16; linha[x * 3 + 1] = (v >> 8) & 255; linha[x * 3 + 2] = v & 255; }
    d[y * (l + 1)] = 2;
    for (let x = 0; x < l; x++) d[y * (l + 1) + 1 + x] = linha[x] - antes[x];
    linha.copy(antes);
  }
  const topo = Buffer.alloc(13); topo.writeUInt32BE(L, 0); topo.writeUInt32BE(L, 4); topo[8] = 8; topo[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), pedaco('IHDR', topo), pedaco('IDAT', zlib.deflateSync(d, { level: 6 })), pedaco('IEND', Buffer.alloc(0))]);
}

// Cada quadrado só se descarrega uma vez: fica em guardado/relevo, fora do Git
const pasta = new URL('../../guardado/relevo/', import.meta.url);
export async function original(z, x, y) {
  const aqui = new URL(`${z}-${x}-${y}.png`, pasta), ja = await fs.promises.readFile(aqui).catch(() => null);
  if (ja) try { return lerPng(ja); } catch { /* ficou a meio: volta a descarregar */ }
  const r = await fetch(`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`, { signal: AbortSignal.timeout(12_000) });
  if (!r.ok) throw new Error(`Relevo ${z}/${x}/${y}: ${r.status}`);
  const b = Buffer.from(await r.arrayBuffer()), h = lerPng(b);
  fs.promises.mkdir(pasta, { recursive: true }).then(() => fs.promises.writeFile(aqui, b)).catch(() => {});
  return h;
}
// Médias da correção para os zooms mais afastados, cada nível feito a partir do anterior
const niveis = [];
function nivel(k) {
  if (!niveis.length) niveis.push({ W: NX * L, H: NY * L, d: mudar });
  while (niveis.length <= k) {
    const { W, H, d } = niveis.at(-1), w = Math.ceil(W / 2), h = Math.ceil(H / 2), m = new Float32Array(w * h);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) m[(y >> 1) * w + (x >> 1)] += d[y * W + x] / 4;
    niveis.push({ W: w, H: h, d: m });
  }
  return niveis[k];
}
async function corrigido(z, x, y) {
  const h = await original(z, x, y);
  // De muito longe a correção não se nota, e a origem deixa de acertar com a grelha
  if (!mudar || z > Z || z < 9) return h;
  const { W, H, d } = nivel(Z - z), gx = x * L - (X0 * L) / 2 ** (Z - z), gy = y * L - (Y0 * L) / 2 ** (Z - z);
  for (let j = Math.max(0, -gy); j < Math.min(L, H - gy); j++) for (let i = Math.max(0, -gx); i < Math.min(L, W - gx); i++) h[j * L + i] += d[(gy + j) * W + gx + i] / 10;
  return h;
}

const guardados = new Map();
/** Os píxeis de um quadrado e o PNG, guardados em memória. */
export function quadrado(z, x, y) {
  const k = `${z}/${x}/${y}`;
  if (guardados.has(k)) return guardados.get(k);
  const p = corrigido(z, x, y).then((h) => ({ h, png: fazerPng(h) }));
  guardados.set(k, p);
  p.catch(() => guardados.delete(k));
  if (guardados.size > 160) guardados.delete(guardados.keys().next().value);
  return p;
}
export async function altitude(lng, lat) {
  const n = 2 ** Z, u = ((lng + 180) / 360) * n, v = ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * n, x = Math.floor(u), y = Math.floor(v), { h } = await quadrado(Z, x, y);
  const a = Math.max(0, Math.min(L - 1.001, (u - x) * L - 0.5)), b = Math.max(0, Math.min(L - 1.001, (v - y) * L - 0.5)), i = Math.floor(a), j = Math.floor(b), s = a - i, t = b - j, em = (p, q) => h[q * L + p];
  return (em(i, j) * (1 - s) + em(i + 1, j) * s) * (1 - t) + (em(i, j + 1) * (1 - s) + em(i + 1, j + 1) * s) * t;
}
