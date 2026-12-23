import fs from 'node:fs';


const cru = JSON.parse(fs.readFileSync(new URL('../../dados/stcp.json', import.meta.url), 'utf8'));

export const origem = cru.origem;
export const paragens = cru.paragens.map(([id, nome, lng, lat], i) => ({ i, id: id.toLowerCase(), codigo: id, nome, centro: [lng, lat], passam: [] }));
export const paragemPorId = new Map(paragens.map((p) => [p.id, p]));
export const linhas = cru.linhas.map(([id, nome, percurso, cor]) => ({ id: id.toLowerCase(), codigo: id, nome, percurso, cor, noturna: /M$/.test(id), padroes: [] }));
export const linhaPorId = new Map(linhas.map((l) => [l.id, l]));

// Traçados em bruto para o browser, e em metros para as contas do servidor
export const tracosCrus = cru.tracos;
// Um algarismo por ponto: 1 onde a rua só tem um sentido e o autocarro vai ao meio
export const tracosUnicos = cru.unicos;
export const tracos = cru.tracos.map((t) => {
  const pontos = [], s = [];
  let x = 0, y = 0, d = 0;
  for (let i = 0; i < t.length; i += 3) { x += t[i]; y += t[i + 1]; d += t[i + 2]; pontos.push([x / 1e6, y / 1e6]); s.push(d / 10); }
  return { pontos, s, total: d / 10 };
});

export const padroes = cru.padroes.map((p, i) => {
  const linha = linhaPorId.get(p.linha.toLowerCase());
  // Tempo acumulado desde a primeira paragem, para cada perfil
  const tempos = p.perfis.map((perfil) => { let t = 0; return perfil.map((v) => (t += v)); });
  const partidas = {};
  let total = 0;
  for (const [s, l] of Object.entries(p.partidas)) { partidas[s] = []; for (let k = 0; k < l.length; k += 2) partidas[s].push([l[k], l[k + 1]]); total += partidas[s].length; }
  const o = { i, linha, sentido: p.sentido, destino: p.destino.replace(/\s*\*+\s*$/, ''), traco: p.traco, codigos: p.codigos, paragens: p.paragens, dist: p.dist, tempos, partidas, total };
  linha.padroes.push(o);
  p.paragens.forEach((n, k) => paragens[n].passam.push([o, k]));
  return o;
});
export const porCodigo = new Map();
for (const p of padroes) for (const c of p.codigos) porCodigo.set(c, [...(porCodigo.get(c) ?? []), p].sort((a, b) => b.total - a.total));

const formato = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
/** Dia e segundos desde a meia-noite em Lisboa, qualquer que seja o fuso do servidor. */
export function relogio(quando = Date.now()) {
  const p = Object.fromEntries(formato.formatToParts(quando).map((x) => [x.type, x.value]));
  return { dia: p.year + p.month + p.day, seg: +p.hour * 3600 + +p.minute * 60 + +p.second };
}
const somar = (dia, n) => new Date(Date.UTC(+dia.slice(0, 4), +dia.slice(4, 6) - 1, +dia.slice(6) + n)).toISOString().slice(0, 10).replaceAll('-', '');
const ultimoDe = (t) => cru.servicos.lastIndexOf(t);
/** Que horário vale nesse dia. Fora das datas publicadas usa o dia da semana e avisa. */
export function servicoDe(dia) {
  if (cru.calendario[dia] !== undefined) return { servico: cru.calendario[dia], certo: true };
  const d = new Date(`${dia.slice(0, 4)}-${dia.slice(4, 6)}-${dia.slice(6)}T12:00:00Z`).getUTCDay();
  return { servico: ultimoDe(d === 0 ? 'domingo' : d === 6 ? 'sabado' : 'util'), certo: false };
}
export const versaoDe = (servico) => cru.versoes[servico];

const feitos = new Map();
/** Partidas de cada padrão nesse dia, em segundos desde a meia-noite, com as de ontem à noite e as de amanhã cedo. */
export function partidasDoDia(dia) {
  if (feitos.has(dia)) return feitos.get(dia);
  const dias = [-1, 0, 1].map((n) => [n * 86400, servicoDe(somar(dia, n)).servico]);
  const t = padroes.map((p) => dias.flatMap(([mais, s]) => (p.partidas[s] ?? []).map(([h, perfil]) => [h + mais, perfil])).filter(([h, perfil]) => h + p.tempos[perfil].at(-1) > 0 && h < 108000).sort((a, b) => a[0] - b[0]));
  if (feitos.size > 3) feitos.clear();
  feitos.set(dia, t);
  return t;
}

