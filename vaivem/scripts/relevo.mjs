// Faz a correção do relevo (dados/relevo.gz) e as pontes e viadutos (dados/pontes.json). O relevo público tem uma malha larga: espalha as falésias do Douro
// para cima do rio e deixa o chão baixo de mais onde as pontes chegam a terra.
// Uso: node scripts/relevo.mjs [pasta com pontes.json já descarregado]
import fs from 'node:fs';
import zlib from 'node:zlib';
import { VectorTile } from '@mapbox/vector-tile';
import { PbfReader } from 'pbf';
import { original, Z, X0, Y0, NX, NY, L } from '../src/services/relevo.service.js';

const W = NX * L, H = NY * L, N = 2 ** Z, h = new Float32Array(W * H), agua = new Uint8Array(W * H), METRO = (40075016.7 * Math.cos((41.15 * Math.PI) / 180)) / (N * L);
const px = ([lng, lat]) => [(((lng + 180) / 360) * N - X0) * L, (((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * N - Y0) * L];
const todos = []; for (let x = 0; x < NX; x++) for (let y = 0; y < NY; y++) todos.push([x, y]);
for (let i = 0; i < todos.length; i += 24) await Promise.all(todos.slice(i, i + 24).map(async ([x, y]) => { const q = await original(Z, X0 + x, Y0 + y); for (let j = 0; j < L; j++) h.set(q.subarray(j * L, j * L + L), (y * L + j) * W + x * L); }));

/* ---------- rio e mar ---------- */
const url = (await (await fetch('https://tiles.openfreemap.org/planet')).json()).tiles[0], K = (L * 2) / 4096, ruas = [];
await Promise.all(Array.from({ length: (NX / 2) * (NY / 2) }, async (_, i) => {
  const a = i % (NX / 2), b = Math.floor(i / (NX / 2)), t = new VectorTile(new PbfReader(new Uint8Array(await (await fetch(url.replace('{z}', 14).replace('{x}', X0 / 2 + a).replace('{y}', Y0 / 2 + b))).arrayBuffer()))), c = t.layers.water, vias = t.layers.transportation;
  for (let k = 0; k < (vias?.length ?? 0); k++) {
    const f = vias.feature(k), { class: cl, brunnel } = f.properties;
    if (f.type !== 2 || brunnel || !/motorway|trunk|primary|secondary|tertiary|minor|service|rail|transit|path/.test(cl)) continue;
    for (const r of f.loadGeometry()) for (let q = 1; q < r.length; q++) ruas.push([r[q - 1].x * K + a * L * 2, r[q - 1].y * K + b * L * 2, r[q].x * K + a * L * 2, r[q].y * K + b * L * 2, cl]);
  }
  for (let k = 0; k < (c?.length ?? 0); k++) {
    const f = c.feature(k);
    if (!/river|ocean|sea|dock/.test(f.properties.class) || f.properties.brunnel === 'tunnel') continue;
    const aneis = f.loadGeometry().map((r) => r.map((p) => [p.x * K, p.y * K]));
    for (let y = 0; y < L * 2; y++) {
      const cruza = [];
      for (const r of aneis) for (let q = 1; q < r.length; q++) { const [x1, y1] = r[q - 1], [x2, y2] = r[q], v = y + 0.5; if (y1 > v !== y2 > v) cruza.push(x1 + ((v - y1) / (y2 - y1)) * (x2 - x1)); }
      cruza.sort((m, n) => m - n);
      for (let q = 0; q + 1 < cruza.length; q += 2) for (let x = Math.max(0, Math.ceil(cruza[q] - 0.5)); x < Math.min(L * 2, cruza[q + 1] - 0.5); x++) agua[(b * L * 2 + y) * W + a * L * 2 + x] = 1;
    }
  }
}));
// Só contam o Douro, o mar e as docas. As ribeiras estreitas lá em cima ficam à altura do terreno.
function distancias(de) {
  const d = new Float32Array(W * H).fill(1e6), r2 = Math.SQRT2, passa = (i, j, c) => { if (d[j] + c < d[i]) d[i] = d[j] + c; };
  for (let i = 0; i < d.length; i++) if (de(i)) d[i] = 0;
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; passa(i, i - 1, 1); passa(i, i - W, 1); passa(i, i - W - 1, r2); passa(i, i - W + 1, r2); }
  for (let y = H - 2; y > 0; y--) for (let x = W - 2; x > 0; x--) { const i = y * W + x; passa(i, i + 1, 1); passa(i, i + W, 1); passa(i, i + W + 1, r2); passa(i, i + W - 1, r2); }
  return d;
}
{
  const margem = distancias((i) => !agua[i]), largo = 22 / METRO, meio = distancias((i) => margem[i] > largo && margem[i] < 1e5);
  let tirados = 0;
  for (let i = 0; i < agua.length; i++) if (agua[i] && meio[i] > largo + 4) { agua[i] = 0; tirados++; }
  // E, das manchas largas, só as que são grandes: um lago de jardim não está ao nível do rio
  const marca = new Uint8Array(W * H), fila = new Int32Array(W * H);
  for (let i = 0; i < agua.length; i++) {
    if (!agua[i] || marca[i]) continue;
    let n = 0; fila[n++] = i; marca[i] = 1;
    for (let q = 0; q < n; q++) { const j = fila[q], x = j % W; for (const k of [x ? j - 1 : -1, x < W - 1 ? j + 1 : -1, j - W, j + W]) if (k >= 0 && k < agua.length && agua[k] && !marca[k]) { marca[k] = 1; fila[n++] = k; } }
    if (n < 12000) for (let q = 0; q < n; q++) { agua[fila[q]] = 0; tirados++; }
  }
  console.log(`${tirados} pontos de ribeiras e lagos ficam à altura do terreno`);
}
// Distância de cada ponto à água, em metros
const d = distancias((i) => agua[i]);
// E a distância à margem, negativa dentro de água e alisada: a beira sobe e desce sempre ao mesmo ritmo, para a água a cortar a direito e não aos dentes
let beira = distancias((i) => !agua[i]);
for (let i = 0; i < d.length; i++) beira[i] = Math.max(-30, Math.min(30, d[i] - beira[i]));
for (let n = 0; n < 2; n++) { const b = Float32Array.from(beira); for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; if (Math.abs(beira[i]) > 8) continue; let t = 0; for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) t += beira[i + v * W + u]; b[i] = t / 9; } beira = b; }

