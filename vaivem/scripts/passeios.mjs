// Faz a rede de quem anda a pé (dados/passeios.json) com as ruas, caminhos e escadas dos quadrados do mapa e a altitude do relevo.
import fs from 'node:fs';
import { VectorTile } from '@mapbox/vector-tile';
import { PbfReader } from 'pbf';
import { quadrado } from '../src/services/relevo.service.js';

const Z = 14, N = 2 ** Z, CAIXA = [-8.695, 41.126, -8.55, 41.187];
const tx = (lng) => ((lng + 180) / 360) * N, ty = (lat) => ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * N;
const lngDe = (x) => (x / N) * 360 - 180, latDe = (y) => (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / N))) * 180) / Math.PI;
const url = (await (await fetch('https://tiles.openfreemap.org/planet')).json()).tiles[0];

const pontas = new Set(), nos = new Map(), xs = [], ys = [], alturas = [], arestas = [], ponteDe = [];
const quadrados = [];
for (let x = Math.floor(tx(CAIXA[0])); x <= tx(CAIXA[2]); x++) for (let y = Math.floor(ty(CAIXA[3])); y <= ty(CAIXA[1]); y++) quadrados.push([x, y]);
const lidos = await Promise.all(quadrados.map(async ([x, y]) => {
  const [t, r] = await Promise.all([fetch(url.replace('{z}', Z).replace('{x}', x).replace('{y}', y)), quadrado(Z, x, y)]);
  return [x, y, new VectorTile(new PbfReader(new Uint8Array(await t.arrayBuffer()))), (i, j) => r.h[j * 256 + i]];
}));
const relevo = new Map(lidos.map(([x, y, , r]) => [`${x}/${y}`, r]));
const alturaEm = (gx, gy) => { const x = Math.floor(gx / 4096), y = Math.floor(gy / 4096), r = relevo.get(`${x}/${y}`); return r ? r(Math.min(255, Math.floor((gx - x * 4096) / 16)), Math.min(255, Math.floor((gy - y * 4096) / 16))) : 0; };
const no = (gx, gy, borda) => {
  // Nos limites dos quadrados os dois lados podem diferir um passo da grelha
  const k = `${gx},${gy}`;
  if (nos.has(k)) return nos.get(k);
  if (borda) for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) { const v = nos.get(`${gx + a},${gy + b}`); if (v !== undefined) return v; }
  const id = xs.length; nos.set(k, id); xs.push(gx); ys.push(gy); alturas.push(alturaEm(gx, gy)); ponteDe.push(true);
  return id;
};
const FORA = new Set(['motorway', 'rail', 'transit', 'ferry', 'aerialway', 'raceway', 'busway', 'motorway_construction']);
for (const [x, y, t] of lidos) {
  const c = t.layers.transportation;
  for (let i = 0; i < (c?.length ?? 0); i++) {
    const f = c.feature(i), p = f.properties;
    if (f.type !== 2 || FORA.has(p.class) || /construction|platform|corridor/.test(`${p.class} ${p.subclass}`) || p.access === 'no' || p.foot === 'no' || (p.class === 'trunk' && !p.foot)) continue;
    const tipo = p.subclass === 'steps' ? 1 : p.brunnel === 'bridge' ? 2 : 0;
    for (const l of f.loadGeometry()) { for (let k = 1; k < l.length; k++) {
      // Corta o que passa para o quadrado do lado
      let [a, b] = [l[k - 1], l[k]], t0 = 0, t1 = 1; const dx = b.x - a.x, dy = b.y - a.y;
      for (const [o, d] of [[a.x, dx], [a.y, dy]]) { if (!d) { if (o < 0 || o > 4096) t1 = -1; continue; } const u = -o / d, v = (4096 - o) / d; t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v)); }
      if (t1 <= t0) continue;
      const m = [t0, t1].map((q) => [Math.round(a.x + dx * q), Math.round(a.y + dy * q)]);
      const [n1, n2] = m.map(([u, v]) => no(x * 4096 + u, y * 4096 + v, u % 4096 === 0 || v % 4096 === 0));
      if (n1 === n2) continue;
      if (tipo !== 2) ponteDe[n1] = ponteDe[n2] = false;
      arestas.push([n1, n2, tipo]);
      if (k === 1) pontas.add(n1);
      if (k === l.length - 1) pontas.add(n2);
    } }
  }
}
// Uma rua pode encostar ao meio de outra sem partilhar um ponto: aí divide-se o troço
const CEL = 96, celas = new Map(), cortes = new Map();
arestas.forEach(([a, b], i) => { for (let u = Math.floor(Math.min(xs[a], xs[b]) / CEL); u <= Math.max(xs[a], xs[b]) / CEL; u++) for (let v = Math.floor(Math.min(ys[a], ys[b]) / CEL); v <= Math.max(ys[a], ys[b]) / CEL; v++) { const k = u + ',' + v; (celas.get(k) ?? celas.set(k, []).get(k)).push(i); } });
for (const p of pontas) {
  const vistos = new Set();
  for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) for (const i of celas.get((Math.floor(xs[p] / CEL) + u) + ',' + (Math.floor(ys[p] / CEL) + v)) ?? []) {
    const [a, b] = arestas[i];
    if (vistos.has(i) || a === p || b === p) continue;
    vistos.add(i);
    const dx = xs[b] - xs[a], dy = ys[b] - ys[a], t = ((xs[p] - xs[a]) * dx + (ys[p] - ys[a]) * dy) / (dx * dx + dy * dy);
    if (t < -0.02 || t > 1.02 || Math.hypot(xs[a] + t * dx - xs[p], ys[a] + t * dy - ys[p]) > 5) continue;
    (cortes.get(i) ?? cortes.set(i, []).get(i)).push([t, p]);
  }
}
for (const [i, l] of cortes) { const [a, b, t] = arestas[i], c = [a, ...l.sort((p, q) => p[0] - q[0]).map((q) => q[1]), b]; arestas[i] = [c[0], c[1], t]; for (let k = 2; k < c.length; k++) if (c[k] !== c[k - 1]) arestas.push([c[k - 1], c[k], t]); }

