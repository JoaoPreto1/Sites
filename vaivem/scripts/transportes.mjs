// Transforma o horário oficial da STCP (GTFS, dados abertos do Porto) em dados/stcp.json.
// node scripts/transportes.mjs            descarrega o ficheiro mais recente
// node scripts/transportes.mjs caminho.zip  usa um ficheiro que já está no disco
import fs from 'node:fs';
import zlib from 'node:zlib';
import { rede } from './estradas.mjs';

const CATALOGO = 'https://dadosabertos.cm-porto.pt/api/3/action/package_search?q=stcp%20gtfs&rows=20';
let zip;
if (process.argv[2]) zip = fs.readFileSync(process.argv[2]);
else {
  const { result } = await (await fetch(CATALOGO, { headers: { 'User-Agent': 'mapa-3d/0.1' } })).json();
  const recursos = result.results.filter((p) => /STCP/.test(p.title)).flatMap((p) => p.resources).filter((r) => /\.zip$/.test(r.url));
  const ultimo = recursos.sort((a, b) => a.last_modified.localeCompare(b.last_modified)).at(-1);
  zip = Buffer.from(await (await fetch(ultimo.url)).arrayBuffer());
}

// Lê os ficheiros de dentro do zip pelo índice que está no fim
const ficheiros = {};
let fim = zip.length - 22;
while (zip.readUInt32LE(fim) !== 0x06054b50) fim--;
for (let i = 0, p = zip.readUInt32LE(fim + 16); i < zip.readUInt16LE(fim + 10); i++) {
  const n = zip.readUInt16LE(p + 28), loc = zip.readUInt32LE(p + 42), nome = zip.toString('utf8', p + 46, p + 46 + n);
  const ini = loc + 30 + zip.readUInt16LE(loc + 26) + zip.readUInt16LE(loc + 28), dados = zip.subarray(ini, ini + zip.readUInt32LE(p + 20));
  ficheiros[nome] = zip.readUInt16LE(p + 10) ? zlib.inflateRawSync(dados) : dados;
  p += 46 + n + zip.readUInt16LE(p + 30) + zip.readUInt16LE(p + 32);
}
const campos = (l) => (l.includes('"') ? [...l.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => m[1]?.replaceAll('""', '"') ?? m[2]) : l.split(','));
function* tabela(nome) {
  const linhas = ficheiros[nome].toString('utf8').replace(/^\uFEFF/, '').split(/\r?\n/), cab = campos(linhas[0]);
  for (let i = 1; i < linhas.length; i++) if (linhas[i]) { const c = campos(linhas[i]); yield Object.fromEntries(cab.map((k, j) => [k, c[j]])); }
}