const novo = new Float32Array(h), oceano = px([-8.672, 41.15])[0];
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const i = y * W + x, m = d[i] * METRO;
  const rampa = 0.4 + beira[i] * METRO * 0.42;
  if (agua[i]) { novo[i] = Math.max(-4, Math.min(rampa, 0.4)); continue; }
  if (m > 70) continue;
  // O cais fica a uns 4 m e a encosta só sobe depois dele
  const teto = 4 + Math.max(0, m - 9) * 1.15, chao = x > oceano ? Math.min(3.2, 1 + m * 0.5) : Math.min(2, m * 0.2);
  novo[i] = Math.min(Math.max(chao, Math.min(h[i], teto)), Math.max(0.4, rampa));
}
/* ---------- onde as pontes chegam a terra ---------- */
// [ponta em terra, outra ponta, altitude do tabuleiro, meia largura da plataforma, metros para dentro]
const PONTAS = [
  [[-8.61005, 41.14193], [-8.60893, 41.13837], 67, 14, 45], [[-8.60893, 41.13837], [-8.61005, 41.14193], 63.5, 17, 75],
  [[-8.60966, 41.14066], [-8.60917, 41.13909], 11.5, 9, 14], [[-8.60917, 41.13909], [-8.60966, 41.14066], 11.5, 9, 14],
  [[-8.64087, 41.14960], [-8.63978, 41.1452], 68, 22, 60], [[-8.63978, 41.1452], [-8.64087, 41.14960], 71, 22, 40],
  [[-8.60206, 41.14286], [-8.60130, 41.13927], 73, 17, 45], [[-8.60130, 41.13927], [-8.60206, 41.14286], 74, 17, 50],
  [[-8.5954, 41.14072], [-8.59894, 41.13878], 62, 9, 40], [[-8.59894, 41.13878], [-8.5954, 41.14072], 60, 9, 40],
];
for (const [a, b, alt, larg, fundo] of PONTAS) {
  const [ax, ay] = px(a), [bx, by] = px(b), l = Math.hypot(bx - ax, by - ay), ux = (ax - bx) / l, uy = (ay - by) / l, raio = Math.ceil((fundo + 60) / METRO);
  for (let y = Math.floor(ay - raio); y <= ay + raio; y++) for (let x = Math.floor(ax - raio); x <= ax + raio; x++) {
    if (x < 0 || y < 0 || x >= W || y >= H) continue;
    const i = y * W + x, s = ((x + 0.5 - ax) * ux + (y + 0.5 - ay) * uy) * METRO, w = Math.abs((x + 0.5 - ax) * uy - (y + 0.5 - ay) * ux) * METRO;
    if (agua[i] || s < -4) continue;
    const lado = Math.max(0, 1 - Math.max(0, w - larg) / 26), fim = Math.max(0, 1 - Math.max(0, s - fundo) / 45), k = lado * lado * (3 - 2 * lado) * (fim * fim * (3 - 2 * fim));
    // Encosta ao tabuleiro: sobe o chão que ficou baixo e, mesmo na ponta, desce o que ficou alto
    novo[i] += (alt - novo[i]) * k * (novo[i] < alt ? 1 : Math.max(0, 1 - Math.max(0, s) / (fundo + 1)));
  }
}

