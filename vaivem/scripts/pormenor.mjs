// Zonas desenhadas ao pormenor: ruas com a largura e as faixas verdadeiras, passadeiras, jardins, sebes e árvores.
// Começa pelo Marquês. Lê um extrato do OpenStreetMap: node scripts/pormenor.mjs caminho/para/osm.json
import fs from 'node:fs';
import pc from 'polygon-clipping';
import { altitude } from '../src/services/relevo.service.js';

const { elements } = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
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

const feitio = [], linha = (t, l, w) => l && feitio.push({ type: 'Feature', properties: { t, w }, geometry: { type: 'LineString', coordinates: l.map(ll) } }), area = (t, p) => feitio.push({ type: 'Feature', properties: { t }, geometry: { type: 'Polygon', coordinates: p.map((r) => { const s = r.map(ll); return s[0].join() === s.at(-1).join() ? s : [...s, s[0]]; }) } });
const objetos = { candeeiros: [], semaforos: [], abrigos: [], sebes: [], bancos: [] }, arvores = [], carros = [], postes = [];

/* ---------- ruas ---------- */
const RUA = /^(secondary|tertiary|residential|living_street)$/, ruas = vias.filter((v) => RUA.test(v.t.highway) && v.l.some((p) => Math.hypot(...p) < RAIO));
const pontas = new Map(); for (const r of ruas) for (const n of [r.nos[0], r.nos.at(-1)]) pontas.set(n, (pontas.get(n) ?? 0) + 1);
for (const r of ruas) {
  r.n = +(r.t.lanes ?? (r.t.oneway === 'yes' ? 1 : 2)); r.w = +(r.t.width ?? Math.max(4, r.n * FAIXA + 0.5));
  const e = (l) => r.t[`parking:${l}`] === 'lane' || (r.t['parking:both'] === 'lane'); r.dir = e('right'); r.esq = e('left') && r.t.oneway !== 'yes'; if (e('left') && !e('right')) r.esq = true;
}
const jardim = via(13716207).l.slice(0, -1);
area('passeio', [[[-14, -47], [14, -111], [83, -99], [57, -30], [24, 68], [-52, 38], [-29, -3]]]);
for (const r of ruas) linha('passeio', r.l, r.w + (r.dir || r.esq ? 9.5 : 6));
const servico = vias.filter((v) => v.t.highway === 'service' && v.l.every((p) => p[0] < 0 && p[0] > -140 && p[1] < 10 && p[1] > -90)); for (const r of servico) linha('cubo', r.l, 5);
// Onde uma rua ganha uma faixa, alarga aos poucos
for (const r of ruas) {
  const fim = (k) => { const n = r.nos.at(k), o = pontas.get(n) === 2 && ruas.find((q) => q !== r && (q.nos[0] === n || q.nos.at(-1) === n)); return o && o.w < r.w - 0.5 && comp(r.l) > 22 ? o.w : 0; };
  const a = fim(0), b = fim(-1); r.miolo = a || b ? aparar(r.l, a ? 9 : 0, b ? 9 : 0) : r.l; r.bicos = [];
  for (const [w, l] of [[a, r.l], [b, [...r.l].reverse()]]) if (w) { const p = em(l, 0), q = em(l, 9), c = (o, h) => [o.p[0] - o.d[1] * h, o.p[1] + o.d[0] * h]; r.bicos.push([p, q, w]); r.canto ??= []; r.canto.push((f) => [c(p, w / 2 + f), c(q, r.w / 2 + f), c(q, -r.w / 2 - f), c(p, -w / 2 - f)]); }
}
for (const r of ruas) { linha('lancil', r.miolo, r.w + 0.5); for (const c of r.canto ?? []) area('beira', [c(0.25)]); }
for (const r of ruas) for (const [s, ha] of [[1, r.dir], [-1, r.esq]]) if (ha) { const p = ladear(aparar(r.l, 7, 7) ?? r.l, s * (r.w / 2 + LUGAR / 2)); linha('lugares', p, LUGAR); for (let q = 3; q < comp(p) - 3; q += 5.7) { const o = em(p, q); if (sorte(q, r.id % 97) < 0.82) carros.push([...ll(o.p), +Math.atan2(-o.d[1], o.d[0]).toFixed(3), +sorte(r.id % 89, q).toFixed(2)]); } }
for (const r of ruas) { linha('estrada', r.miolo, r.w); for (const c of r.canto ?? []) area('alcatrao', [c(0)]); }
for (const r of ruas) {
  const corte = (n) => (pontas.get(n) > 2 ? 8 : r.canto ? 9 : 0), l = aparar(r.l, corte(r.nos[0]), corte(r.nos.at(-1)));
  for (let i = 1; l && i < r.n; i++) linha(r.t.oneway === 'yes' ? 'faixa' : 'eixo', ladear(l, (i / r.n - 0.5) * r.w), 0.14);
  // Setas no fim das ruas que as têm marcadas
  const voltas = r.t['turn:lanes']?.split('|'), c = comp(r.l);
  if (voltas && c > 26) voltas.forEach((v, i) => {
    // Ficam antes da passadeira, se a houver no fim da rua
    const zebra = nos.filter((n) => n.t.highway === 'crossing' && r.nos.includes(n.id)).map((n) => comp(r.l.slice(0, r.nos.indexOf(n.id) + 1))).filter((s) => s > c - 26), { p, d } = em(r.l, Math.max(5, Math.min(c - 12, ...zebra.map((s) => s - 7.5)))), o = ((i + 0.5) / r.n - 0.5) * r.w, q = (x, z) => [p[0] + d[0] * x - d[1] * (z + o), p[1] + d[1] * x + d[0] * (z + o)];
    area('sinal', [[q(-2.4, -0.09), q(-2.4, 0.09), q(/through/.test(v) ? 1 : 0.5, 0.09), q(/through/.test(v) ? 1 : 0.5, -0.09)]]);
    if (/through/.test(v)) area('sinal', [[q(1, -0.42), q(2.4, 0), q(1, 0.42)]]);
    for (const [nome, s] of [['right', 1], ['left', -1]]) if (v.includes(nome)) { area('sinal', [[q(0.3, 0), q(0.5, 0), q(0.5, s * 0.8), q(0.3, s * 0.8)]]); area('sinal', [[q(0, s * 0.8), q(0.8, s * 0.8), q(0.4, s * 1.45)]]); }
  });
}
for (const n of nos.filter((n) => n.t.highway === 'crossing' && Math.hypot(...n.p) < RAIO)) {
  const r = ruas.find((r) => r.nos.includes(n.id)); if (!r) continue;
  const i = r.nos.indexOf(n.id), a = r.l[Math.max(0, i - 1)], b = r.l[Math.min(r.l.length - 1, i + 1)], d = dist(a, b), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], h = r.w / 2, em2 = (x, z) => [n.p[0] + u[0] * x - u[1] * z, n.p[1] + u[1] * x + u[0] * z];
  linha('remendo', [em2(0, -h - (r.esq ? LUGAR : 0)), em2(0, h + (r.dir ? LUGAR : 0))], 4.4); linha('zebra', [em2(0, -h + 0.25), em2(0, h - 0.2)], 3.4);
  if (n.t.crossing !== 'traffic_signals') continue;
  linha('paragem', [em2(-2.9, -h + 0.2), em2(-2.9, h - 0.2)], 0.4);
  for (const s of [-1, 1]) objetos.semaforos.push([em2(-2.2, s * (h + 0.6)), Math.atan2(-u[1], u[0]), s]);
}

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
const plantar = (folga, passo, raio, onde) => { const c = comp(fecho); for (let s = 2; s < c - passo * 0.6; s += passo) { const { p, d } = em(fecho, s), n = [-d[1], d[0]], q = [1, -1].map((k) => [p[0] + n[0] * k * folga, p[1] + n[1] * k * folga]).find((k) => dentro(k, jardim)); if (q && onde(q)) arvores.push([...ll(q), +(raio + sorte(...q) * 0.8).toFixed(2), 0]); } };
const bocas = vias.filter((v) => /footway/.test(v.t.highway ?? '') && !v.l.every((p) => perto(p, fecho) < BORDA)), naRelva = (q) => relvados.some(([r]) => dentro(q, r));
plantar(4.1, 9.2, 3.1, (q) => bocas.every((v) => perto(q, v.l) > 2.6)); plantar(10.4, 13, 2.7, naRelva);
arvores.push([...ll([4.5, 17]), 3, 1]);
for (const [c, r] of discos) for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * 2 * Math.PI, p = [c[0] + Math.cos(a) * (r - 0.9), c[1] + Math.sin(a) * (r - 0.9)]; if (veredas.every((v) => perto(p, v.l) > 2)) objetos.bancos.push([p, Math.PI / 2 - a + Math.PI]); }

