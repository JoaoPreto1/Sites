// Transforma os horários oficiais da CP (GTFS) em dados/comboios.json, só com os comboios que passam no Porto.
// node scripts/comboios.mjs              descarrega o ficheiro da CP
// node scripts/comboios.mjs caminho.zip  usa um ficheiro que já está no disco
import fs from 'node:fs';
import { lerGtfs, carris } from './carris.mjs';

// O servidor manda escrever noutra pasta, para confirmar o horário antes de o usar
const SAIDA = `${process.env.SAIDA ?? 'dados'}/comboios.json`;

const FONTE = 'https://publico.cp.pt/gtfs/gtfs.zip';
const tabela = lerGtfs(process.argv[2] ? fs.readFileSync(process.argv[2]) : Buffer.from(await (await fetch(FONTE, { headers: { 'User-Agent': 'mapa-3d/0.1' } })).arrayBuffer()));

// O ficheiro da CP vem sem acentos
const NOMES = {
  'Porto Sao Bento': 'Porto São Bento', 'Porto Campanha': 'Porto Campanhã', 'Vila Nova de Gaia - Devesas': 'Gaia (Devesas)', Coimbroes: 'Coimbrões', 'Aguas Santas - Palmilheira': 'Águas Santas', 'Sao Frutuoso': 'São Frutuoso', 'Sao Romao': 'São Romão',
  Famalicao: 'Famalicão', Suzao: 'Suzão', 'Sao Martinho do Campo': 'São Martinho do Campo', 'Sao Gemil': 'São Gemil', 'Hospital Sao Joao': 'Hospital São João', 'Sao Mamede de Infesta': 'São Mamede de Infesta', 'Leca do Balio': 'Leça do Balio',
  Canicos: 'Caniços', Midoes: 'Midões', Livracao: 'Livração', Caide: 'Caíde', 'Vila Mea': 'Vila Meã', Cete: 'Cête', Mazagao: 'Mazagão', Ruilhe: 'Ruílhe', Valega: 'Válega', Cortegaca: 'Cortegaça', 'Recarei - Sobreira': 'Recarei-Sobreira', 'Carvalheira - Maceda': 'Carvalheira-Maceda', 'Lisboa Santa Apolonia': 'Lisboa Santa Apolónia', Guimaraes: 'Guimarães', Valenca: 'Valença', Regua: 'Régua',
};
// Uma "linha" por família de comboios; os urbanos levam o nome da ponta fora do Porto
const LINHAS = [
  ['aveiro', 'Aveiro', 'Porto – Ovar – Aveiro', '#0b7a4b', 'Urbanos de Aveiro'], ['braga', 'Braga', 'Porto – Braga', '#b3261e', 'Urbanos de Braga'], ['guimaraes', 'Guimarães', 'Porto – Guimarães', '#8a3ea8', 'Urbanos de Guimarães'],
  ['marco', 'Marco', 'Porto – Penafiel – Marco de Canaveses', '#0067b1', 'Urbanos do Marco'], ['leixoes', 'Leixões', 'Campanhã – Leça do Balio', '#7a5a00', 'Linha de Leixões'],
  ['regional', 'Regional', 'Minho, Douro e Coimbra', '#4a5560', 'Regionais e InterRegionais'], ['ic', 'IC', 'Lisboa, Braga, Guimarães e Valença', '#00594f', 'Intercidades'], ['ap', 'Alfa', 'Braga – Porto – Lisboa – Faro', '#1d2b53', 'Alfa Pendular'],
];
const familia = (tipo, pontas) => {
  if (tipo === 'AP' || tipo === 'IC') return tipo.toLowerCase();
  if (tipo !== 'U') return 'regional';
  const e = (n) => pontas.includes(n);
  return e('Leca do Balio') ? 'leixoes' : e('Braga') ? 'braga' : e('Guimaraes') ? 'guimaraes' : e('Aveiro') || e('Ovar') ? 'aveiro' : 'marco';
};

