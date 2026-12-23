import fs from 'node:fs';
import { relogio } from './stcp.js';

const cru = JSON.parse(fs.readFileSync(new URL('../../dados/metro.json', import.meta.url), 'utf8'));

export const origem = cru.origem;
export const estacoes = cru.estacoes.map(([id, nome, lng, lat], i) => ({ i, id, nome, centro: [lng, lat], passam: [] }));
export const estacaoPorId = new Map(estacoes.map((e) => [e.id, e]));
export const linhas = cru.linhas.map(([id, nome, percurso, cor]) => ({ id, nome, percurso, cor, expresso: id === 'bexp', padroes: [] }));
export const linhaPorId = new Map(linhas.map((l) => [l.id, l]));
export const { tracos, tipos } = cru;
export const padroes = cru.padroes.map((p, i) => {
  const linha = linhaPorId.get(p.linha), partidas = {};
  for (const [s, l] of Object.entries(p.partidas)) { partidas[s] = []; for (let k = 0; k < l.length; k += 2) partidas[s].push([l[k], l[k + 1]]); }
  const o = { i, linha, sentido: p.sentido, destino: estacoes[p.paragens.at(-1)].nome, paragens: p.paragens, dist: p.dist, tempos: p.perfis.map((f) => { let t = 0; return f.map((v) => (t += v)); }), partidas };
  linha.padroes.push(o);
  p.paragens.forEach((n, k) => estacoes[n].passam.push([o, k]));
  return o;
});

/** Que serviços andam nesse dia. Fora das datas do horário usa o dia da semana e avisa. */
export function servicosDe(dia) {
  const semana = new Date(`${dia.slice(0, 4)}-${dia.slice(4, 6)}-${dia.slice(6)}T12:00:00Z`).getUTCDay(), troca = cru.excecoes[dia] ?? {};
  const certo = cru.calendario.some(([a, b]) => dia >= a && dia <= b);
  return { certo, servicos: cru.calendario.flatMap(([a, b, dias], i) => (troca[i] ?? ((!certo || (dia >= a && dia <= b)) && dias[semana] === '1') ? [i] : [])) };
}
const somar = (dia, n) => new Date(Date.UTC(+dia.slice(0, 4), +dia.slice(4, 6) - 1, +dia.slice(6) + n)).toISOString().slice(0, 10).replaceAll('-', '');
const feitos = new Map();
/** Partidas de cada percurso, em segundos desde a meia-noite, com as de ontem à noite e as de amanhã cedo. */
export function partidasDoDia(dia = relogio().dia) {
  if (feitos.has(dia)) return feitos.get(dia);
  const dias = [-1, 0, 1].map((n) => [n * 86400, servicosDe(somar(dia, n)).servicos]);
  const t = padroes.map((p) => dias.flatMap(([mais, ss]) => ss.flatMap((s) => (p.partidas[s] ?? []).map(([h, f]) => [h + mais, f]))).filter(([h, f]) => h + p.tempos[f].at(-1) > 0 && h < 108000).sort((a, b) => a[0] - b[0]));
  if (feitos.size > 3) feitos.clear();
  feitos.set(dia, t);
  return t;
}
