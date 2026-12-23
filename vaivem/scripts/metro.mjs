// Transforma o horário oficial do Metro do Porto (GTFS) em dados/metro.json.
// node scripts/metro.mjs            descarrega o ficheiro do site do Metro
// node scripts/metro.mjs caminho.zip  usa um ficheiro que já está no disco
import fs from 'node:fs';
import zlib from 'node:zlib';
import { VectorTile } from '@mapbox/vector-tile';
import { PbfReader } from 'pbf';

const FONTE = 'https://www.metrodoporto.pt/metrodoporto/uploads/document/file/794/google_transit.zip';
const zip = process.argv[2] ? fs.readFileSync(process.argv[2]) : Buffer.from(await (await fetch(FONTE, { headers: { 'User-Agent': 'mapa-3d/0.1' } })).arrayBuffer());
const ficheiros = {};
let fim = zip.length - 22;
while (zip.readUInt32LE(fim) !== 0x06054b50) fim--;
for (let i = 0, p = zip.readUInt32LE(fim + 16); i < zip.readUInt16LE(fim + 10); i++) {
  const n = zip.readUInt16LE(p + 28), loc = zip.readUInt32LE(p + 42), nome = zip.toString('utf8', p + 46, p + 46 + n);
  const ini = loc + 30 + zip.readUInt16LE(loc + 26) + zip.readUInt16LE(loc + 28), dados = zip.subarray(ini, ini + zip.readUInt32LE(p + 20));
  ficheiros[nome] = zip.readUInt16LE(p + 10) ? zlib.inflateRawSync(dados) : dados;
  p += 46 + n + zip.readUInt16LE(p + 30) + zip.readUInt16LE(p + 32);
}
function* tabela(nome) {
  const linhas = ficheiros[nome].toString('utf8').replace(/^\uFEFF/, '').split(/\r?\n/), cab = linhas[0].split(',');
  for (const l of linhas.slice(1)) if (l) { const c = l.split(','); yield Object.fromEntries(cab.map((k, j) => [k, c[j]])); }
}

/* ---------- estações, linhas e viagens ---------- */
const NOMES = { 'NorteShopping I Sete Bicas': 'NorteShopping / Sete Bicas', 'VC Fashion Outlet I Modivas': 'VC Fashion Outlet / Modivas', 'Zona Indústrial': 'Zona Industrial' };
const estacoes = [], pos = {};
for (const s of tabela('stops.txt')) { pos[s.stop_id] = estacoes.length; const nome = NOMES[s.stop_name] ?? s.stop_name; estacoes.push([nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), nome, +s.stop_lon, +s.stop_lat]); }
const viagens = {};
for (const t of tabela('trips.txt')) viagens[t.trip_id] = { t, h: [] };
const seg = (h) => { const [a, b, c] = h.split(':').map(Number); return a * 3600 + b * 60 + c; };
for (const s of tabela('stop_times.txt')) viagens[s.trip_id].h.push([+s.stop_sequence, pos[s.stop_id], seg(s.departure_time)]);
const servicos = [], indice = {}, calendario = [];
for (const c of tabela('calendar.txt')) { indice[c.service_id] = servicos.length; servicos.push(c.service_id); calendario.push([c.start_date, c.end_date, ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'].map((d) => c[d]).join('')]); }
const excecoes = {};
// Nos feriados o ficheiro troca o expresso por um serviço que não existe: nesses dias não há expresso
for (const c of tabela('calendar_dates.txt')) { if (c.service_id === 'BexDF') (excecoes[c.date] ??= {})[indice.BexpU] = 0; if (!(c.service_id in indice)) continue; (excecoes[c.date] ??= {})[indice[c.service_id]] = c.exception_type === '1' ? 1 : 0; }

const padroes = new Map();
for (const { t, h } of Object.values(viagens)) {
  h.sort((a, b) => a[0] - b[0]);
  const chave = `${t.route_id};${h.map((x) => x[1]).join()}`;
  let p = padroes.get(chave);
  if (!p) padroes.set(chave, (p = { linha: t.route_id.toLowerCase(), sentido: +t.direction_id, paragens: h.map((x) => x[1]), perfis: [], ind: new Map(), partidas: {} }));
  const rel = h.map((x) => x[2] - h[0][2]), k = rel.join();
  if (!p.ind.has(k)) { p.ind.set(k, p.perfis.length); p.perfis.push(rel.map((v, i) => v - (rel[i - 1] ?? 0))); }
  (p.partidas[indice[t.service_id]] ??= []).push([h[0][2], p.ind.get(k)]);
}
const lista = [...padroes.values()], linhas = [];
for (const r of tabela('routes.txt')) {
  const id = r.route_id.toLowerCase(), maior = lista.filter((p) => p.linha === id && !p.sentido).sort((a, b) => b.paragens.length - a.paragens.length)[0];
  linhas.push([id, r.route_short_name, `${estacoes[maior.paragens[0]][1]} – ${estacoes[maior.paragens.at(-1)][1]}`, `#${r.route_color}`]);
}

/* ---------- carris: o ficheiro só traz retas entre estações, o caminho vem do mapa ---------- */
const Z = 14, N = 2 ** Z, KX = Math.cos(41.18 * Math.PI / 180) * 111320, KY = 111195, UNI = 40075016.7 * Math.cos(41.18 * Math.PI / 180) / N / 4096;
const tx = (lng) => ((lng + 180) / 360) * N, ty = (lat) => ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * N;
const lngDe = (x) => (x / N) * 360 - 180, latDe = (y) => (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / N))) * 180) / Math.PI;
const quadrados = new Set();
for (const p of lista) for (let i = 1; i < p.paragens.length; i++) { const a = estacoes[p.paragens[i - 1]], b = estacoes[p.paragens[i]]; for (let k = 0; k <= 8; k++) { const x = tx(a[2] + ((b[2] - a[2]) * k) / 8), y = ty(a[3] + ((b[3] - a[3]) * k) / 8); for (const u of [-0.35, 0.35]) for (const v of [-0.35, 0.35]) quadrados.add(`${Math.floor(x + u)}/${Math.floor(y + v)}`); } }
const url = (await (await fetch('https://tiles.openfreemap.org/planet')).json()).tiles[0], pedir = [...quadrados], lidos = [];
for (let i = 0; i < pedir.length; i += 16) lidos.push(...await Promise.all(pedir.slice(i, i + 16).map(async (k) => { const [x, y] = k.split('/').map(Number); return [x, y, new VectorTile(new PbfReader(new Uint8Array(await (await fetch(url.replace('{z}', Z).replace('{x}', x).replace('{y}', y))).arrayBuffer())))]; })));