const seg = (h) => { const [a, b, c] = h.split(':').map(Number); return a * 3600 + b * 60 + c; };
const paragens = new Map(), viagens = new Map(), tipoDe = {};
for (const s of tabela('stops.txt')) paragens.set(s.stop_id, { nome: s.stop_name, c: [+s.stop_lon, +s.stop_lat] });
for (const r of tabela('routes.txt')) tipoDe[r.route_id] = r.route_short_name;
for (const t of tabela('trips.txt')) viagens.set(t.trip_id, { t, h: [] });
for (const s of tabela('stop_times.txt')) viagens.get(s.trip_id).h.push([+s.stop_sequence, s.stop_id, seg(s.arrival_time), seg(s.departure_time)]);

/* ---------- os dias de cada comboio, um sim ou não por dia do ano ---------- */
const DIA = 864e5, dataDe = (d) => Date.UTC(+d.slice(0, 4), +d.slice(4, 6) - 1, +d.slice(6)), servicos = [...tabela('calendar.txt')];
const inicio = Math.min(...servicos.map((s) => dataDe(s.start_date))), quantos = (Math.max(...servicos.map((s) => dataDe(s.end_date))) - inicio) / DIA + 1;
const SEMANA = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'], anda = new Map();
for (const s of servicos) { const v = new Uint8Array(quantos); for (let d = dataDe(s.start_date); d <= dataDe(s.end_date); d += DIA) if (s[SEMANA[new Date(d).getUTCDay()]] === '1') v[(d - inicio) / DIA] = 1; anda.set(s.service_id, v); }
for (const c of tabela('calendar_dates.txt')) { const v = anda.get(c.service_id), i = (dataDe(c.date) - inicio) / DIA; if (v && i >= 0 && i < quantos) v[i] = c.exception_type === '1' ? 1 : 0; }