// Em cima de uma ponte o relevo diz a altura do rio: a altura vem das pontas
const viz = new Map(); for (const [a, b] of arestas) for (const [p, q] of [[a, b], [b, a]]) if (ponteDe[p]) (viz.get(p) ?? viz.set(p, []).get(p)).push(q);
for (const p of viz.keys()) alturas[p] = 65;
for (let r = 0; r < 4000; r++) for (const [p, v] of viz) alturas[p] = v.reduce((s, q) => s + alturas[q], 0) / v.length;

// Só fica a parte ligada maior
const pai = xs.map((_, i) => i), raiz = (i) => { while (pai[i] !== i) i = pai[i] = pai[pai[i]]; return i; };
for (const [a, b] of arestas) pai[raiz(a)] = raiz(b);
const tam = {}; xs.forEach((_, i) => { const r = raiz(i); tam[r] = (tam[r] ?? 0) + 1; });
const maior = +Object.entries(tam).sort((a, b) => b[1] - a[1])[0][0], novo = new Map();
const pontos = []; let lx = 0, ly = 0;
xs.forEach((_, i) => { if (raiz(i) !== maior) return; novo.set(i, novo.size); const a = Math.round(lngDe(xs[i] / 4096) * 1e5), b = Math.round(latDe(ys[i] / 4096) * 1e5); pontos.push(a - lx, b - ly, Math.round(alturas[i])); lx = a; ly = b; });
const vistas = new Set(), lig = [];
for (const [a, b, t] of arestas) { if (!novo.has(a)) continue; const u = novo.get(a), v = novo.get(b), k = u < v ? `${u},${v}` : `${v},${u}`; if (vistas.has(k)) continue; vistas.add(k); lig.push(u, v - u, t); }
fs.writeFileSync('dados/passeios.json', JSON.stringify({ pontos, lig }));
console.log('nós', xs.length, 'ligados', novo.size, 'troços', lig.length / 3, 'escadas', lig.filter((v, i) => i % 3 === 2 && v === 1).length, (fs.statSync('dados/passeios.json').size / 1e6).toFixed(2), 'MB');