/* ---------- pontes e viadutos ---------- */
const altura = (x, y) => { const a = Math.max(0, Math.min(W - 1.01, x - 0.5)), b = Math.max(0, Math.min(H - 1.01, y - 0.5)), i = Math.floor(a), j = Math.floor(b), s = a - i, t = b - j, k = j * W + i; return (novo[k] * (1 - s) + novo[k + 1] * s) * (1 - t) + (novo[k + W] * (1 - s) + novo[k + W + 1] * s) * t; };
const suave = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
let ways;
if (process.argv[2]) ways = JSON.parse(fs.readFileSync(`${process.argv[2]}/pontes.json`)).elements;
else ways = (await (await fetch('https://lz4.overpass-api.de/api/interpreter', { method: 'POST', headers: { 'User-Agent': 'mapa-3d/0.1' }, body: new URLSearchParams({ data: '[out:json][timeout:60];(way[bridge][highway](41.1119,-8.7239,41.1958,-8.5466);way[bridge][railway](41.1119,-8.7239,41.1958,-8.5466););out geom;' }) })).json()).elements;
// Que modelo feito à mão trata de cada ponte grande
const MODELOS = [['ponte-luiz-i', /Ponte Luiz I/], ['ponte-da-arrabida', /Ponte da Arrábida/], ['ponte-do-infante', /Ponte Infante/], ['ponte-do-freixo', /Ponte do Freixo/]];
// Altitudes que se conhecem: [longitude, latitude, altitude, raio em metros]
const FIXOS = [[-8.61007, 41.14193, 67, 14], [-8.60894, 41.13837, 63.5, 14], [-8.60966, 41.14066, 11.5, 12], [-8.60917, 41.13915, 11.5, 14], [-8.64087, 41.1496, 69, 16], [-8.63978, 41.1452, 71.5, 16], [-8.60206, 41.14286, 73, 16], [-8.60130, 41.13927, 74, 16]].map(([a, b, alt, r]) => [...px([a, b]), alt, r]);
const nos = new Map(), V = [], pontes = [];
const vertice = (x, y) => { const k = `${x.toFixed(2)},${y.toFixed(2)}`; if (!nos.has(k)) { nos.set(k, V.length); V.push({ x, y, l: [] }); } return nos.get(k); };
for (const w of ways) {
  const t = w.tags, hw = t.highway, rw = t.railway;
  if (/construction|proposed|disused|abandoned|razed|platform|corridor|elevator/.test(`${hw} ${rw}`) || t.bridge === 'no' || t.indoor === 'yes' || w.geometry.length < 2) continue;
  const g = w.geometry.map((q) => px([q.lon, q.lat]));
  if (g[0][0] === g.at(-1)[0] && g[0][1] === g.at(-1)[1]) continue;
  if (g.some(([x, y]) => x < 4 || y < 4 || x > W - 4 || y > H - 4)) continue;
  const n = parseFloat(t.lanes) || (t.oneway === 'yes' ? 1 : 2), foot = /footway|path|pedestrian|steps|cycleway|track/.test(hw ?? '');
  const tipo = rw ? (rw === 'light_rail' || rw === 'tram' || rw === 'subway' ? 4 : 2) : foot ? 3 : /motorway|trunk/.test(hw) ? 1 : /primary|secondary/.test(hw) ? 0 : 5;
  const larg = rw ? 4.8 : foot ? Math.max(2.4, parseFloat(t.width) || 3) : tipo === 1 ? n * 3.5 + 1.8 : hw === 'service' ? 5 : n * 3.3 + (t.oneway === 'yes' ? 2 : 4);
  let modelo = MODELOS.find(([, r]) => r.test(t.name ?? '') || r.test(t['bridge:name'] ?? ''))?.[0];
  if (/Linha do Norte/.test(t.name ?? '') && w.geometry.some((q) => q.lat < 41.1395 && q.lat > 41.136 && q.lon > -8.6 && q.lon < -8.593)) modelo = 'ponte-de-sao-joao';
  const noRio = (q) => q.lon < -8.6085 && q.lon > -8.6105 && q.lat > 41.1382 && q.lat < 41.142;
  if (w.geometry.every(noRio)) modelo = 'ponte-luiz-i';
  const ids = [vertice(...g[0])];
  for (let i = 1; i < g.length; i++) {
    const [x1, y1] = g[i - 1], [x2, y2] = g[i], c = Math.hypot(x2 - x1, y2 - y1) * METRO, p = Math.max(1, Math.ceil(c / 12));
    for (let k = 1; k <= p; k++) { const a = ids.at(-1), b = vertice(x1 + ((x2 - x1) * k) / p, y1 + ((y2 - y1) * k) / p); if (a === b) continue; V[a].l.push([b, c / p]); V[b].l.push([a, c / p]); ids.push(b); }
  }
  pontes.push({ ids, tipo, larg, modelo });
}
for (const v of V) {
  v.chao = altura(v.x, v.y);
  const f = FIXOS.find(([x, y, , r]) => Math.hypot(x - v.x, y - v.y) * METRO < r && v.l.length < 2) ?? FIXOS.slice(4).find(([x, y, , r]) => Math.hypot(x - v.x, y - v.y) * METRO < r * 0.4);
  v.fixo = f ? f[2] : v.l.length === 1 ? v.chao + 0.1 : null;
  v.h = v.fixo ?? v.chao; v.d = v.fixo === null ? 1e6 : 0;
}
// Entre as pontas, a ponte sobe ou desce sempre ao mesmo ritmo
for (let n = 0; n < 6000; n++) { let m = 0; for (const v of V) if (v.fixo === null) { let s = 0, p = 0; for (const [b, c] of v.l) { s += V[b].h / c; p += 1 / c; } const q = v.h + (s / p - v.h) * 1.85; m = Math.max(m, Math.abs(q - v.h)); v.h = q; } if (m < 0.002) break; }
for (let mexeu = true; mexeu;) { mexeu = false; for (const v of V) for (const [b, c] of v.l) if (V[b].d > v.d + c + 0.01) { V[b].d = v.d + c; mexeu = true; } }

