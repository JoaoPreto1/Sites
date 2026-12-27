// Zonas desenhadas ao pormenor: ruas com a largura e as faixas verdadeiras, passadeiras, jardins, sebes e árvores.
// O Marquês tem jardim e adro próprios; o resto do Porto sai dos dados de cada rua.
// Lê extratos do OpenStreetMap: node scripts/pormenor.mjs marques.json vias.json edificios.json
// Corre depois de edificios.mjs, porque junta os carros, candeeiros e semáforos aos quadrados dos edifícios.
import fs from 'node:fs';
import zlib from 'node:zlib';
import { createHash } from 'node:crypto';
import pc from 'polygon-clipping';
import { GeoJSONVT } from '@maplibre/geojson-vt';
import { fromGeojsonVt } from '@maplibre/vt-pbf';
import { altitude } from '../src/services/relevo.service.js';

const elements = [], jaHa = new Set();
for (const f of process.argv.slice(2)) for (const e of JSON.parse(fs.readFileSync(f, 'utf8')).elements) { const k = e.type + e.id; if (!jaHa.has(k)) { jaHa.add(k); elements.push(e); } }
const O = [-8.6047, 41.1609], KX = Math.cos(O[1] * Math.PI / 180) * 111320, KY = 111195, FAIXA = 3.2, LUGAR = 2.2, RAIO = 235;
const xy = (g) => [(g.lon - O[0]) * KX, (O[1] - g.lat) * KY], ll = ([x, z]) => [+(O[0] + x / KX).toFixed(7), +(O[1] - z / KY).toFixed(7)];
const vias = elements.filter((e) => e.type === 'way' && e.geometry).map((e) => ({ id: e.id, nos: e.geometry.map((g) => `${g.lon},${g.lat}`), t: e.tags ?? {}, l: e.geometry.map(xy) })), nos = elements.filter((e) => e.type === 'node' && e.tags).map((e) => ({ id: `${e.lon},${e.lat}`, t: e.tags, p: xy(e) }));
const via = (id) => vias.find((v) => v.id === id), dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const sorte = (a, b) => { const v = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return v - Math.floor(v); };
const comp = (l) => l.slice(1).reduce((t, p, i) => t + dist(l[i], p), 0);
/** Ponto, direção e distância ao longo de uma linha. */
const em = (l, s) => { for (let i = 1; i < l.length; i++) { const d = dist(l[i - 1], l[i]); if (s <= d || i === l.length - 1) { const k = s / (d || 1), a = l[i - 1], b = l[i]; return { p: [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], d: [(b[0] - a[0]) / d, (b[1] - a[1]) / d] }; } s -= d; } };
const aparar = (l, a, b) => { const c = comp(l); if (c - a - b < 2) return null; const r = [em(l, a).p]; let s = 0; for (let i = 1; i < l.length - 1; i++) { s += dist(l[i - 1], l[i]); if (s > a + 0.1 && s < c - b - 0.1) r.push(l[i]); } r.push(em(l, c - b).p); return r; };
// Linha ao lado; positivo é para a direita de quem anda
const ladear = (l, o) => l.map((p, i) => { const a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)], d = dist(a, b) || 1; return [p[0] - ((b[1] - a[1]) / d) * o, p[1] + ((b[0] - a[0]) / d) * o]; });
const perto = (p, l) => { let m = Infinity; for (let i = 1; i < l.length; i++) { const a = l[i - 1], b = l[i], dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz || 1))); m = Math.min(m, dist(p, [a[0] + dx * t, a[1] + dz * t])); } return m; };
const dentro = (p, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > p[1] !== r[j][1] > p[1] && p[0] < ((r[j][0] - r[i][0]) * (p[1] - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
const roda = (c, r, n = 20) => Array.from({ length: n }, (_, i) => [c[0] + Math.cos((i / n) * 2 * Math.PI) * r, c[1] + Math.sin((i / n) * 2 * Math.PI) * r]);
const engrossar = (l, r) => pc.union(...l.map((p) => [[roda(p, r, 14)]]), ...l.slice(1).map((b, i) => { const a = l[i], d = dist(a, b) || 1, x = (-(b[1] - a[1]) / d) * r, z = ((b[0] - a[0]) / d) * r; return [[[a[0] + x, a[1] + z], [b[0] + x, b[1] + z], [b[0] - x, b[1] - z], [a[0] - x, a[1] - z]]]; }));

const feitio = [], juntas = new Map(), curto = (p) => ll(p).map((v) => +v.toFixed(6));
// Os traços iguais vão todos numa peça só, para o mapa ter menos o que ler
const linha = (t, l, w) => { if (!l) return; const k = `${t}|${(+w).toFixed(w < 1 ? 2 : 1)}`; if (!juntas.has(k)) { const f = { type: 'Feature', properties: { t, w: +k.split('|')[1] }, geometry: { type: 'MultiLineString', coordinates: [] } }; juntas.set(k, f); feitio.push(f); } juntas.get(k).geometry.coordinates.push(l.map(curto)); };
const area = (t, p) => feitio.push({ type: 'Feature', properties: { t }, geometry: { type: 'Polygon', coordinates: p.map((r) => { const s = r.map(ll); return s[0].join() === s.at(-1).join() ? s : [...s, s[0]]; }) } });
const semaforos = [], abrigos = [], objetos = { candeeiros: [], sebes: [], bancos: [] }, arvores = [], carros = [], postes = [];

// Uma grelha para achar depressa o que está perto
const grelha = (lado) => { const m = new Map(); return { por(x, z, o) { const k = `${Math.floor(x / lado)},${Math.floor(z / lado)}`; m.has(k) ? m.get(k).push(o) : m.set(k, [o]); }, *em(x, z) { for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) yield* m.get(`${Math.floor(x / lado) + i},${Math.floor(z / lado) + j}`) ?? []; } }; };
/* ---------- ruas ---------- */
// De Leça a Campanhã e da Senhora da Hora a Santo Ovídio, em metros a partir do Marquês
const QUADRO = [-9830, -5600, 4700, 7150], noQuadro = ([x, z]) => x > QUADRO[0] && z > QUADRO[1] && x < QUADRO[2] && z < QUADRO[3];
const RUA = /^(primary|secondary|tertiary|residential|living_street|unclassified)(_link)?$/, ruas = vias.filter((v) => RUA.test(v.t.highway) && !v.t.tunnel && !v.t.bridge && !(v.t.layer < 0) && comp(v.l) > 1 && noQuadro(em(v.l, comp(v.l) / 2).p));
const casas = vias.filter((v) => v.t.building && v.t.building !== 'roof' && !(v.t.layer > 0)).map((v) => v.l);
const chaoCasas = grelha(60); for (const c of casas) { const X = c.map((p) => p[0]), Z = c.map((p) => p[1]); for (let x = Math.min(...X); ; x += 60) { for (let z = Math.min(...Z); ; z += 60) { chaoCasas.por(x, z, c); if (z > Math.max(...Z)) break; } if (x > Math.max(...X)) break; } }
const naCasa = (p) => { for (const c of chaoCasas.em(...p)) if (dentro(p, c)) return true; return false; };
const porNo = new Map(); for (const r of ruas) for (const n of r.nos) porNo.has(n) ? porNo.get(n).push(r) : porNo.set(n, [r]);
const pontas = new Map(); for (const r of ruas) for (const n of [r.nos[0], r.nos.at(-1)]) pontas.set(n, (pontas.get(n) ?? 0) + 1);
// Quantas ruas tocam em cada nó, mesmo a meio: é aí que há cruzamentos
const toques = new Map(); for (const r of ruas) r.nos.forEach((n, i) => toques.set(n, (toques.get(n) ?? 0) + (i && i < r.nos.length - 1 ? 2 : 1)));

// Distância às fachadas de cada lado, para acertar a largura dos passeios
const quadro = new Map(), LADO = 20, chaveDe = (x, z) => `${Math.floor(x / LADO)},${Math.floor(z / LADO)}`;
const registar = (m, a, b, o) => { const n = Math.ceil(dist(a, b) / 8) || 1, ja = new Set(); for (let i = 0; i <= n; i++) { const k = chaveDe(a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n); if (!ja.has(k)) { ja.add(k); m.has(k) ? m.get(k).push(o) : m.set(k, [o]); } } };
for (const c of casas) for (let i = 1; i < c.length; i++) registar(quadro, c[i - 1], c[i], [c[i - 1], c[i]]);
function parede(p, d, max = 14) {
  let m = Infinity;
  for (const k of new Set([0, 5, 10, max].map((s) => chaveDe(p[0] + d[0] * s, p[1] + d[1] * s)))) for (const [a, b] of quadro.get(k) ?? []) {
    const ex = b[0] - a[0], ez = b[1] - a[1], den = d[0] * ez - d[1] * ex; if (Math.abs(den) < 1e-6) continue;
    const t = ((a[0] - p[0]) * ez - (a[1] - p[1]) * ex) / den, u = ((a[0] - p[0]) * d[1] - (a[1] - p[1]) * d[0]) / den;
    if (t > 0.5 && t < m && t < max && u >= 0 && u <= 1) m = t;
  }
  return m;
}
const mediana = (l) => (l.length ? l.sort((a, b) => a - b)[l.length >> 1] : Infinity);
const NOMAPA = { primary: 9.4, secondary: 9.4, tertiary: 7.4 };
for (const r of ruas) {
  const c = comp(r.l), t = r.t, maior = /^(primary|secondary|tertiary)/.test(t.highway); r.sentido = t.oneway === 'yes' || t.junction === 'roundabout'; r.n = +(t.lanes ?? (r.sentido ? 1 : 2)); r.w = +(t.width ?? Math.max(4, r.n * (maior ? FAIXA : 2.9) + 0.5));
  const e = [], d = []; for (let s = Math.min(6, c / 2); s < c; s += 9) { const o = em(r.l, s); d.push(parede(o.p, [-o.d[1], o.d[0]])); e.push(parede(o.p, [o.d[1], -o.d[0]])); }
  const D = mediana(d), E = mediana(e), livre = D + E;
  // Sem largura no mapa, a rua não pode ser mais larga do que o espaço entre as casas
  if (!t.width && livre < r.w + 1.8) r.w = Math.max(2.8, livre - 1.8);
  const diz = (l) => { const v = t[`parking:${l}`] ?? t['parking:both']; return v === undefined ? null : /lane|street_side|on_kerb|half/.test(v); };
  const cabe = (f) => f < 13 && f > r.w / 2 + LUGAR + 1.1, facil = /residential|unclassified|tertiary$/.test(t.highway) && c > 22;
  r.dir = diz('right') ?? (facil && cabe(D)); r.esq = diz('left') ?? (facil && cabe(E) && (!r.dir || livre > r.w + 2 * LUGAR + 3.4));
  if (r.sentido && !r.dir && diz('left')) r.esq = true;
  const passeio = (f, ha) => { const beira = r.w / 2 + (ha ? LUGAR : 0); return f < beira + 5.5 ? f + 0.4 : beira + 2.2; };
  r.passeio = +Math.max(NOMAPA[t.highway.replace('_link', '')] ?? 6.8, 2 * Math.max(passeio(D, r.dir), passeio(E, r.esq))).toFixed(1);
  r.pedra = /sett|cobblestone|paving/.test(t.surface ?? '');
}
const jardim = via(13716207).l.slice(0, -1);
area('passeio', [[[-14, -47], [14, -111], [83, -99], [57, -30], [24, 68], [-52, 38], [-29, -3]]]);
for (const r of ruas) linha('passeio', r.l, r.passeio);
const servico = vias.filter((v) => v.t.highway === 'service' && v.l.every((p) => p[0] < 0 && p[0] > -140 && p[1] < 10 && p[1] > -90)); for (const r of servico) linha('cubo', r.l, 5);
// Ruas só de peões, de casa a casa
const larguraPeoes = (l) => { const c = comp(l), w = []; for (let s = Math.min(5, c / 2); s < c; s += 8) { const o = em(l, s); w.push(parede(o.p, [-o.d[1], o.d[0]]) + parede(o.p, [o.d[1], -o.d[0]])); } const m = mediana(w); return m < 22 ? Math.max(3, m + 0.6) : 5; };
for (const v of vias.filter((v) => v.t.highway === 'pedestrian' && !v.t.tunnel && !v.t.bridge && !(v.t.layer < 0) && noQuadro(v.l[0]) && Math.hypot(...v.l[0]) > 130)) { if (v.nos[0] === v.nos.at(-1)) area('praca', [v.l]); else linha('cubo', v.l, larguraPeoes(v.l)); }
// Onde uma rua ganha uma faixa, alarga aos poucos
for (const r of ruas) {
  const fim = (k) => { const n = r.nos.at(k), o = toques.get(n) === 2 && porNo.get(n)?.find((q) => q !== r && (q.nos[0] === n || q.nos.at(-1) === n)); return o && o.w < r.w - 0.5 && comp(r.l) > 22 ? o.w : 0; };
  const a = fim(0), b = fim(-1); r.miolo = a || b ? aparar(r.l, a ? 9 : 0, b ? 9 : 0) : r.l;
  for (const [w, l] of [[a, r.l], [b, [...r.l].reverse()]]) if (w) { const p = em(l, 0), q = em(l, 9), c = (o, h) => [o.p[0] - o.d[1] * h, o.p[1] + o.d[0] * h]; r.canto ??= []; r.canto.push((f) => [c(p, w / 2 + f), c(q, r.w / 2 + f), c(q, -r.w / 2 - f), c(p, -w / 2 - f)]); }
}
const junto = new Map(); for (const r of ruas) for (let i = 1; i < r.l.length; i++) registar(junto, r.l[i - 1], r.l[i], r);
const vizinhas = (p) => { const l = new Set(); for (const dx of [-10, 0, 10]) for (const dz of [-10, 0, 10]) for (const r of junto.get(chaveDe(p[0] + dx, p[1] + dz)) ?? []) l.add(r); return l; };
const passagens = nos.filter((n) => /^(crossing|traffic_signals)$/.test(n.t.highway) && (n.t.highway === 'crossing' || n.t.crossing) && n.t.crossing !== 'unmarked' && n.t['crossing:markings'] !== 'no' && noQuadro(n.p)), paragens = nos.filter((n) => n.t.highway === 'bus_stop' && noQuadro(n.p));
const longeDe = (l, p, m) => l.every((n) => dist(n.p, p) > m);
for (const r of ruas) { linha('lancil', r.miolo, r.w + 0.5); for (const c of r.canto ?? []) area('beira', [c(0.25)]); }
const parados = grelha(12);
for (const r of ruas) for (const [s, ha] of [[1, r.dir], [-1, r.esq]]) if (ha) {
  const l = aparar(r.l, 6.5, 6.5); if (!l) continue;
  const p = ladear(l, s * (r.w / 2 + LUGAR / 2)); linha(r.pedra ? 'lugares-pedra' : 'lugares', p, LUGAR + 0.2);
  for (let q = 3; q < comp(p) - 3; q += 5.7) {
    const o = em(p, q); if (sorte(q, r.id % 97) > 0.66 || !noQuadro(o.p) || !longeDe(passagens, o.p, 7) || !longeDe(paragens, o.p, 11)) continue;
    if ([...vizinhas(o.p)].some((x) => x !== r && perto(o.p, x.l) < x.w / 2 + 2.4) || naCasa(o.p)) continue;
    if ([...parados.em(...o.p)].some((x) => dist(x, o.p) < 2.6)) continue; parados.por(...o.p, o.p);
    const rumo = Math.atan2(-o.d[1], o.d[0]) + (r.sentido ? 0 : s > 0 ? 0 : Math.PI); carros.push([o.p, Math.atan2(Math.sin(rumo), Math.cos(rumo)), sorte(r.id % 89, q)]);
  }
}
for (const r of ruas) { linha(r.pedra ? 'pedra' : 'estrada', r.miolo, r.w); for (const c of r.canto ?? []) area(r.pedra ? 'empedrado' : 'alcatrao', [c(0)]); }
/** Setas, uma em cada faixa: l é a rua no sentido em que se anda. */
function setas(r, l, voltas, primeira) {
  const c = comp(l); if (c < 20) return;
  voltas.forEach((v, i) => {
    // Ficam antes da passadeira, se a houver no fim da rua
    const zebra = passagens.filter((n) => r.nos.includes(n.id)).map((n) => { let s = 0, m = [Infinity, 0]; for (let k = 0; k < l.length; k++) { if (k) s += dist(l[k - 1], l[k]); const d = dist(l[k], n.p); if (d < m[0]) m = [d, s]; } return m[1]; }).filter((s) => s > c - 26);
    const { p, d } = em(l, Math.max(5, Math.min(c - 12, ...zebra.map((s) => s - 7.5)))), o = ((primeira + i + 0.5) / r.n - 0.5) * r.w, q = (x, z) => [p[0] + d[0] * x - d[1] * (z + o), p[1] + d[1] * x + d[0] * (z + o)], fim = /through/.test(v) ? 1 : 0.5;
    if (!/through|left|right/.test(v)) return;
    area('sinal', [[q(-2.4, -0.09), q(-2.4, 0.09), q(fim, 0.09), q(fim, -0.09)]]);
    if (/through/.test(v)) area('sinal', [[q(1, -0.42), q(2.4, 0), q(1, 0.42)]]);
    for (const [nome, s] of [['right', 1], ['left', -1]]) if (v.includes(nome)) { area('sinal', [[q(0.3, 0), q(0.5, 0), q(0.5, s * 0.8), q(0.3, s * 0.8)]]); area('sinal', [[q(0, s * 0.8), q(0.8, s * 0.8), q(0.4, s * 1.45)]]); }
  });
}
// BUS escrito no chão, para se ler de quem vem
const LETRAS = [[[0, 0], [0, 3], [0.55, 2.6], [0.55, 1.9], [0, 1.5], [0.6, 1.1], [0.6, 0.4], [0, 0]], [[0, 3], [0, 0.4], [0.3, 0], [0.6, 0.4], [0.6, 3]], [[0.6, 2.6], [0.3, 3], [0, 2.5], [0.05, 1.8], [0.55, 1.2], [0.6, 0.5], [0.3, 0], [0, 0.4]]];
for (const r of ruas) {
  const corte = (n) => (toques.get(n) > 2 ? 8 : r.canto ? 9 : 0), l = aparar(r.l, corte(r.nos[0]), corte(r.nos.at(-1))), pinta = !r.pedra && (r.t.lanes || /^(primary|secondary|tertiary)/.test(r.t.highway)) && r.w > 5;
  const ida = r.sentido ? r.n : Math.min(r.n, +(r.t['lanes:forward'] ?? Math.ceil(r.n / 2))), volta = r.n - ida;
  for (let i = 1; l && pinta && i < r.n; i++) linha(i === volta ? 'eixo' : 'faixa', ladear(l, (i / r.n - 0.5) * r.w), 0.14);
  if (!r.pedra) for (const [marca, li, primeira, n] of [[r.t['turn:lanes'] ?? r.t['turn:lanes:forward'], r.l, volta, ida], [r.t['turn:lanes:backward'], [...r.l].reverse(), ida, volta]]) { const v = marca?.split('|'); if (v && v.length === n) setas(r, li, v, primeira); }
  if (l && r.n > 1 && r.t['busway:right'] === 'lane') { linha('eixo', ladear(l, (1 - 1 / r.n - 0.5) * r.w), 0.22); for (let s = 14; s < comp(l) - 8; s += 42) { const { p, d } = em(l, s), o = (0.5 - 0.5 / r.n) * r.w; LETRAS.forEach((t, k) => linha('eixo', t.map(([a, b]) => { const z = o - 1.1 + k * 0.85 + a, x = b; return [p[0] + d[0] * x - d[1] * z, p[1] + d[1] * x + d[0] * z]; }), 0.15)); } }
}
const luzes = nos.filter((n) => n.t.highway === 'traffic_signals' && noQuadro(n.p));
for (const n of passagens) {
  const r = porNo.get(n.id)?.[0]; if (!r) continue;
  const i = r.nos.indexOf(n.id), a = r.l[Math.max(0, i - 1)], b = r.l[Math.min(r.l.length - 1, i + 1)], d = dist(a, b), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], h = r.w / 2, em2 = (x, z) => [n.p[0] + u[0] * x - u[1] * z, n.p[1] + u[1] * x + u[0] * z];
  linha(r.pedra ? 'remendo-pedra' : 'remendo', [em2(0, -h - (r.esq ? LUGAR : 0)), em2(0, h + (r.dir ? LUGAR : 0))], 4.4); linha('zebra', [em2(0, -h + 0.25), em2(0, h - 0.2)], 3.4);
  if (n.t.crossing !== 'traffic_signals' || luzes.some((x) => x !== n && dist(x.p, n.p) < 16)) continue;
  linha('paragem', [em2(-2.9, r.sentido ? -h + 0.2 : 0.1), em2(-2.9, h - 0.2)], 0.4); if (!r.sentido) linha('paragem', [em2(2.9, -h + 0.2), em2(2.9, -0.1)], 0.4);
  for (const s of [-1, 1]) semaforos.push([em2(-2.2 * (r.sentido ? 1 : s), s * (h + 0.6)), Math.atan2(-u[1], u[0]) + (r.sentido || s > 0 ? 0 : Math.PI)]);
}
// Semáforos dos carros: param antes do traço, do lado direito
for (const n of luzes) {
  if (passagens.includes(n)) continue;
  const r = porNo.get(n.id)?.[0]; if (!r) continue;
  const i = r.nos.indexOf(n.id), a = r.l[Math.max(0, i - 1)], b = r.l[Math.min(r.l.length - 1, i + 1)], d = dist(a, b), h = r.w / 2, sentidos = { forward: [1], backward: [-1] }[n.t['traffic_signals:direction']] ?? (r.sentido ? [1] : [1, -1]);
  for (const k of sentidos) { const u = [((b[0] - a[0]) / d) * k, ((b[1] - a[1]) / d) * k], em2 = (x, z) => [n.p[0] + u[0] * x - u[1] * z, n.p[1] + u[1] * x + u[0] * z]; linha('paragem', [em2(0, r.sentido ? -h + 0.2 : 0.1), em2(0, h - 0.2)], 0.4); semaforos.push([em2(0.7, h + 0.6), Math.atan2(-u[1], u[0])]); if (r.sentido && r.n > 1) semaforos.push([em2(0.7, -h - 0.6), Math.atan2(-u[1], u[0])]); }
}
for (const v of vias.filter((v) => v.t['area:highway'] === 'traffic_island' && noQuadro(v.l[0]))) area('jardim', [v.l]);

/* ---------- jardim ---------- */
const BORDA = 5.6, fecho = [...jardim, jardim[0]], fonte = [20.9, -29.4], coreto = [39.8, -76.5], discos = [[fonte, 10.2], [coreto, 9.6]];
const veredas = vias.filter((v) => /footway|path|pedestrian/.test(v.t.highway ?? '') && v.l.filter((p) => dentro(p, jardim)).length > v.l.length * 0.6 && v.l.some((p) => perto(p, fecho) > BORDA + 1.5) && !discos.some(([c]) => v.l.every((p) => dist(p, c) < 10)));
area('jardim', [jardim]);
const miolo = pc.difference([jardim], engrossar(fecho, BORDA)), livre = pc.union(...discos.map(([c, r]) => [[...[roda(c, r, 28)]]]), ...veredas.map((v) => engrossar(v.l, 1.7)), [[...[roda([19.7, 2.9], 5.4, 18)]]], engrossar([[17, -65], [17, -55]], 6));
for (const p of miolo) area('saibro', p);
const relvados = pc.difference(miolo, livre).filter((p) => Math.abs(p[0].reduce((t, a, i, r) => { const b = r[(i + 1) % r.length]; return t + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2 > 14);
for (const p of relvados) area('relvado', p);
// As sebes seguem a beira dos relvados
for (const [r] of relvados) { const l = [r[0]]; for (const p of r.slice(1)) if (dist(p, l.at(-1)) > 1.4) l.push(p); l.push(l[0]); for (let i = 1; i < l.length; i++) objetos.sebes.push([l[i - 1], l[i]]); }
const plantar = (folga, passo, raio, onde) => { const c = comp(fecho); for (let s = 2; s < c - passo * 0.6; s += passo) { const { p, d } = em(fecho, s), n = [-d[1], d[0]], q = [1, -1].map((k) => [p[0] + n[0] * k * folga, p[1] + n[1] * k * folga]).find((k) => dentro(k, jardim)); if (q && onde(q)) arvores.push([q, raio + sorte(...q) * 0.8, 0]); } };
const bocas = vias.filter((v) => /footway/.test(v.t.highway ?? '') && !v.l.every((p) => perto(p, fecho) < BORDA)), naRelva = (q) => relvados.some(([r]) => dentro(q, r));
plantar(4.1, 9.2, 3.1, (q) => bocas.every((v) => perto(q, v.l) > 2.6)); plantar(10.4, 13, 2.7, naRelva);
arvores.push([[4.5, 17], 3, 1]);
for (const [c, r] of discos) for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * 2 * Math.PI, p = [c[0] + Math.cos(a) * (r - 0.9), c[1] + Math.sin(a) * (r - 0.9)]; if (veredas.every((v) => perto(p, v.l) > 2)) objetos.bancos.push([p, Math.PI / 2 - a + Math.PI]); }

/* ---------- candeeiros e paragens ---------- */
{ const c = comp(fecho); for (let s = 6; s < c; s += 18.4) { const { p, d } = em(fecho, s), n = [-d[1], d[0]], q = [1, -1].map((k) => [p[0] + n[0] * k * 1.2, p[1] + n[1] * k * 1.2]).find((k) => dentro(k, jardim)); if (q) objetos.candeeiros.push(q); } for (const [o, r] of discos) for (let i = 0; i < 4; i++) objetos.candeeiros.push([o[0] + Math.cos(i * 1.571 + 0.4) * r, o[1] + Math.sin(i * 1.571 + 0.4) * r]); }
const plantados = grelha(12);
for (const r of ruas) {
  const c = comp(r.l); let s1 = 1;
  for (let s = Math.min(14, c / 2); s < c - 6; s += 27) {
    const { p, d } = em(r.l, s); s1 = -s1; const o = (r.w / 2 + 0.7 + (s1 > 0 ? (r.dir ? LUGAR : 0) : r.esq ? LUGAR : 0)) * s1, q = [p[0] - d[1] * o, p[1] + d[0] * o];
    if (noQuadro(q) && perto(q, fecho) > 4 && !dentro(q, jardim) && [...vizinhas(q)].every((x) => perto(q, x.l) > x.w / 2 + 0.3) && [...plantados.em(...q)].every((x) => dist(x, q) > 9) && !naCasa(q)) { postes.push([q]); plantados.por(...q, q); }
  }
}
for (const n of paragens.filter((n) => n.t.shelter === 'yes' || (n.t.shelter !== 'no' && Math.hypot(...n.p) < 130))) { let m = null; for (const r of vizinhas(n.p)) for (let s = 0; s < comp(r.l); s += 2) { const o = em(r.l, s), d = dist(o.p, n.p); if (!m || d < m.d) m = { d, o }; } if (!m) continue; const u = [m.o.p[0] - n.p[0], m.o.p[1] - n.p[1]]; abrigos.push([n.p, Math.atan2(u[0], u[1])]); }

/* ---------- adro da igreja: calçada branca com a cruz a preto ---------- */
const adro = vias.find((v) => v.t.highway === 'pedestrian' && v.l.length > 4 && dist(v.l[0], v.l.at(-1)) < 1 && v.l.every((p) => p[0] < -15 && p[0] > -62 && p[1] < 0));
if (adro) {
  area('branca', [adro.l]); linha('preta', adro.l, 0.5);
  const base = [-74.8, -47.3], u = [0.88, 0.475], q = (s, i) => [base[0] + u[0] * s - u[1] * i, base[1] + u[1] * s + u[0] * i], C = [];
  for (const [a, b] of [[[22, -2.2], [36, -2.2]], [[36, -2.2], [36, -8]], [[36, -8], [40.5, -8]], [[40.5, -8], [40.5, -2.2]], [[40.5, -2.2], [47, -2.2]]]) for (const s of [1, -1]) C.push([q(a[0], a[1] * s), q(b[0], b[1] * s)]);
  C.push([q(22, -2.2), q(22, 2.2)], [q(47, -2.2), q(47, 2.2)]);
  for (const c of C) linha('preta', c, 0.55);
  for (let i = 0; i < 16; i++) { const a = ((i + 0.5) / 16) * 2 * Math.PI; if (Math.abs(Math.sin(a)) < 0.3 || Math.abs(Math.cos(a)) < 0.3) continue; const l = [q(38.2 + Math.cos(a) * 5, Math.sin(a) * 5), q(38.2 + Math.cos(a) * 11, Math.sin(a) * 9.5)]; if (l.every((p) => dentro(p, adro.l))) linha('preta', l, 0.5); }
  for (const s of [26, 31]) { const c = q(s, 0), e = []; for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * Math.PI, r = i % 2 ? 0.75 : 1.6; e.push([c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r]); } area('tinta', [e]); }
}

/* ---------- Parque do Covelo: caminhos, parque infantil e esplanada (scripts/covelo.mjs) ---------- */
{ const { linhas, areas } = JSON.parse(fs.readFileSync(new URL('./covelo.json', import.meta.url))), m = (l) => l.map(([lon, lat]) => xy({ lon, lat })); for (const [t, w, l] of linhas) linha(t, m(l), w); for (const [t, l] of areas) area(t, [m(l)]); }

/* ---------- guardar ---------- */
const cota = async (p) => +(await altitude(...ll(p))).toFixed(2), ponto = async (p) => { const [a, b] = ll(p); return [a, b, await cota(p)]; };
const saida = { objetos: {
  fonte: await ponto(fonte), coreto: await ponto(coreto), respiro: await ponto([19.7, 2.9]), biblioteca: await ponto([17.3, -59.7]), quiosque: await ponto([8.4, 33.4]), elevador: await ponto([33.4, -22.3]),
  metro: await Promise.all([[45.6, -48.3], [-8.5, -0.9]].map(ponto)),
  candeeiros: await Promise.all(objetos.candeeiros.map(ponto)), bancos: await Promise.all(objetos.bancos.map(async ([p, r]) => [...await ponto(p), +r.toFixed(3)])),
  sebes: await Promise.all(objetos.sebes.map(async ([a, b]) => [...await ponto(a), ...await ponto(b)])),
} };
fs.writeFileSync(new URL('../dados/pormenor.json', import.meta.url), JSON.stringify(saida));
// O chão vai cortado em quadrados, para o telemóvel só ler o que tem à frente
const cortes = new GeoJSONVT({ type: 'FeatureCollection', features: feitio }, { maxZoom: 16, indexMaxZoom: 0, tolerance: 1, extent: 8192, buffer: 128 }), pecas = [], indice = {}, [oeste, norte] = ll([QUADRO[0], QUADRO[1]]), [este, sul] = ll([QUADRO[2], QUADRO[3]]);
let posto = 0;
for (const z of [15, 16]) {
  const n = 2 ** z, X = (g) => Math.floor(((g + 180) / 360) * n), Y = (l) => Math.floor(((1 - Math.asinh(Math.tan((l * Math.PI) / 180)) / Math.PI) / 2) * n);
  for (let x = X(oeste); x <= X(este); x++) for (let y = Y(norte); y <= Y(sul); y++) {
    const t = cortes.getTile(z, x, y); if (!t?.features.length) continue;
    const b = zlib.gzipSync(fromGeojsonVt({ r: t }, { version: 2, extent: 8192 }), { level: 9 }); indice[`${z}/${x}/${y}`] = [posto, b.length]; pecas.push(b); posto += b.length;
  }
}
const tudo = Buffer.concat(pecas);
fs.writeFileSync(new URL('../dados/ruas.bin', import.meta.url), tudo);
fs.writeFileSync(new URL('../dados/ruas.json', import.meta.url), JSON.stringify({ versao: createHash('sha1').update(tudo).digest('hex').slice(0, 8), caixa: [oeste, sul, este, norte], quadrados: indice }));
{ const f = new URL('../public/js/estilo.js', import.meta.url), { versao, caixa } = JSON.parse(fs.readFileSync(new URL('../dados/ruas.json', import.meta.url))); fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/export const PORMENOR = .*/, `export const PORMENOR = ${JSON.stringify({ v: versao, caixa })};`)); }
// Carros, candeeiros, semáforos e abrigos vão com os edifícios do mesmo quadrado: posição nas unidades deles e rumos em milésimos
const N14 = 2 ** 14, porQuadrado = new Map();
for (const [nome, l] of Object.entries({ carros, postes, semaforos, abrigos })) for (const [p, ...o] of l) {
  const [lng, lat] = ll(p), x = ((lng + 180) / 360) * N14, y = ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * N14, k = `${Math.floor(x)}_${Math.floor(y)}`;
  if (!porQuadrado.has(k)) porQuadrado.set(k, { carros: [], postes: [], semaforos: [], abrigos: [] });
  porQuadrado.get(k)[nome].push(Math.round((x % 1) * 16384), Math.round((y % 1) * 16384), ...o.map((v) => Math.round(v * 1000)));
}
for (const f of fs.readdirSync(new URL('../dados/edificios/', import.meta.url))) { const u = new URL(`../dados/edificios/${f}`, import.meta.url), q = JSON.parse(zlib.gunzipSync(fs.readFileSync(u))), r = porQuadrado.get(f.split('.')[0]); delete q.r; if (r) q.r = r; fs.writeFileSync(u, zlib.gzipSync(JSON.stringify(q), { level: 9 })); }
// O que o desenho das casas precisa de saber: onde não pôr árvores, carros e candeeiros ao acaso. As árvores vão em decímetros a partir do centro
const dm = (l) => l.flatMap(([p, ...o]) => [Math.round(p[0] * 10), Math.round(p[1] * 10), ...o.map((v) => Math.round(v * 1000))]);
fs.writeFileSync(new URL('./pormenor.json', import.meta.url), JSON.stringify({ centro: O, raio: RAIO - 25, quadro: QUADRO, arvores: dm(arvores) }));
console.log({ ruas: ruas.length, pedra: ruas.filter((r) => r.pedra).length, zebras: juntas.get('zebra|3.4').geometry.coordinates.length, setas: feitio.filter((f) => f.properties.t === 'sinal').length, carros: carros.length, postes: postes.length, semaforos: semaforos.length, abrigos: abrigos.length, quadrados: pecas.length, KB: Math.round(posto / 1024), maior: Math.max(...pecas.map((p) => p.length)) });