const nos = new Map(), gx = [], gy = [], pontas = new Set();
let brutas = [];
const no = (x, y, borda) => {
  const k = `${x},${y}`;
  if (nos.has(k)) return nos.get(k);
  if (borda) for (let a = -5; a <= 5; a++) for (let b = -5; b <= 5; b++) { const v = nos.get(`${x + a},${y + b}`); if (v !== undefined) return v; }
  nos.set(k, gx.length); gx.push(x); gy.push(y);
  return gx.length - 1;
};
const CUSTO = { crossover: 2.5, yard: 4, siding: 2, spur: 4 };
for (const [x, y, t] of lidos) {
  const c = t.layers.transportation;
  for (let i = 0; i < (c?.length ?? 0); i++) {
    const f = c.feature(i), p = f.properties;
    if (f.type !== 2 || p.subclass !== 'light_rail') continue;
    const tipo = p.brunnel === 'tunnel' ? 1 : p.brunnel === 'bridge' ? 2 : 0;
    for (const l of f.loadGeometry()) for (let k = 1; k < l.length; k++) {
      const a = l[k - 1], dx = l[k].x - a.x, dy = l[k].y - a.y;
      let t0 = 0, t1 = 1;
      for (const [o, d] of [[a.x, dx], [a.y, dy]]) { if (!d) { if (o < 0 || o > 4096) t1 = -1; continue; } const u = -o / d, v = (4096 - o) / d; t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v)); }
      if (t1 <= t0) continue;
      const [n1, n2] = [t0, t1].map((q) => { const u = Math.round(a.x + dx * q), v = Math.round(a.y + dy * q); return no(x * 4096 + u, y * 4096 + v, u % 4096 === 0 || v % 4096 === 0); });
      if (n1 === n2) continue;
      brutas.push([n1, n2, CUSTO[p.service] ?? 1, tipo]);
      if (k === 1) pontas.add(n1);
      if (k === l.length - 1) pontas.add(n2);
    }
  }
}
// Agulhas que encostam ao meio de outra via
const cortes = new Map();
for (const p of pontas) brutas.forEach(([a, b], i) => {
  if (a === p || b === p || Math.min(gx[a], gx[b]) > gx[p] + 6 || Math.max(gx[a], gx[b]) < gx[p] - 6 || Math.min(gy[a], gy[b]) > gy[p] + 6 || Math.max(gy[a], gy[b]) < gy[p] - 6) return;
  const dx = gx[b] - gx[a], dy = gy[b] - gy[a], t = ((gx[p] - gx[a]) * dx + (gy[p] - gy[a]) * dy) / (dx * dx + dy * dy);
  if (t > -0.02 && t < 1.02 && Math.hypot(gx[a] + t * dx - gx[p], gy[a] + t * dy - gy[p]) < 5) (cortes.get(i) ?? cortes.set(i, []).get(i)).push([t, p]);
});
// Pedaços de 15 m no máximo, para haver sempre um ponto ao pé de cada estação
brutas = brutas.flatMap(([a, b, c, tipo], i) => {
  const l = [a, ...(cortes.get(i) ?? []).sort((p, q) => p[0] - q[0]).map((q) => q[1]), b], sai = [];
  for (let k = 1; k < l.length; k++) {
    const [p, q] = [l[k - 1], l[k]], m = Math.max(1, Math.ceil((Math.hypot(gx[q] - gx[p], gy[q] - gy[p]) * UNI) / 15));
    let antes = p;
    for (let n = 1; n <= m; n++) { let este = q; if (n < m) { este = gx.length; gx.push(gx[p] + ((gx[q] - gx[p]) * n) / m); gy.push(gy[p] + ((gy[q] - gy[p]) * n) / m); } if (este !== antes) sai.push([antes, este, c, tipo]); antes = este; }
  }
  return sai;
});
const px = gx.map((v) => v * UNI), py = gy.map((v) => -v * UNI), saem = px.map(() => []), grade = new Map(), LADO = 20;
brutas.forEach(([a, b], i) => { const k = `${Math.floor((px[a] + px[b]) / 2 / LADO)},${Math.floor((py[a] + py[b]) / 2 / LADO)}`; (grade.get(k) ?? grade.set(k, []).get(k)).push(i); });
// Circula-se pela direita: custa mais ir na via que tem outra paralela à direita
const contra = (a, b, i) => {
  const mx = (px[a] + px[b]) / 2, my = (py[a] + py[b]) / 2, d = Math.hypot(px[b] - px[a], py[b] - py[a]), ux = (px[b] - px[a]) / d, uy = (py[b] - py[a]) / d;
  for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) for (const j of grade.get(`${Math.floor(mx / LADO) + u},${Math.floor(my / LADO) + v}`) ?? []) {
    if (j === i || brutas[j][2] > 1) continue;
    const [p, q] = brutas[j], e = Math.hypot(px[q] - px[p], py[q] - py[p]), c = Math.abs(((px[q] - px[p]) * ux + (py[q] - py[p]) * uy) / e), x = (px[p] + px[q]) / 2 - mx, y = (py[p] + py[q]) / 2 - my, lado = x * uy - y * ux, longe = Math.abs(x * ux + y * uy);
    if (c > 0.97 && lado > 2 && lado < 12 && longe < 12) return true;
  }
  return false;
};
brutas.forEach(([a, b, c, tipo], i) => { const d = Math.hypot(px[b] - px[a], py[b] - py[a]); saem[a].push([b, d, d * (contra(a, b, i) ? c * 1.35 : c), tipo]); saem[b].push([a, d, d * (contra(b, a, i) ? c * 1.35 : c), tipo]); });
console.log('quadrados', pedir.length, 'troços de carril', brutas.length);

