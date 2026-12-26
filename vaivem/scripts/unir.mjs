// Recolhe os horários da UNIR que passam na zona do mapa e escreve dados/unir.json.
// node scripts/unir.mjs pasta   guarda na pasta cada resposta, para poder parar e continuar
// A fonte é o servidor público da Área Metropolitana do Porto, o mesmo que alimenta o Q.Horas. Pede devagar.
import fs from 'node:fs';
import path from 'node:path';
import { rede, simples, naRua } from './estradas.mjs';

const pasta = process.argv[2];
if (!pasta) { console.error('Diz em que pasta guardo as respostas.'); process.exit(1); }
fs.mkdirSync(pasta, { recursive: true });
const FONTE = 'https://paragens.amp.pt', dorme = (ms) => new Promise((r) => setTimeout(r, ms));
async function pedir(q) {
  const f = path.join(pasta, `${q.replace(/[^\w-]+/g, '_')}.json`);
  if (fs.existsSync(f)) return JSON.parse(fs.readFileSync(f, 'utf8'));
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(`${FONTE}/${q}`, { headers: { 'User-Agent': 'mapa-3d/0.1' }, signal: AbortSignal.timeout(40_000) });
      if (r.status === 429 || r.status === 503) { console.error('O servidor está ocupado. Tenta mais tarde.'); process.exit(1); }
      let j = JSON.parse(await r.text());
      if (typeof j === 'string') j = JSON.parse(j);
      fs.writeFileSync(f, JSON.stringify(j));
      await dorme(60);
      return j;
    } catch { await dorme(1500 * (i + 1)); }
  }
  falhas++;
  return null;
}
let falhas = 0;
async function todos(l, f) { let i = 0; await Promise.all(Array.from({ length: 4 }, async () => { while (i < l.length) await f(l[i++]); })); }

/* ---------- em que paragens perguntar: poucas, mas que apanhem todas as linhas três vezes ---------- */
// Um dia de cada tipo. Nas férias da escola há menos viagens; o Natal e o Ano Novo têm horário próprio
const DIAS = [['ferias', '2026-12-29'], ['util', '2027-01-12'], ['sabado', '2027-01-09'], ['domingo', '2027-01-10'], ['festa', '2027-01-01'], ['vespera', '2026-12-31']];
const camada = await pedir('geoserver/paragens/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=paragens:paragens_geoserver&outputFormat=application/json&srsName=EPSG:4326&bbox=-8.75,41.07,-8.50,41.27,EPSG:4326');
const aqui = camada.features.map((x) => ({ id: x.properties.codparagem, c: x.geometry.coordinates, l: x.properties.linhas.split('|').map((s) => s.trim()).filter((s) => /^\d{4}_ \d$/.test(s)) })).filter((p) => p.l.length && p.c[0] > -8.72 && p.c[0] < -8.52 && p.c[1] > 41.09 && p.c[1] < 41.25);
const falta = new Map(), resto = new Set(aqui), perguntar = [];
for (const p of aqui) for (const l of p.l) falta.set(l, Math.min(3, (falta.get(l) ?? 0) + 1));
while ([...falta.values()].some((v) => v > 0)) {
  let melhor = null, m = 0;
  for (const perto of [true, false]) {
    if (melhor) break;
    for (const p of resto) { const v = p.l.filter((l) => falta.get(l) > 0).length; if (v > m && !(perto && v < 4 && perguntar.some((u) => Math.hypot(u.c[0] - p.c[0], u.c[1] - p.c[1]) < 0.002))) { m = v; melhor = p; } }
  }
  perguntar.push(melhor); resto.delete(melhor);
  for (const l of melhor.l) falta.set(l, falta.get(l) - 1);
}
const viagens = new Map();
await todos(perguntar.flatMap((p) => DIAS.map(([, d], n) => [p.id, d, n])), async ([id, d, n]) => { for (const x of (await pedir(`acarto2/get_horarios_prg?id=${id}&dia=${d}`))?.horarios ?? []) (viagens.get(x.trip_id) ?? viagens.set(x.trip_id, new Set()).get(x.trip_id)).add(n); });

/* ---------- de cada percurso, uma viagem por altura do dia ---------- */
// O número da viagem diz tudo: tipo de dia, linha, variante, sentido e hora de saída
const grupos = new Map();
for (const [id, dias] of viagens) { const [, chave, h, m] = id.match(/^.*?:(\d+:.*?:\d+):(\d\d)(\d\d)$/); (grupos.get(chave) ?? grupos.set(chave, []).get(chave)).push({ id, h: +h * 3600 + +m * 60, dias }); }
const amostras = new Map();
for (const [chave, l] of grupos) {
  const quais = new Set();
  for (const h of [7, 8.5, 12, 17.5, 21.5]) { const x = l.reduce((m, y) => (Math.abs(y.h - h * 3600) < Math.abs(m.h - h * 3600) ? y : m)); if (!quais.size || Math.abs(x.h - h * 3600) < 9000) quais.add(x); }
  amostras.set(chave, [...quais]);
}
await todos([...amostras.values()].flat(), async (v) => { v.r = await pedir(`acarto2/get_horarios_serv?id=${encodeURIComponent(v.id)}`); });