// O que passa por baixo
const CEL = 20, celas = new Map();
for (const r of ruas) { const [x1, y1, x2, y2] = r; for (let u = Math.floor(Math.min(x1, x2) / CEL); u <= Math.max(x1, x2) / CEL; u++) for (let v = Math.floor(Math.min(y1, y2) / CEL); v <= Math.max(y1, y2) / CEL; v++) { const k = `${u},${v}`; (celas.get(k) ?? celas.set(k, []).get(k)).push(r); } }
const passagens = [];
for (const p of pontes) for (let i = 1; i < p.ids.length; i++) {
  const a = V[p.ids[i - 1]], b = V[p.ids[i]], vistos = new Set();
  for (let u = Math.floor(Math.min(a.x, b.x) / CEL); u <= Math.max(a.x, b.x) / CEL; u++) for (let v = Math.floor(Math.min(a.y, b.y) / CEL); v <= Math.max(a.y, b.y) / CEL; v++) for (const r of celas.get(`${u},${v}`) ?? []) {
    if (vistos.has(r)) continue; vistos.add(r);
    const [x1, y1, x2, y2, cl] = r, dx = b.x - a.x, dy = b.y - a.y, ex = x2 - x1, ey = y2 - y1, q = dx * ey - dy * ex;
    if (Math.abs(q) < 1e-6) continue;
    const s = ((x1 - a.x) * ey - (y1 - a.y) * ex) / q, t = ((x1 - a.x) * dy - (y1 - a.y) * dx) / q;
    if (s < 0 || s > 1 || t < 0 || t > 1) continue;
    const c = Math.hypot(ex, ey), sen = Math.abs(q) / (c * Math.hypot(dx, dy)), livre = cl === 'path' ? 3.2 : /rail|transit/.test(cl) ? 6.4 : /motorway|trunk|primary|secondary/.test(cl) ? 6 : 5, d = Math.min(a.d + 0, b.d + 0);
    if (sen < 0.3 || d < 3) continue;
    passagens.push({ p, a: p.ids[i - 1], b: p.ids[i], x: a.x + dx * s, y: a.y + dy * s, ux: ex / c, uy: ey / c, livre, cl });
  }
}
// Onde há espaço para rampa, sobe a ponte; o resto escava-se por baixo
for (const v of V) v.sobe = 0;
for (const q of passagens) for (const i of [q.a, q.b]) {
  const v = V[i], ritmo = q.p.tipo === 3 ? 0.3 : 0.055;
  v.sobe = Math.max(v.sobe, Math.min(altura(q.x, q.y) + q.livre - v.h, v.d * ritmo)); v.ritmo = ritmo;
}
for (let n = 0, mexeu = true; mexeu && n < 400; n++) { mexeu = false; for (const v of V) for (const [b, c] of v.l) { const o = V[b], r = v.ritmo ?? 0.055, s = Math.min(v.sobe - c * r, o.d * r); if (s > o.sobe + 0.01) { o.sobe = s; o.ritmo ??= r; mexeu = true; } } }
for (const v of V) v.h = v.fixo ?? Math.max(v.h + v.sobe, v.chao + Math.min(0.6, v.d * 0.1));
for (let n = 0; n < 14; n++) for (const v of V) if (v.fixo === null) { let s = 0; for (const [b] of v.l) s += V[b].h; v.h = Math.max(v.h * 0.5 + (s / v.l.length) * 0.5, v.chao + Math.min(0.4, v.d * 0.08)); }