class Monte { constructor() { this.a = []; } por(x) { const a = this.a; let i = a.push(x) - 1; while (i) { const p = (i - 1) >> 1; if (a[p][0] <= x[0]) break; a[i] = a[p]; i = p; } a[i] = x; } tirar() { const a = this.a, r = a[0], x = a.pop(); if (a.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= a.length) break; if (c + 1 < a.length && a[c + 1][0] < a[c][0]) c++; if (a[c][0] >= x[0]) break; a[i] = a[c]; i = c; } a[i] = x; } return r; } }
const xy = (e) => [tx(e[2]) * 4096 * UNI, -ty(e[3]) * 4096 * UNI];
function caminho(paragens) {
  const perto = paragens.map((i) => { const [x, y] = xy(estacoes[i]); for (const raio of [70, 200]) { const m = new Map(); px.forEach((v, n) => { const d = Math.hypot(v - x, py[n] - y); if (d < raio && saem[n].length) m.set(n, d * 1.5); }); if (m.size) return m; } throw new Error(`sem carris ao pé de ${estacoes[i][1]}`); });
  let custo = perto[0];
  const voltas = [];
  for (let k = 1; k < paragens.length; k++) {
    const dist = new Map(), de = new Map(), fila = new Monte(), falta = new Set(perto[k].keys()), novo = new Map(), max = Math.min(...custo.values()) + 1e5;
    for (const [n, c] of custo) { dist.set(n, c); fila.por([c, n]); }
    while (fila.a.length && falta.size) {
      const [d, n] = fila.tirar();
      if (d > dist.get(n) || d > max) continue;
      if (falta.delete(n)) novo.set(n, d + perto[k].get(n));
      for (const [q, , c, tipo] of saem[n]) if (d + c < (dist.get(q) ?? Infinity)) { dist.set(q, d + c); de.set(q, [n, tipo]); fila.por([d + c, q]); }
    }
    if (!novo.size) throw new Error(`não há carris entre ${estacoes[paragens[k - 1]][1]} e ${estacoes[paragens[k]][1]}`);
    voltas.push(de); custo = novo;
  }
  let n = [...custo].sort((a, b) => a[1] - b[1])[0][0];
  const via = [[n, null]];
  for (let k = voltas.length - 1; k >= 0; k--) while (voltas[k].has(n)) { const [a, tipo] = voltas[k].get(n); via[0][1] = tipo; via.unshift([a, null]); n = a; }
  // Cada ponto guarda se o carril que lá chega vai em túnel ou em ponte
  via[0][1] = via[1][1];
  const pontos = [];
  let s = 0;
  for (const [i, tipo] of via) { const u = pontos.at(-1); if (u) { const d = Math.hypot(px[i] - u[0], py[i] - u[1]); if (d < 0.05) continue; s += d; } pontos.push([px[i], py[i], s, tipo ?? 0]); }
  let antes = 0;
  const dist = paragens.map((i) => {
    const [x, y] = xy(estacoes[i]); let m = Infinity, melhor = antes;
    for (let k = 1; k < pontos.length; k++) { const [a, b] = [pontos[k - 1], pontos[k]]; if (b[2] < antes) continue; const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy))), d = Math.hypot(a[0] + t * dx - x, a[1] + t * dy - y); if (d < m - 0.01) { m = d; melhor = a[2] + t * (b[2] - a[2]); } }
    return (antes = Math.max(antes, melhor));
  });
  return { pontos, dist };
}
function simples(l, tol = 0.35) {
  const fica = new Uint8Array(l.length), pilha = [[0, l.length - 1]];
  fica[0] = fica[l.length - 1] = 1;
  l.forEach((p, i) => { if (i && p[3] !== l[i - 1][3]) fica[i - 1] = 1; });
  while (pilha.length) {
    const [a, b] = pilha.pop(), dx = l[b][0] - l[a][0], dy = l[b][1] - l[a][1], m = dx * dx + dy * dy;
    let pior = tol, qual = 0;
    for (let i = a + 1; i < b; i++) { const x = l[i][0] - l[a][0], y = l[i][1] - l[a][1], t = m ? Math.max(0, Math.min(1, (x * dx + y * dy) / m)) : 0, d = Math.hypot(x - t * dx, y - t * dy); if (d > pior) { pior = d; qual = i; } }
    if (qual) { fica[qual] = 1; pilha.push([a, qual], [qual, b]); }
  }
  return l.filter((_, i) => fica[i]);
}
const tracos = [], tipos = [];
const saida = lista.map((p) => {
  const { pontos, dist } = caminho(p.paragens), feito = simples(pontos);
  let x = 0, y = 0, d = 0;
  tracos.push(feito.flatMap(([a, b, m]) => { const n = [Math.round(lngDe(a / UNI / 4096) * 1e6), Math.round(latDe(-b / UNI / 4096) * 1e6), Math.round(m * 10)], v = [n[0] - x, n[1] - y, n[2] - d]; [x, y, d] = n; return v; }));
  tipos.push(feito.map((q) => q[3]).join(''));
  const reta = p.paragens.reduce((s, i, k) => { if (!k) return 0; const [a, b] = [xy(estacoes[p.paragens[k - 1]]), xy(estacoes[i])]; return s + Math.hypot(a[0] - b[0], a[1] - b[1]); }, 0);
  const pior = Math.max(...dist.slice(1).map((v, k) => { const [a, b] = [xy(estacoes[p.paragens[k]]), xy(estacoes[p.paragens[k + 1]])]; return (v - dist[k]) / Math.hypot(a[0] - b[0], a[1] - b[1]); }));
  console.log(p.linha, estacoes[p.paragens[0]][1], '→', estacoes[p.paragens.at(-1)][1], p.paragens.length, 'estações', Math.round(dist.at(-1)), 'm, reta', Math.round(reta), 'maior desvio', pior.toFixed(2), 'viagens', Object.values(p.partidas).flat().length);
  return { linha: p.linha, sentido: p.sentido, paragens: p.paragens, dist: dist.map(Math.round), perfis: p.perfis, partidas: Object.fromEntries(Object.entries(p.partidas).map(([s, l]) => [s, l.sort((a, b) => a[0] - b[0]).flat()])) };
});
const porExtenso = (d) => `${+d.slice(6)}/${+d.slice(4, 6)}/${d.slice(0, 4)}`;
fs.writeFileSync('dados/metro.json', JSON.stringify({ origem: `horário oficial do Metro do Porto, de ${porExtenso(calendario[0][0])} a ${porExtenso(calendario[0][1])}`, estacoes, linhas, padroes: saida, tracos, tipos, calendario, excecoes }));
console.log(linhas, (fs.statSync('dados/metro.json').size / 1e6).toFixed(2), 'MB');