/* ---------- só a parte que se vê no mapa ---------- */
const KX = Math.cos((41.155 * Math.PI) / 180) * 111320, KY = 111195, dentro = ([x, y]) => x > -8.79 && x < -8.47 && y > 41.085 && y < 41.33;
const ruas = await rede([-8.80, 41.08, -8.46, 41.34]);
console.log('viagens', viagens.size, 'percursos', grupos.size, 'ruas', ruas.arcos, 'falhas', falhas);
const PEQUENAS = /(?<![\p{L}\d.])(De|Da|Do|Das|Dos|E|À|Ao)(?![\p{L}\d.])/gu, limpar = (s) => s.replace(/\s*\(via .*$/i, '').replace(/\s+/g, ' ').trim().replace(PEQUENAS, (p, _, i) => (i ? p.toLowerCase() : p));
const linhas = new Map(), paragens = [], pos = new Map(), tracos = [], unicos = [], feitos = new Map(), padroes = new Map(), medidas = [];
function percurso(r) {
  const h = r.horario.map((p) => ({ ...p, lon: +p.lon, lat: +p.lat })).sort((a, b) => a.ordem - b.ordem), g = r.geometry.coordinates.map((c) => [+c[0], +c[1]]);
  const a = h.findIndex((p) => dentro([p.lon, p.lat])), b = h.findLastIndex((p) => dentro([p.lon, p.lat]));
  if (a < 0 || b - a < 2) return null;
  // Horas só com minutos: as paragens do mesmo minuto repartem-no pela distância
  const seg = h.map((p) => { const [x, y] = p.tempo.split(':').map(Number); return x * 3600 + y * 60; });
  for (let i = 1; i < seg.length; i++) if (seg[i] < seg[i - 1] - 43200) seg[i] += 86400;
  const m = (p, q) => Math.hypot((p[0] - q[0]) * KX, (p[1] - q[1]) * KY);
  const chave = `${g.length};${g[0]};${g.at(-1)};${h.map((p) => p.cod_paragem).join()}`;
  let f = feitos.get(chave);
  if (f === undefined) {
    const s = [0]; for (let i = 1; i < g.length; i++) s.push(s[i - 1] + m(g[i], g[i - 1]));
    // Cada paragem no traçado, sempre para a frente: escolhe o conjunto que fica mais perto
    const perto = h.map((p) => { const l = []; for (let i = 1; i < g.length; i++) { const dx = (g[i][0] - g[i - 1][0]) * KX, dy = (g[i][1] - g[i - 1][1]) * KY, x = (p.lon - g[i - 1][0]) * KX, y = (p.lat - g[i - 1][1]) * KY, t = Math.max(0, Math.min(1, (x * dx + y * dy) / (dx * dx + dy * dy || 1))), d = Math.hypot(x - t * dx, y - t * dy); if (d < 120) l.push([s[i - 1] + t * Math.hypot(dx, dy), d]); } return l; });
    const dist = melhorFila(perto);
    if (!dist) { feitos.set(chave, null); return null; }
    const de = Math.max(0, dist[a] - 5), ate = dist[b] + 5, l = [];
    for (let i = 0; i < g.length; i++) {
      if (i && s[i - 1] < de && s[i] > de) { const k = (de - s[i - 1]) / (s[i] - s[i - 1]); l.push([g[i - 1][0] + (g[i][0] - g[i - 1][0]) * k, g[i - 1][1] + (g[i][1] - g[i - 1][1]) * k, de]); }
      if (s[i] >= de && s[i] <= ate) l.push([g[i][0], g[i][1], s[i]]);
      if (i && s[i - 1] < ate && s[i] > ate) { const k = (ate - s[i - 1]) / (s[i] - s[i - 1]); l.push([g[i - 1][0] + (g[i][0] - g[i - 1][0]) * k, g[i - 1][1] + (g[i][1] - g[i - 1][1]) * k, ate]); }
    }
    if (ate - de < 400) { console.log('percurso curto demais no mapa', r.servico, a, b, Math.round(ate - de)); feitos.set(chave, null); return null; }
    const novo = ruas.encostar(l), feito = simples(novo.pontos.map((q) => [0, ...q]));
    let x = 0, y = 0, d = 0, antes = 0;
    const traco = feito.flatMap(([, lng, lat, q]) => { const n = [Math.round(lng * 1e6), Math.round(lat * 1e6), Math.round(q * 10)], v = [n[0] - x, n[1] - y, n[2] - d]; [x, y, d] = n; return v; });
    medidas.push(novo.livres);
    f = { a, b, traco: tracos.push(traco) - 1, dist: h.slice(a, b + 1).map((p, k) => Math.round((antes = naRua(novo, dist[a + k], [p.lon, p.lat], antes)))) };
    unicos.push(feito.map((q) => q[4]).join(''));
    feitos.set(chave, f);
  }
  if (!f) return null;
  const t = seg.slice(f.a, f.b + 1), certas = t.map((v, i) => { let i0 = i, i1 = i; while (i0 && t[i0 - 1] === v) i0--; while (i1 < t.length && t[i1] === v) i1++; const fim = i1 < t.length ? Math.min(t[i1], v + 60) : v + 50, d1 = f.dist[Math.min(i1, t.length - 1)] - f.dist[i0]; return Math.round(v + (d1 > 0 ? ((fim - v) * (f.dist[i] - f.dist[i0])) / d1 : 0)); });
  return { ...f, h, seg0: seg[0], t: certas };
}
/** Entre os sítios possíveis de cada paragem, a fila que nunca anda para trás e fica mais perto. */
function melhorFila(perto) {
  let antes = [{ s: 0, c: 0, de: null }];
  for (const l of perto) {
    const agora = [];
    for (const [s, d] of l) { let m = null; for (const a of antes) if (a.s <= s + 1 && (!m || a.c < m.c)) m = a; if (m) agora.push({ s: Math.max(s, m.s), c: m.c + d, de: m }); }
    if (!agora.length) return null;
    antes = agora;
  }
  let f = antes.reduce((m, x) => (x.c < m.c ? x : m)); const r = [];
  for (; f.de; f = f.de) r.unshift(f.s);
  return r;
}
let perdidas = 0;
for (const [chave, l] of grupos) {
  const cod = chave.split(':')[0], am = amostras.get(chave).filter((v) => v.r?.horario?.length && v.r.geometry?.type === 'LineString').map((v) => ({ v, p: percurso(v.r) })).filter((x) => x.p);
  if (!am.length) { perdidas += l.length; continue; }
  for (const viagem of l) {
    const { v, p } = am.reduce((m, x) => (Math.abs(x.v.h - viagem.h) < Math.abs(m.v.h - viagem.h) ? x : m)), k = `${cod};${p.traco}`;
    if (!linhas.has(cod)) linhas.set(cod, `${limpar(v.r.origem ?? p.h[0].desig_paragem)} – ${limpar(v.r.destino ?? p.h.at(-1).desig_paragem)}`);
    let o = padroes.get(k);
    if (!o) padroes.set(k, (o = { l: cod, d: limpar(v.r.destino ?? p.h.at(-1).desig_paragem), t: p.traco, p: p.h.slice(p.a, p.b + 1).map((x) => { if (!pos.has(x.cod_paragem)) { pos.set(x.cod_paragem, paragens.length); paragens.push([x.cod_paragem, limpar(x.desig_paragem), +x.lon.toFixed(6), +x.lat.toFixed(6)]); } return pos.get(x.cod_paragem); }), s: p.dist, f: [], ind: new Map(), h: DIAS.map(() => []) }));
    const rel = p.t.map((x) => x - p.t[0]), q = rel.join();
    if (!o.ind.has(q)) { o.ind.set(q, o.f.length); o.f.push(rel.map((x, i) => x - (rel[i - 1] ?? 0))); }
    for (const n of viagem.dias) o.h[n].push([viagem.h + p.t[0] - p.seg0, o.ind.get(q)]);
  }
}
const saida = [...padroes.values()].map(({ ind, ...o }) => ({ ...o, h: o.h.map((l) => l.sort((a, b) => a[0] - b[0]).flat()) }));
const hoje = new Date().toLocaleDateString('pt-PT', { day: 'numeric', month: 'numeric', year: 'numeric' });
fs.writeFileSync('dados/unir.json', JSON.stringify({ origem: `horário da UNIR no Q.Horas, recolhido a ${hoje}`, dias: DIAS.map((d) => d[0]), linhas: [...linhas].sort((a, b) => a[0] - b[0]), paragens, padroes: saida, tracos, unicos }));
console.log('linhas', linhas.size, 'percursos', saida.length, 'traçados', tracos.length, 'viagens', DIAS.map(([n], i) => `${n} ${saida.reduce((s, p) => s + p.h[i].length / 2, 0)}`).join(', '), 'sem percurso', perdidas, 'fora da rua', (medidas.reduce((s, v) => s + v, 0) / medidas.length * 100).toFixed(1) + '%', (fs.statSync('dados/unir.json').size / 1e6).toFixed(2), 'MB');
