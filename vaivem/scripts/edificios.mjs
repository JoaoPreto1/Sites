// Vai buscar ao OpenStreetMap a planta, os andares, o telhado e a cor de cada edifício do Porto, de Matosinhos e de Gaia,
// e as árvores que estão no mapa. Guarda tudo em quadrados pequenos em dados/edificios.
// Uso: node scripts/edificios.mjs [pasta com edif.json e outros.json já descarregados]
import fs from 'node:fs';
import zlib from 'node:zlib';
import { GRANDES, moderno } from './grandes.mjs';
import { FACHADAS, RUAS } from './fachadas.mjs';


const N = 2 ** 14, X0 = 7795, X1 = 7802, Y0 = 6130, Y1 = 6136, G = 16384;
const tx = (lng) => ((lng + 180) / 360) * N, ty = (lat) => ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * N;
const lngDe = (x) => (x / N) * 360 - 180, latDe = (y) => (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / N))) * 180) / Math.PI;
// Metros por quadrado, à latitude do Porto
const LADO = (40075016.7 * Math.cos((41.155 * Math.PI) / 180)) / N, M = LADO / G;
const caixa = [latDe(Y1 + 1) - 0.0006, lngDe(X0) - 0.0008, latDe(Y0) + 0.0006, lngDe(X1 + 1) + 0.0008].map((v) => v.toFixed(5)).join();
const pasta = process.argv[2];
async function osm(nome, pedido) {
  if (pasta) return JSON.parse(fs.readFileSync(`${pasta}/${nome}.json`)).elements;
  for (let i = 0; i < 4; i++) {
    const r = await fetch('https://lz4.overpass-api.de/api/interpreter', { method: 'POST', headers: { 'User-Agent': 'mapa-3d/0.1' }, body: new URLSearchParams({ data: pedido }) });
    if (r.ok) return (await r.json()).elements;
    await new Promise((f) => setTimeout(f, 8000));
  }
  throw new Error('O OpenStreetMap não respondeu. Tenta mais tarde.');
}
const [brutos, outros, eixos] = await Promise.all([
  osm('edif', `[out:json][timeout:75][maxsize:900000000];(way[building](${caixa});way["building:part"](${caixa});relation[building](${caixa});relation["building:part"](${caixa}););out geom qt;`),
  osm('outros', `[out:json][timeout:60];(node[natural=tree](${caixa});way[natural=tree_row](${caixa}););out geom qt;`),
  osm('vias', `[out:json][timeout:60];way[highway][name~"^(${RUAS.map((r) => r.nome).join('|')})$"](${caixa});out geom qt;`),
]);