const antes = Float32Array.from(novo);
for (const q of passagens) {
  if (q.p.tipo === 3) continue;
  const alvo = (V[q.a].h + V[q.b].h) / 2 - q.livre, base = altura(q.x, q.y);
  if (base <= alvo) continue;
  const larg = /motorway|trunk/.test(q.cl) ? 13 : /primary|secondary|rail|transit/.test(q.cl) ? 9 : 6, r = Math.ceil(85 / METRO);
  for (let y = Math.max(0, Math.floor(q.y - r)); y < Math.min(H, q.y + r); y++) for (let x = Math.max(0, Math.floor(q.x - r)); x < Math.min(W, q.x + r); x++) {
    const dx = x + 0.5 - q.x, dy = y + 0.5 - q.y, s = Math.abs(dx * q.ux + dy * q.uy) * METRO, w = Math.abs(dx * q.uy - dy * q.ux) * METRO, i = y * W + x;
    if (agua[i]) continue;
    const k = (1 - suave(18, 82, s)) * (1 - suave(larg, larg + 11, w));
    if (k > 0) novo[i] = Math.min(novo[i], antes[i] - Math.min(5.5, Math.max(0, antes[i] - alvo)) * k);
  }
}
// À volta de cada ponta, o chão fica como estava
for (const v of V) if (v.l.length === 1) { const r = 4; for (let y = Math.floor(v.y - r); y <= v.y + r; y++) for (let x = Math.floor(v.x - r); x <= v.x + r; x++) { if (x < 0 || y < 0 || x >= W || y >= H) continue; const k = 1 - suave(4, 12, Math.hypot(x + 0.5 - v.x, y + 0.5 - v.y) * METRO), i = y * W + x; novo[i] += (antes[i] - novo[i]) * k; } }