const PEQUENAS = new Set(['de', 'da', 'do', 'das', 'dos', 'e', 'a', 'à', 'ao']);
const SIGLAS = /^(I{1,3}|IV|VI{0,3}|IX|XI{0,3}|XX\w*|ISEP|IPO|CTT|VCI|FEUP|ISMAI|ICBAS|EB\d?|IKEA|GNR|PSP|BCP|TIR|INEM|CP|UTAD|FC|APDL|ISCAP|RTP|UP)$/;
const nomear = (s) => s.trim().toLocaleLowerCase('pt').replace(/[\p{L}\d']+/gu, (p, i) => { const M = p.toLocaleUpperCase('pt'); return SIGLAS.test(M) && (M.length > 1 || i) ? M : i && PEQUENAS.has(p) && s.trim()[i + p.length] !== '.' ? p : p[0].toLocaleUpperCase('pt') + p.slice(1); }).replace(/\.(?=\p{L})/gu, '. ');
const seg = (h) => { const [a, b, c] = h.split(':').map(Number); return a * 3600 + b * 60 + c; };

const pos = {}, paragens = [];
for (const s of tabela('stops.txt')) if (s.stop_id.length > 1) { pos[s.stop_id] = paragens.length; paragens.push([s.stop_id, nomear(s.stop_name), +(+s.stop_lon).toFixed(6), +(+s.stop_lat).toFixed(6)]); }
const linhas = [];
for (const r of tabela('routes.txt')) linhas.push([r.route_id, r.route_short_name, nomear(r.route_long_name).replace(/\s*-\s*/g, ' – '), `#${r.route_color}`]);

const tracos = {};
for (const p of tabela('shapes.txt')) (tracos[p.shape_id] ??= []).push([+p.shape_pt_sequence, +p.shape_pt_lon, +p.shape_pt_lat, +p.shape_dist_traveled]);
const calendario = {};
for (const c of tabela('calendar_dates.txt')) if (c.exception_type === '1') calendario[c.date] = c.service_id;
const dias = Object.keys(calendario).sort(), porExtenso = (d) => `${+d.slice(6)}/${+d.slice(4, 6)}/${d.slice(0, 4)}`;
const origem = `horário oficial da STCP, de ${porExtenso(dias[0])} a ${porExtenso(dias.at(-1))}`;
const usados = new Set(Object.values(calendario));

const viagens = {};
for (const t of tabela('trips.txt')) if (usados.has(t.service_id)) viagens[t.trip_id] = { t, h: [] };
for (const s of tabela('stop_times.txt')) if (s.stop_id in pos) viagens[s.trip_id]?.h.push([+s.stop_sequence, pos[s.stop_id], seg(s.departure_time), +s.shape_dist_traveled]);

// Um padrão é um caminho com as mesmas paragens. Um perfil são os tempos entre elas.
const padroes = new Map(), versoes = new Set();
for (const { t, h } of Object.values(viagens)) {
  h.sort((a, b) => a[0] - b[0]);
  const chave = `${t.shape_id};${h.map((x) => x[1]).join()}`;
  let p = padroes.get(chave);
  if (!p) padroes.set(chave, (p = { linha: t.route_id, sentido: +t.direction_id, destino: nomear(t.trip_headsign), traco: t.shape_id, codigos: new Set(), paragens: h.map((x) => x[1]), dist: h.map((x) => Math.round(x[3])), perfis: [], ind: new Map(), partidas: {} }));
  versoes.add(t.service_id + '#' + t.trip_id.split('|').slice(1, 3).join('|'));
  p.codigos.add(t.trip_id.split('|')[0]);
  const rel = h.map((x) => x[2] - h[0][2]), k = rel.join();
  if (!p.ind.has(k)) { p.ind.set(k, p.perfis.length); p.perfis.push(rel.map((v, i) => v - (rel[i - 1] ?? 0))); }
  (p.partidas[t.service_id] ??= []).push([h[0][2], p.ind.get(k)]);
}

// Tira os pontos do traçado que não mudam a forma mais de 60 cm
const KX = Math.cos(41.15 * Math.PI / 180) * 111320, KY = 111195;
function simples(l, tol = 0.6) {
  const fica = new Uint8Array(l.length), pilha = [[0, l.length - 1]];
  fica[0] = fica[l.length - 1] = 1;
  while (pilha.length) {
    const [a, b] = pilha.pop(), dx = (l[b][1] - l[a][1]) * KX, dy = (l[b][2] - l[a][2]) * KY, m = dx * dx + dy * dy;
    let pior = tol, qual = 0;
    for (let i = a + 1; i < b; i++) {
      const px = (l[i][1] - l[a][1]) * KX, py = (l[i][2] - l[a][2]) * KY, t = m ? Math.max(0, Math.min(1, (px * dx + py * dy) / m)) : 0, d = Math.hypot(px - t * dx, py - t * dy);
      if (d > pior) { pior = d; qual = i; }
    }
    if (qual) { fica[qual] = 1; pilha.push([a, qual], [qual, b]); }
  }
  return l.filter((_, i) => fica[i]);
}
const nomesServico = [...usados], idTraco = {}, listaTracos = [], unicos = [], novos = {};
const todos = [...padroes.values()].flatMap((p) => tracos[p.traco]), extremo = (k, f) => todos.reduce((m, x) => f(m, x[k]), todos[0][k]);
const ruas = await rede([extremo(1, Math.min) - 0.002, extremo(2, Math.min) - 0.002, extremo(1, Math.max) + 0.002, extremo(2, Math.max) + 0.002]);
// A distância de cada paragem, medida no traçado novo: perto de onde estava e em cima do sinal
function naRua({ pontos, troca }, d, [lng, lat], antes) {
  let i = 1; while (i < troca.length - 1 && troca[i][0] < d) i++;
  const [a, b] = [troca[i - 1], troca[i]], s0 = a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (d - a[0]) / (b[0] - a[0] || 1)));
  let melhor = s0, m = Infinity;
  for (let k = 1; k < pontos.length; k++) {
    const [p, q] = [pontos[k - 1], pontos[k]]; if (q[2] < s0 - 60 || p[2] > s0 + 60) continue;
    const dx = (q[0] - p[0]) * KX, dy = (q[1] - p[1]) * KY, x = (lng - p[0]) * KX, y = (lat - p[1]) * KY, t = Math.max(0, Math.min(1, (x * dx + y * dy) / (dx * dx + dy * dy || 1))), s = p[2] + (q[2] - p[2]) * t, c = Math.hypot(x - t * dx, y - t * dy) + Math.abs(s - s0) / 6;
    if (s >= antes && c < m) { m = c; melhor = s; }
  }
  return Math.max(antes, melhor);
}
const saida = [...padroes.values()].map((p) => {
  if (!(p.traco in idTraco)) {
    idTraco[p.traco] = listaTracos.length;
    let x = 0, y = 0, d = 0;
    // Guardado em diferenças inteiras: longitude e latitude x 1e6 e decímetros
    const novo = (novos[p.traco] = ruas.encostar(tracos[p.traco].sort((a, b) => a[0] - b[0]).map((q) => q.slice(1))));
    const feito = simples(novo.pontos.map((q) => [0, ...q]));
    unicos.push(feito.map((q) => q[4]).join(''));
    listaTracos.push(feito.flatMap(([, lng, lat, m]) => { const n = [Math.round(lng * 1e6), Math.round(lat * 1e6), Math.round(m * 10)], v = [n[0] - x, n[1] - y, n[2] - d]; [x, y, d] = n; return v; }));
  }
  let antes = 0;
  const dist = p.dist.map((d, k) => Math.round((antes = naRua(novos[p.traco], d, [paragens[p.paragens[k]][2], paragens[p.paragens[k]][3]], antes))));
  return { linha: p.linha, sentido: p.sentido, destino: p.destino, traco: idTraco[p.traco], codigos: [...p.codigos], paragens: p.paragens, dist, perfis: p.perfis, partidas: Object.fromEntries(Object.entries(p.partidas).map(([s, l]) => [nomesServico.indexOf(s), l.sort((a, b) => a[0] - b[0]).flat()])) };
});
const tipo = (s) => (/^UTIL/.test(s) ? 'util' : /^SAB/.test(s) ? 'sabado' : 'domingo');
fs.writeFileSync('dados/stcp.json', JSON.stringify({ origem, paragens, linhas, padroes: saida, tracos: listaTracos, unicos, servicos: nomesServico.map(tipo), versoes: nomesServico.map((s) => [...versoes].find((v) => v.startsWith(s + '#')).split('#')[1]), calendario: Object.fromEntries(Object.entries(calendario).map(([d, s]) => [d, nomesServico.indexOf(s)])) }));
console.log(origem, 'paragens', paragens.length, 'linhas', linhas.length, 'padrões', saida.length, 'traçados', listaTracos.length, (fs.statSync('dados/stcp.json').size / 1e6).toFixed(2), 'MB');
const porCodigo = {}; for (const p of saida) for (const c of p.codigos) (porCodigo[c] ??= []).push(p.traco);
console.log('códigos', Object.keys(porCodigo).length, 'com mais de um padrão', Object.entries(porCodigo).filter(([, l]) => l.length > 1).slice(0, 12));
console.log(paragens.filter((_, i) => i % 260 === 0).map((p) => p[1]), linhas.slice(5, 12).map((l) => l[2]));