/* ---------- só os que passam no Porto ou em Gaia, e só até à última estação desta zona ---------- */
const PORTO = new Set(['94_1008', '94_2006', '94_3004', '94_39172', '94_39164']), dentro = ([x, y]) => y > 40.63 && y < 41.56 && x > -8.76 && x < -8.14;
const estacoes = [], pos = new Map(), padroes = new Map(), feitas = new Map();
const nomeDe = (id) => NOMES[paragens.get(id).nome] ?? paragens.get(id).nome;
const estacao = (id) => { if (!pos.has(id)) { const p = paragens.get(id), nome = nomeDe(id); pos.set(id, estacoes.length); estacoes.push([nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), nome, ...p.c]); } return pos.get(id); };
for (const { t, h } of viagens.values()) {
  if (!h.some((x) => PORTO.has(x[1]))) continue;
  h.sort((a, b) => a[0] - b[0]);
  const a = h.findIndex((x) => dentro(paragens.get(x[1]).c)), b = h.findLastIndex((x) => dentro(paragens.get(x[1]).c)), v = h.slice(a, b + 1);
  if (v.length < 2) continue;
  const tipo = tipoDe[t.route_id], linha = familia(tipo, [h[0], h.at(-1)].map((x) => paragens.get(x[1]).nome)), destino = nomeDe(h.at(-1)[1]), origem = nomeDe(h[0][1]);
  const chave = `${linha};${origem};${destino};${v.map((x) => x[1]).join()}`;
  let p = padroes.get(chave);
  if (!p) padroes.set(chave, (p = { linha, tipo, origem, destino, paragens: v.map((x) => estacao(x[1])), perfis: [], ind: new Map(), partidas: [] }));
  // Em cada estação: quanto tempo desde a anterior e quanto fica parado
  const rel = v.flatMap((x, i) => [i ? x[2] - v[i - 1][3] : 0, i ? x[3] - x[2] : 0]), k = rel.join();
  if (!p.ind.has(k)) { p.ind.set(k, p.perfis.length); p.perfis.push(rel); }
  // O mesmo comboio aparece uma vez por cada período do ano
  const unico = `${chave};${k};${v[0][3]}`, dias = anda.get(t.service_id), ja = feitas.get(unico);
  if (ja) dias.forEach((d, i) => { ja[3][i] |= d; }); else { const o = [v[0][3], p.ind.get(k), +t.trip_short_name || 0, dias.slice()]; feitas.set(unico, o); p.partidas.push(o); }
}
const calendarios = new Map(), hexa = (v) => { let s = ''; for (let i = 0; i < v.length; i += 4) s += ((v[i] ?? 0) | ((v[i + 1] ?? 0) << 1) | ((v[i + 2] ?? 0) << 2) | ((v[i + 3] ?? 0) << 3)).toString(16); return s; };
const lista = [...padroes.values()];
const { caminho, simples, xy, lnglat } = await carris({ estacoes, lista, serve: (p) => p.class === 'rail' && p.subclass === 'rail', mao: -1, folga: 1, encosto: 12, cose: 25 });
const tracos = [], tipos = [], quais = new Map(), aVista = ([x, y]) => x > -8.86 && x < -8.42 && y > 41.04 && y < 41.42;
const saida = lista.map((p) => {
  const { pontos, dist } = caminho(p.paragens), fino = simples(pontos), grosso = new Set(simples(pontos, 12));
  // Fora do mapa basta o traçado aproximado
  const feito = fino.filter((q) => grosso.has(q) || aVista(lnglat(q[0], q[1])));
  let x = 0, y = 0, d = 0;
  const traco = feito.flatMap(([a, b, m]) => { const n = [...lnglat(a, b).map((v) => Math.round(v * 1e6)), Math.round(m * 10)], v = [n[0] - x, n[1] - y, n[2] - d]; [x, y, d] = n; return v; }), igual = traco.join();
  // Muitos comboios fazem o mesmo caminho: guarda-se uma vez
  if (!quais.has(igual)) { quais.set(igual, tracos.length); tracos.push(traco); tipos.push(feito.map((q) => q[3]).join('')); }
  const pior = Math.max(...dist.slice(1).map((v, k) => { const [a, b] = [xy(estacoes[p.paragens[k]]), xy(estacoes[p.paragens[k + 1]])]; return (v - dist[k]) / Math.hypot(a[0] - b[0], a[1] - b[1]); }));
  console.log(p.linha, p.origem, '→', p.destino, p.paragens.length, Math.round(dist.at(-1) / 100) / 10, 'km, desvio', pior.toFixed(2), 'comboios', p.partidas.length, 'pontos', feito.length);
  return { linha: p.linha, tipo: p.tipo, origem: p.origem, destino: p.destino, traco: quais.get(igual), paragens: p.paragens, dist: dist.map(Math.round), perfis: p.perfis, partidas: p.partidas.sort((a, b) => a[0] - b[0]).flatMap(([h, f, n, dias]) => { const k = hexa(dias); if (!calendarios.has(k)) calendarios.set(k, calendarios.size); return [h, f, n, calendarios.get(k)]; }) };
});
const porExtenso = (d) => new Date(d).toLocaleDateString('pt-PT', { timeZone: 'UTC', day: 'numeric', month: 'numeric', year: 'numeric' });
fs.writeFileSync(SAIDA, JSON.stringify({ origem: `horário oficial da CP, de ${porExtenso(inicio)} a ${porExtenso(inicio + (quantos - 1) * DIA)}`, inicio: new Date(inicio).toISOString().slice(0, 10).replaceAll('-', ''), dias: quantos, calendarios: [...calendarios.keys()], linhas: LINHAS.map(([id, nome, percurso, cor, extenso]) => [id, nome, percurso, cor, extenso]), estacoes, padroes: saida, tracos, tipos }));
console.log(saida.length, 'percursos', saida.reduce((s, p) => s + p.partidas.length / 4, 0), 'comboios', calendarios.size, 'calendários', (fs.statSync(SAIDA).size / 1e6).toFixed(2), 'MB');
console.log(estacoes.map((e) => e[1]).join(', '));