const lnglat = (x, y) => [((x / L + X0) / N) * 360 - 180, (Math.atan(Math.sinh(Math.PI * (1 - (2 * (y / L + Y0)) / N))) * 180) / Math.PI].map((v) => Math.round(v * 1e6));
const saida = pontes.map(({ ids, tipo, larg, modelo }) => {
  const pil = [];
  let s = 0, ult = 0;
  const l = ids.reduce((q, id, i) => q + (i ? Math.hypot(V[id].x - V[ids[i - 1]].x, V[id].y - V[ids[i - 1]].y) * METRO : 0), 0), vao = tipo === 3 ? 18 : 30;
  if (modelo === 'ponte-de-sao-joao') {
    // Os pilares verdadeiros: dois grandes no rio e os outros nas encostas
    const norte = V[ids[0]].y < V[ids.at(-1)].y; let j = 0, c = 0; const alvos = [0.12, 0.24, 0.36, 0.61, 0.73, 0.85].map((f) => (norte ? f : 1 - f) * l).sort((a, b) => a - b);
    for (let i = 1; i < ids.length - 1 && j < alvos.length; i++) { c += Math.hypot(V[ids[i]].x - V[ids[i - 1]].x, V[ids[i]].y - V[ids[i - 1]].y) * METRO; if (c >= alvos[j]) { pil.push(i, Math.round(altura(V[ids[i]].x, V[ids[i]].y) * 10)); j++; } }
  } else if (!modelo || modelo === 'ponte-do-freixo') for (let i = 1; i < ids.length - 1; i++) {
    const v = V[ids[i]], a = V[ids[i - 1]], b = V[ids[i + 1]], c = altura(v.x, v.y);
    s += Math.hypot(v.x - a.x, v.y - a.y) * METRO;
    if (s - ult < vao || l - s < vao * 0.6 || v.h - c < (tipo === 3 ? 2 : 3.6)) continue;
    if (passagens.some((q) => { const dx = v.x - q.x, dy = v.y - q.y; return Math.abs(dx * q.uy - dy * q.ux) * METRO < 9 && Math.hypot(dx, dy) * METRO < 40; })) continue;
    pil.push(i, Math.round(c * 10)); ult = s;
  }
  return [tipo, +larg.toFixed(1), ids.flatMap((id) => [...lnglat(V[id].x, V[id].y), Math.round(V[id].h * 10)]), pil, modelo ?? 0];
});
fs.writeFileSync('dados/pontes.json', JSON.stringify(saida));
console.log(`${saida.length} pontes e viadutos, ${passagens.length} passagens por baixo, ${saida.reduce((q, p) => q + p[3].length / 2, 0)} pilares`);

const fora = new Int16Array(W * H); let n = 0;
for (let i = 0; i < fora.length; i++) { fora[i] = Math.round((novo[i] - h[i]) * 10); if (fora[i]) n++; }
const z = zlib.gzipSync(Buffer.from(fora.buffer), { level: 9 });
fs.writeFileSync('dados/relevo.gz', z);
console.log(`${((n / fora.length) * 100).toFixed(1)}% do relevo corrigido, ${(z.length / 1024).toFixed(0)} KB`);