/* ---------- candeeiros e paragens ---------- */
{ const c = comp(fecho); for (let s = 6; s < c; s += 18.4) { const { p, d } = em(fecho, s), n = [-d[1], d[0]], q = [1, -1].map((k) => [p[0] + n[0] * k * 1.2, p[1] + n[1] * k * 1.2]).find((k) => dentro(k, jardim)); if (q) objetos.candeeiros.push(q); } for (const [o, r] of discos) for (let i = 0; i < 4; i++) objetos.candeeiros.push([o[0] + Math.cos(i * 1.571 + 0.4) * r, o[1] + Math.sin(i * 1.571 + 0.4) * r]); }
const casas = vias.filter((v) => v.t.building).map((v) => v.l);
for (const r of ruas) { const c = comp(r.l); let s1 = 1; for (let s = 14; s < c - 6; s += 27) { const { p, d } = em(r.l, s); s1 = -s1; const o = (r.w / 2 + 0.9 + (s1 > 0 ? (r.dir ? LUGAR : 0) : r.esq ? LUGAR : 0)) * s1, q = [p[0] - d[1] * o, p[1] + d[0] * o]; if (perto(q, fecho) > 4 && !dentro(q, jardim) && ruas.every((x) => perto(q, x.l) > x.w / 2 + 0.3) && !casas.some((x) => dentro(q, x))) postes.push(ll(q)); } }
for (const n of nos.filter((n) => n.t.highway === 'bus_stop' && n.t.shelter !== 'no' && Math.hypot(...n.p) < 130)) { let m = null; for (const r of ruas) for (let s = 0; s < comp(r.l); s += 2) { const o = em(r.l, s), d = dist(o.p, n.p); if (!m || d < m.d) m = { d, o }; } const u = [m.o.p[0] - n.p[0], m.o.p[1] - n.p[1]]; objetos.abrigos.push([n.p, Math.atan2(u[0], u[1])]); }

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

