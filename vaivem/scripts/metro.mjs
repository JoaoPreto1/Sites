// Transforma o horário oficial do Metro do Porto (GTFS) em dados/metro.json.
// node scripts/metro.mjs            descarrega o ficheiro do site do Metro
// node scripts/metro.mjs caminho.zip  usa um ficheiro que já está no disco
import fs from 'node:fs';
import { lerGtfs, carris } from './carris.mjs';

// O servidor manda escrever noutra pasta, para confirmar o horário antes de o usar
const SAIDA = `${process.env.SAIDA ?? 'dados'}/metro.json`;

const FONTE = 'https://www.metrodoporto.pt/metrodoporto/uploads/document/file/794/google_transit.zip';
const zip = process.argv[2] ? fs.readFileSync(process.argv[2]) : Buffer.from(await (await fetch(FONTE, { headers: { 'User-Agent': 'mapa-3d/0.1' } })).arrayBuffer());
const tabela = lerGtfs(zip);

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

const { caminho, simples, xy, lnglat } = await carris({ estacoes, lista, serve: (p) => p.subclass === 'light_rail' });
const tracos = [], tipos = [];
const saida = lista.map((p) => {
  const { pontos, dist } = caminho(p.paragens), feito = simples(pontos);
  let x = 0, y = 0, d = 0;
  tracos.push(feito.flatMap(([a, b, m]) => { const n = [...lnglat(a, b).map((v) => Math.round(v * 1e6)), Math.round(m * 10)], v = [n[0] - x, n[1] - y, n[2] - d]; [x, y, d] = n; return v; }));
  tipos.push(feito.map((q) => q[3]).join(''));
  const reta = p.paragens.reduce((s, i, k) => { if (!k) return 0; const [a, b] = [xy(estacoes[p.paragens[k - 1]]), xy(estacoes[i])]; return s + Math.hypot(a[0] - b[0], a[1] - b[1]); }, 0);
  const pior = Math.max(...dist.slice(1).map((v, k) => { const [a, b] = [xy(estacoes[p.paragens[k]]), xy(estacoes[p.paragens[k + 1]])]; return (v - dist[k]) / Math.hypot(a[0] - b[0], a[1] - b[1]); }));
  console.log(p.linha, estacoes[p.paragens[0]][1], '→', estacoes[p.paragens.at(-1)][1], p.paragens.length, 'estações', Math.round(dist.at(-1)), 'm, reta', Math.round(reta), 'maior desvio', pior.toFixed(2), 'viagens', Object.values(p.partidas).flat().length);
  return { linha: p.linha, sentido: p.sentido, paragens: p.paragens, dist: dist.map(Math.round), perfis: p.perfis, partidas: Object.fromEntries(Object.entries(p.partidas).map(([s, l]) => [s, l.sort((a, b) => a[0] - b[0]).flat()])) };
});
const porExtenso = (d) => `${+d.slice(6)}/${+d.slice(4, 6)}/${d.slice(0, 4)}`;
fs.writeFileSync(SAIDA, JSON.stringify({ origem: `horário oficial do Metro do Porto, de ${porExtenso(calendario[0][0])} a ${porExtenso(calendario[0][1])}`, estacoes, linhas, padroes: saida, tracos, tipos, calendario, excecoes }));
console.log(linhas, (fs.statSync(SAIDA).size / 1e6).toFixed(2), 'MB');