/* ---------- plantas ---------- */
const area = (r) => { let s = 0; for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; };
const ponto = (g) => [(tx(g.lon) - X0) * LADO, (ty(g.lat) - Y0) * LADO];
const dentro = (p, r) => { let d = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > p[1] !== r[j][1] > p[1] && p[0] < ((r[j][0] - r[i][0]) * (p[1] - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) d = !d; return d; };
// Fecha o anel, tira pontos repetidos e os que estão a meio de uma parede direita
function limpar(g) {
  let r = g.map(ponto);
  const igual = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.12;
  r = r.filter((p, i) => !igual(p, r[(i + 1) % r.length]) || r.length < 4);
  for (let mexeu = true; mexeu && r.length > 3;) {
    mexeu = false;
    for (let i = 0; i < r.length && r.length > 3; i++) {
      const a = r[(i + r.length - 1) % r.length], b = r[i], c = r[(i + 1) % r.length], l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1e-6;
      if (Math.abs((c[0] - a[0]) * (b[1] - a[1]) - (c[1] - a[1]) * (b[0] - a[0])) / l < 0.07) { r.splice(i, 1); mexeu = true; i--; }
    }
  }
  return r;
}
function juntar(membros) {
  const partes = membros.map((m) => m.geometry.filter(Boolean)).filter((g) => g.length > 1), aneis = [], k = (p) => `${p.lon},${p.lat}`;
  while (partes.length) {
    let a = partes.pop();
    for (let i = 0; i < partes.length && k(a[0]) !== k(a.at(-1)); i++) {
      const b = partes[i];
      const l = k(b[0]) === k(a.at(-1)) ? [...a, ...b.slice(1)] : k(b.at(-1)) === k(a.at(-1)) ? [...a, ...b.toReversed().slice(1)] : null;
      if (l) { a = l; partes.splice(i, 1); i = -1; }
    }
    if (k(a[0]) === k(a.at(-1)) && a.length > 3) aneis.push(a);
  }
  return aneis;
}
const num = (v) => { const n = parseFloat(String(v ?? '').replace(',', '.')); return Number.isFinite(n) ? n : null; };

// Desenhados à mão em scripts/monumentos/
const A_MAO = new Set([
  // Biblioteca, quiosque e elevador do Jardim do Marquês, em scripts/monumentos/marques.js
  'w620819015', 'w710522695', 'w546864455',
  // Casa da quinta em ruínas e café do Parque do Covelo, em scripts/monumentos/covelo.js
  'w310838323', 'w310307078', 'w818895032',
  'w98835889', 'w1431136435', 'w1431136436', 'w1431136437', 'w1431136438', 'w332760514', 'r21319956', 'w332760562',
  // Contorno do hotel ao lado da Ponte Luiz I, que repete os edifícios de dentro
  'w1354913354']);
// Alturas do mapa contadas a partir do rio, em edifícios que assentam lá em cima
// Quem desenha põe às vezes a camada -1 em prédios que estão à vista, só por terem uma ponte ou um passadiço por cima
const A_VISTA = /^(house|apartments|residential|church|chapel|temple|school|hospital|university|public|civic|commercial|warehouse|garages?|greenhouse)$/;
const ACERTOS = {
  w349661220: { height: '9' },
  // Casas do Marquês, com os andares e a cor que se veem nas fotografias
  w144660140: { height: '12', 'building:levels': '2', 'building:colour': '#d9aaa2' }, w144660133: { height: '12.5', 'building:levels': '3', 'building:colour': '#c4bfb3' },
  w474622117: { 'building:levels': '2', 'building:colour': '#dcc488' }, w474622118: { 'building:levels': '2', 'building:colour': '#e2d2a8' },
};
let casas = [];
for (const e of brutos) {
  const t = Object.assign(e.tags, ACERTOS[e.type[0] + e.id]);
  if (A_MAO.has(e.type[0] + e.id) || num(t.layer) < 0 && !t.height && t.location !== 'surface' && !A_VISTA.test(t.building ?? '') || t.location === 'underground' || /^(no|construction|demolished)$/.test(t.building ?? '') || t['building:part'] === 'no') continue;
  const fora = e.type === 'way' ? [e.geometry] : juntar(e.members.filter((m) => m.type === 'way' && m.role !== 'inner')), dentroR = e.type === 'way' ? [] : juntar(e.members.filter((m) => m.type === 'way' && m.role === 'inner')).map(limpar);
  for (const g of fora) {
    if (!g || g.length < 4) continue;
    const r = limpar(g), s = area(r);
    if (r.length < 3 || Math.abs(s) < 4) continue;
    if (s < 0) r.reverse();
    const furos = dentroR.filter((f) => f.length > 2 && dentro(f[0], r)).map((f) => (area(f) > 0 ? f.reverse() : f));
    const c = r.reduce((q, p) => [q[0] + p[0] / r.length, q[1] + p[1] / r.length], [0, 0]);
    casas.push({ id: e.type[0] + e.id, t, r, furos, s: Math.abs(s) + furos.reduce((q, f) => q + area(f), 0), c, parte: !!t['building:part'] && !t.building });
  }
}
const CEL = 60, celas = new Map(), chave = (x, z) => `${Math.floor(x / CEL)},${Math.floor(z / CEL)}`;
for (const b of casas) (celas.get(chave(...b.c)) ?? celas.set(chave(...b.c), []).get(chave(...b.c))).push(b);
const vizinhos = (c, raio) => { const l = [], n = Math.ceil(raio / CEL), i = Math.floor(c[0] / CEL), j = Math.floor(c[1] / CEL); for (let a = -n; a <= n; a++) for (let b = -n; b <= n; b++) l.push(...(celas.get(`${i + a},${j + b}`) ?? [])); return l; };

// Um contorno que só junta outros edifícios (um terreno inteiro marcado como edifício) não se levanta: valem os de dentro
let contornos = 0;
for (const b of casas) {
  if (b.parte || b.s < 60) continue;
  // Os que têm desenho próprio ficam inteiros; lá de dentro só interessam as claraboias e as torres
  if (GRANDES[b.id]) {
    b.grande = GRANDES[b.id];
    const raio = Math.max(...b.r.map((p) => Math.hypot(p[0] - b.c[0], p[1] - b.c[1])));
    for (const o of vizinhos(b.c, raio)) {
      if (o === b || GRANDES[o.id]?.alto && !o.parte || !dentro(o.c, b.r)) continue;
      const alto = b.grande.altos?.includes(o.id), vidro = alto || b.grande.vidro?.includes(o.id) || /glass/.test(`${o.t['roof:material']} ${o.t.material}`), torre = b.grande.obra !== 'bomsucesso' && (num(o.t.height) > b.grande.alto || num(o.t['building:levels']) * 3.1 > b.grande.alto + 4);
      if (vidro) { o.claraboia = b.grande.alto; o.chapa = alto; o.mae = null; o.fica = true; } else if (torre) { o.mae = null; o.fica = true; } else if (!o.fica) o.fora = true;
    }
    continue;
  }
  const raio = Math.max(...b.r.map((p) => Math.hypot(p[0] - b.c[0], p[1] - b.c[1]))), la = vizinhos(b.c, raio).filter((o) => o !== b && o.s < b.s * 0.985 && dentro(o.c, b.r) && !b.furos.some((f) => dentro(o.c, f)) && o.r.filter((p) => dentro(p, b.r)).length > o.r.length * 0.5);
  const partes = la.filter((o) => o.parte && !num(o.t.min_height) && !num(o.t['building:min_level'])), coberto = Math.max(partes.reduce((q, o) => q + o.s, 0), la.filter((o) => !o.parte).reduce((q, o) => q + o.s, 0));
  if (coberto > b.s * 0.42) { b.fora = true; contornos++; for (const o of la) if (o.parte) o.mae = b; }
  else for (const o of la) if (o.parte) o.mae ??= b;
}
casas = casas.filter((b) => !b.fora || b.fica || b.grande);
// Supermercados marcados só com um ponto: valem para o edifício onde estão
const lojas = JSON.parse(fs.readFileSync('dados/diaadia.json')).lista.filter((l) => l.t === 'Supermercado').map((l) => ({ n: l.n, p: ponto({ lon: l.c[0], lat: l.c[1] }) }));
for (const l of lojas) { const b = vizinhos(l.p, 120).filter((o) => dentro(l.p, o.r)).sort((x, y) => x.s - y.s)[0]; if (b) b.loja = l.n; }
// Caves do vinho do Porto: armazéns antigos com telha, não de chapa
const CAVES = [ponto({ lon: -8.6275, lat: 41.1392 }), ponto({ lon: -8.6065, lat: 41.1325 })];
const sorteDe = (id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 9973; return h / 9973; };

/* ---------- o que é cada um ---------- */
const [CASA, PREDIO, NAVE, IGREJA, PUBLICO, ANEXO, COBERTO, RUINA, NOBRE] = [0, 1, 2, 3, 4, 5, 6, 7, 8];
function tipo(b) {
  const t = { ...b.mae?.t, ...b.t }, e = t['building:part'] && !/^(yes|public)$/.test(t['building:part']) ? t['building:part'] : t.building ?? '';
  if (t.ruins === 'yes' || /ruins|collapsed/.test(e) || t.historic === 'ruins') return RUINA;
  if (/church|chapel|cathedral|monastery|convent|basilica|temple/.test(e) || (t.amenity === 'place_of_worship' && b.s > 90)) return IGREJA;
  if (/^(roof|canopy|carport)$/.test(e)) return COBERTO;
  if (/castle|tower|fort|palace/.test(e) || /castle|fort|monument|city_gate|tower/.test(t.historic ?? '')) return NOBRE;
  if (/industrial|warehouse|hangar|supermarket|manufacture|sports|stadium|train_station|greenhouse|grandstand/.test(e)) return NAVE;
  if (/shed|garage|hut|service|kiosk|toilets|cabin|barn|stable|transformer|container|guardhouse/.test(e) || t.power) return ANEXO;
  if (/apartments|dormitory/.test(e)) return PREDIO;
  if (/school|hospital|university|college|public|office|government|commercial|retail|hotel|civic|military|kindergarten|parking|library|museum/.test(e) || /school|hospital|university|college|townhall|courthouse|library|theatre/.test(t.amenity ?? '')) return PUBLICO;
  return b.s < 24 ? ANEXO : CASA;
}
const centro = ponto({ lon: -8.6108, lat: 41.1465 });
const comAndares = new Map();
for (const b of casas) {
  b.k = tipo(b);
  const l = num(b.t['building:levels']);
  if (l > 0 && l < 40 && b.s > 28 && !b.parte && b.k !== ANEXO) { b.andares = l; const k = chave(...b.c); (comAndares.get(k) ?? comAndares.set(k, []).get(k)).push(b); }
}
const mediana = (l) => l.toSorted((a, b) => a - b)[Math.floor(l.length / 2)];
function estimar(b) {
  if (b.k === ANEXO || b.k === COBERTO) return 1;
  const n = 4, i = Math.floor(b.c[0] / CEL), j = Math.floor(b.c[1] / CEL), l = [];
  for (let a = -n; a <= n; a++) for (let c = -n; c <= n; c++) for (const o of comAndares.get(`${i + a},${j + c}`) ?? []) { const d = Math.hypot(o.c[0] - b.c[0], o.c[1] - b.c[1]), q = o.s / b.s; if (d < 220 && q > 0.45 && q < 2.2 && (o.k === b.k || (o.k !== NAVE && b.k !== NAVE && o.k !== IGREJA))) l.push([d, o.andares]); }
  l.sort((a, c) => a[0] - c[0]);
  const d = Math.hypot(b.c[0] - centro[0], b.c[1] - centro[1]);
  const base = b.k === NAVE ? 2 : b.k === PREDIO ? 5 : b.k === PUBLICO ? 3 : b.k === IGREJA || b.k === NOBRE ? 3 : b.s < 40 ? 1 : d < 1100 ? 4 : d < 2000 ? 3 : 2;
  if (l.length < 3) return base;
  const m = mediana(l.slice(0, 9).map((q) => q[1]));
  // No centro, o "1" costuma ser de anexos nas traseiras
  return b.s > 45 && d < 1500 ? Math.max(3, m) : b.k === PREDIO ? Math.max(3, m) : Math.min(m, b.s < 40 ? 2 : 14);
}

/* ---------- telhados ---------- */
const NOMES = { white: '#f4f2ec', yellow: '#eec76a', red: '#b9493a', pink: '#e7b3a6', blue: '#5f8fbf', green: '#86a886', grey: '#b5b5b1', gray: '#b5b5b1', lightgrey: '#cfcfcb', lightgray: '#cfcfcb', darkgrey: '#77797b', darkgray: '#77797b', brown: '#8d6748', orange: '#d98a4e', black: '#3b3d40', beige: '#e8dcc0', cream: '#f3ead6', silver: '#c3c8cb', maroon: '#7c3a30', tan: '#d5bd94' };
const cor = (v) => { if (!v) return 0; const s = String(v).toLowerCase().trim(), h = NOMES[s.replace(/[ _-]/g, '')] ?? (/^#[0-9a-f]{6}$/.test(s) ? s : /^#[0-9a-f]{3}$/.test(s) ? `#${[...s.slice(1)].map((c) => c + c).join('')}` : null); return h ? parseInt(h.slice(1), 16) + 1 : 0; };
const MATERIAL = { concrete: '#b9b8b2', metal: '#a9b0b4', zinc: '#a7adb0', copper: '#8fb3a5', glass: '#93a9b5', slate: '#5f6873', stone: '#bdb19b', gravel: '#b8b2a6', tar_paper: '#6f7071', asbestos: '#a8a59d', eternit: '#a8a59d', grass: '#93b272', plastic: '#d7dad9' };
const FORMAS = { flat: 0, hipped: 1, 'half-hipped': 1, 'side_hipped': 1, many: 1, mansard: 1, gambrel: 2, gabled: 2, round_gabled: 2, skillion: 3, 'lean_to': 3, pyramidal: 4, dome: 5, onion: 5, cone: 6, round: 7 };
// A biblioteca foi feita para o browser e procura estas variáveis
globalThis.self = globalThis; globalThis.importScripts = () => {}; globalThis.location = { href: '' };
const { SkeletonBuilder } = (await import('straight-skeleton')).default;
await SkeletonBuilder.init();
let esqueletos = 0, falhas = 0;
function esqueleto(b) {
  if (b.r.length > 90) return null;
  try {
    const f = SkeletonBuilder.buildFromPolygon([b.r, ...b.furos].map((r) => [...r, r[0]]));
    if (!f || !f.polygons.length) { falhas++; return null; }
    esqueletos++;
    return f;
  } catch { falhas++; return null; }
}

// Casas com a fachada tirada de fotografias, e as das ruas de que se conhece o tom
const frentes = RUAS.map((r) => ({ ...r, l: eixos.filter((v) => v.tags?.name === r.nome && v.geometry?.every((g) => g.lat > r.entre[0] && g.lat < r.entre[1])).map((v) => v.geometry.map(ponto)) }));
const ateRua = (p, l) => { let m = Infinity; for (let i = 1; i < l.length; i++) { const [a, c] = [l[i - 1], l[i]], dx = c[0] - a[0], dz = c[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz || 1))); m = Math.min(m, Math.hypot(p[0] - a[0] - dx * t, p[1] - a[1] - dz * t)); } return m; };
let vistas = 0;
function fachadaDe(b) {
  const f = FACHADAS[String(b.id).replace(/^\D+/, '')]; if (f) return f;
  if (b.k !== CASA || b.parte || b.t['building:colour']) return null;
  const meios = b.r.map((p, i) => { const q = b.r[(i + 1) % b.r.length]; return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; });
  const r = frentes.find((o) => o.l.some((l) => Math.abs(l[0][0] - b.c[0]) < 1500 && meios.some((p) => ateRua(p, l) < 9))), h = Math.floor(sorteDe(b.id) * 9973);
  return r ? [r.tons[h % r.tons.length], r.desenhos[h % r.desenhos.length]] : null;
}

const quadrados = new Map();
for (let x = X0; x <= X1; x++) for (let y = Y0; y <= Y1; y++) quadrados.set(`${x}_${y}`, { e: [], a: [] });
const tipos = {}; let letreiros = 0;
const conta = { total: 0, medidos: 0 };
for (const b of casas) {
  const qx = Math.floor(b.c[0] / LADO), qy = Math.floor(b.c[1] / LADO), q = quadrados.get(`${X0 + qx}_${Y0 + qy}`);
  if (!q) continue;
  const t = b.t, herda = b.parte ? b.mae?.t ?? {} : {};
  const H = num(t.height), L = num(t['building:levels']) ?? (b.parte && H === null ? num(herda['building:levels']) : null), andares = L > 0 ? L : estimar(b);
  let base = num(t.min_height) ?? (num(t['building:min_level']) ?? 0) * 3.1;
  const g = GRANDES[b.id], caves = b.c[0] > CAVES[0][0] && b.c[0] < CAVES[1][0] && b.c[1] > CAVES[0][1] && b.c[1] < CAVES[1][1];
  const m = g ?? (b.claraboia ? (b.chapa ? { k: 13, cor: '#d8d5cc' } : { k: 10, cor: '#a9c6d0' }) : moderno({ ...herda, ...t }, { k: b.k, s: b.s, andares: L, sorte: sorteDe(b.id), dentro: b.loja, caves, centro: Math.hypot(b.c[0] - centro[0], b.c[1] - centro[1]) < 1900, telha: /tile/.test(t['roof:material'] ?? '') || /gabled|hipped/.test(t['roof:shape'] ?? '') }));
  if (m) b.k = m.k;
  const material = t['roof:material'] ?? herda['roof:material'], telha = /tile/.test(material ?? '');
  let forma = (m?.k > 8 || g) && !t['roof:shape'] ? 0 : FORMAS[t['roof:shape'] ?? (b.parte ? undefined : herda['roof:shape'])];
  if (forma === undefined) forma = b.parte ? 0 : material && !telha ? 0 : b.k === COBERTO || b.k === RUINA ? 0 : telha ? 1 : b.k === ANEXO ? (b.s < 14 ? 0 : 3) : b.k === PREDIO || b.k === PUBLICO ? (andares >= 5 || b.s > 1500 ? 0 : 1) : b.k === NAVE ? (b.s > 1800 ? 0 : 2) : andares >= 7 || b.s > 2400 ? 0 : 1;
  const largo = Math.sqrt(b.s), rh = num(t['roof:height']);
  let alto = H ?? andares * 3.1 + (b.k === IGREJA && !L ? 1.5 : b.k === NAVE && !L ? 1.5 : 0.5);
  if (m?.k === 9 && !L && !g && t.shop !== 'mall') alto = 7.5; else if (m?.k === 13 && !L) alto = 8.5;
  if (g?.alto) alto = g.alto;
  if (b.claraboia) { base = b.claraboia - 1; alto = base + (b.chapa ? 4 : 2.2); }
  if (H === null && base) alto = Math.max(alto, base + 2);
  // A altura marcada no mapa inclui o telhado
  if (m?.k > 8 && (forma === 1 || forma === 2)) forma = 0;
  if (H !== null && forma && (forma > 3 || rh)) alto = Math.max(base + 0.1, H - (rh ?? Math.min(largo * 0.3, H * 0.4)));
  else if (H !== null && forma) alto = Math.max(base + 1, H - Math.min(largo * 0.18, 3));
  const linhas = [b.r, ...b.furos].map((r) => r.flatMap((p) => [Math.round((p[0] - qx * LADO) / M), Math.round((p[1] - qy * LADO) / M)]));
  const reg = [b.k, Math.round(base * 10), Math.round(alto * 10), forma + (t['roof:orientation'] === 'across' ? 16 : 0), rh ? Math.round(rh * 10) : 0, cor(t['building:colour'] ?? herda['building:colour']), cor(t['roof:colour'] ?? herda['roof:colour']) || cor(MATERIAL[material]), Math.max(1, Math.round((alto - base) / 3.1)), (H !== null ? 1 : 0) + (b.parte ? 2 : 0) + (herda.heritage || t.heritage || t.historic ? 4 : 0), linhas];
  // Telhados de várias águas em plantas que não são um retângulo: a cumeeira calcula-se aqui
  if ((forma === 1 || forma === 2) && (b.r.length > 4 || b.furos.length) && b.s < 9000) {
    const f = esqueleto(b);
    if (f) reg.push(f.vertices.flatMap((v) => [Math.round((v[0] - qx * LADO) / M), Math.round((v[1] - qy * LADO) / M), Math.round(v[2] * 10)]), f.polygons);
  }
  const vista = fachadaDe(b);
  if (vista) { while (reg.length < 12) reg.push(0); reg[5] = cor(vista[0]); reg.push({ f: vista[1] }); vistas++; }
  // O que é só destes edifícios: cor da marca, letreiro, desenho próprio e o que tem em cima
  else if (m) { while (reg.length < 12) reg.push(0); if (m.cor && !reg[5]) reg[5] = cor(m.cor); if (m.teto) reg[6] = cor(m.teto); const x = {}; if (m.marca) x.m = m.marca; if (m.letreiro) x.l = m.letreiro; if (g?.obra) x.o = g.obra; if (g?.relva) x.r = 1; if ((b.claraboia && !b.chapa) || m.estufa) x.v = 1; if (g?.lugares) x.p = 1; if (Object.keys(x).length) reg.push(x); tipos[m.k] = (tipos[m.k] ?? 0) + 1; if (x.l) letreiros++; }
  q.e.push(reg);
  conta.total++; if (L !== null || H !== null) conta.medidos++;
}
let nArvores = 0;
const arvore = (g) => { const p = ponto(g), qx = Math.floor(p[0] / LADO), qy = Math.floor(p[1] / LADO), q = quadrados.get(`${X0 + qx}_${Y0 + qy}`); if (q) { q.a.push(Math.round((p[0] - qx * LADO) / M), Math.round((p[1] - qy * LADO) / M)); nArvores++; } };
for (const e of outros) {
  if (e.type === 'node' && e.tags?.natural === 'tree') arvore(e);
  else if (e.tags?.natural === 'tree_row') for (let i = 1; i < e.geometry.length; i++) { const a = e.geometry[i - 1], b = e.geometry[i], [p, q] = [ponto(a), ponto(b)], n = Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 7.5)); for (let k = i === 1 ? 0 : 1; k <= n; k++) arvore({ lon: a.lon + ((b.lon - a.lon) * k) / n, lat: a.lat + ((b.lat - a.lat) * k) / n }); }
}
fs.mkdirSync('dados/edificios', { recursive: true });
let bytes = 0;
for (const [k, q] of quadrados) { const z = zlib.gzipSync(JSON.stringify(q), { level: 9 }); bytes += z.length; fs.writeFileSync(`dados/edificios/${k}.json.gz`, z); }
console.log(vistas, 'fachadas de fotografias');
console.log('modernos', JSON.stringify(tipos), letreiros, 'letreiros');
console.log(`${conta.total} edifícios (${conta.medidos} com altura ou andares no mapa), ${contornos} contornos postos de lado, ${esqueletos} telhados calculados, ${falhas} sem solução, ${nArvores} árvores, ${(bytes / 1048576).toFixed(1)} MB`);
