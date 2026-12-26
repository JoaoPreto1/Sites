import fs from 'node:fs';
import { relogio } from './stcp.js';

const cru = JSON.parse(fs.readFileSync(new URL('../../dados/unir.json', import.meta.url), 'utf8'));

export const { origem, tracos, unicos, paragens } = cru;
// A UNIR não dá uma cor a cada linha: levam todas a mesma, para se distinguirem da STCP
export const COR = '#5a3db0';
export const linhas = cru.linhas.map(([id, percurso]) => ({ id: `u${id}`, nome: id, percurso, cor: COR }));
export const linhaPorId = new Map(linhas.map((l) => [l.id, l]));
export const padroes = cru.padroes.map((p, i) => ({
  i, linha: linhaPorId.get(`u${p.l}`), destino: p.d, traco: p.t, paragens: p.p, dist: p.s,
  tempos: p.f.map((f) => { let t = 0; return f.map((v) => (t += v)); }),
  partidas: p.h.map((l) => { const o = []; for (let k = 0; k < l.length; k += 2) o.push([l[k], l[k + 1]]); return o; }),
}));

const data = (dia) => new Date(Date.UTC(+dia.slice(0, 4), +dia.slice(4, 6) - 1, +dia.slice(6)));
const somar = (dia, n) => new Date(data(dia).getTime() + n * 864e5).toISOString().slice(0, 10).replaceAll('-', '');
/** O domingo de Páscoa, para a Sexta-feira Santa e o Corpo de Deus. */
export function pascoa(a) {
  const c = Math.floor(a / 100), n = a % 19, k = Math.floor((c - 17) / 25);
  let i = (c - Math.floor(c / 4) - Math.floor((c - k) / 3) + 19 * n + 15) % 30;
  i -= Math.floor(i / 28) * (1 - Math.floor(i / 28) * Math.floor(29 / (i + 1)) * Math.floor((21 - n) / 11));
  const l = i - ((a + Math.floor(a / 4) + i + 2 - c + Math.floor(c / 4)) % 7), m = 3 + Math.floor((l + 40) / 44);
  return `${a}${String(m).padStart(2, '0')}${String(l + 28 - 31 * Math.floor(m / 4)).padStart(2, '0')}`;
}
const FERIADOS = new Set(['0425', '0501', '0610', '0815', '1005', '1101', '1201', '1208']);
/** Que horário vale nesse dia, como o calendário da própria UNIR: os feriados andam como o domingo. */
export function tipoDeDia(dia) {
  const p = pascoa(+dia.slice(0, 4)), s = data(dia).getUTCDay(), md = dia.slice(4);
  if (md === '0101' || md === '1225') return 'festa';
  if (s === 0 || FERIADOS.has(md) || dia === somar(p, -2) || dia === somar(p, 60)) return 'domingo';
  if (s === 6) return 'sabado';
  if (md === '1224' || md === '1231') return 'vespera';
  return md > '1218' || md < '0104' || (md >= '0701' && md < '0912') || (dia >= somar(p, -6) && dia < somar(p, 6)) ? 'ferias' : 'util';
}

const feitos = new Map();
/** Partidas de cada percurso, em segundos desde a meia-noite, com as de ontem à noite e as de amanhã cedo. */
export function partidasDoDia(dia = relogio().dia) {
  if (feitos.has(dia)) return feitos.get(dia);
  const dias = [-1, 0, 1].map((n) => [n * 86400, cru.dias.indexOf(tipoDeDia(somar(dia, n)))]);
  const t = padroes.map((p) => dias.flatMap(([mais, d]) => p.partidas[d].map(([h, f]) => [h + mais, f])).filter(([h, f]) => h + p.tempos[f].at(-1) > 0 && h < 108000).sort((a, b) => a[0] - b[0]));
  if (feitos.size > 3) feitos.clear();
  feitos.set(dia, t);
  return t;
}