/* ---------- guardar ---------- */
const cota = async (p) => +(await altitude(...ll(p))).toFixed(2), ponto = async (p) => { const [a, b] = ll(p); return [a, b, await cota(p)]; };
const saida = { chao: { type: 'FeatureCollection', features: feitio }, objetos: {
  fonte: await ponto(fonte), coreto: await ponto(coreto), respiro: await ponto([19.7, 2.9]), biblioteca: await ponto([17.3, -59.7]), quiosque: await ponto([8.4, 33.4]), elevador: await ponto([33.4, -22.3]),
  metro: await Promise.all([[45.6, -48.3], [-8.5, -0.9]].map(ponto)),
  candeeiros: await Promise.all(objetos.candeeiros.map(ponto)), bancos: await Promise.all(objetos.bancos.map(async ([p, r]) => [...await ponto(p), +r.toFixed(3)])),
  semaforos: await Promise.all(objetos.semaforos.map(async ([p, r, s]) => [...await ponto(p), +r.toFixed(3), s])), abrigos: await Promise.all(objetos.abrigos.map(async ([p, r]) => [...await ponto(p), +r.toFixed(3)])),
  sebes: await Promise.all(objetos.sebes.map(async ([a, b]) => [...await ponto(a), ...await ponto(b)])),
} };
fs.writeFileSync(new URL('../dados/pormenor.json', import.meta.url), JSON.stringify(saida));
// O que o desenho das casas precisa de saber: onde não pôr árvores e candeeiros ao acaso
fs.writeFileSync(new URL('./pormenor.json', import.meta.url), JSON.stringify({ centro: O, raio: RAIO - 25, arvores, carros, postes }));
console.log({ feitio: feitio.length, ruas: ruas.length, zebras: feitio.filter((f) => f.properties.t === 'zebra').length, relvados: relvados.length, sebes: objetos.sebes.length, arvores: arvores.length, carros: carros.length, postes: postes.length, candeeiros: objetos.candeeiros.length, abrigos: objetos.abrigos.length, semaforos: objetos.semaforos.length, bancos: objetos.bancos.length, adro: !!adro, kb: Math.round(JSON.stringify(saida).length / 1024), cotas: [saida.objetos.fonte[2], saida.objetos.coreto[2], saida.objetos.quiosque[2]] });
