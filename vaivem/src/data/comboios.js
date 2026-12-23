import fs from 'node:fs';
import { relogio } from './stcp.js';

const cru = JSON.parse(fs.readFileSync(new URL('../../dados/comboios.json', import.meta.url), 'utf8'));

// O mapa só chega até à Granja, à Trofa e a Valongo; mais longe a estação existe, mas não se mostra
const noMapa = ([x, y]) => x > -8.82 && x < -8.46 && y > 41.07 && y < 41.39;
export const { origem, tracos, tipos } = cru;
export const gares = cru.estacoes.map(([id, nome, lng, lat], i) => ({ i, id, nome, centro: [lng, lat], noMapa: noMapa([lng, lat]), passam: [] }));
export const garePorId = new Map(gares.map((g) => [g.id, g]));
export const linhas = cru.linhas.map(([id, nome, percurso, cor, extenso]) => ({ id, nome, percurso, cor, extenso, padroes: [] }));
export const linhaPorId = new Map(linhas.map((l) => [l.id, l]));
export const padroes = cru.padroes.map((p, i) => {
  const linha = linhaPorId.get(p.linha), partidas = [];
  for (let k = 0; k < p.partidas.length; k += 4) partidas.push({ h: p.partidas[k], perfil: p.partidas[k + 1], numero: p.partidas[k + 2], dias: p.partidas[k + 3] });
  // Para cada perfil: a que segundo sai de cada estação e quanto tempo lá ficou parado
  const perfis = p.perfis.map((f) => { let t = 0; const sai = [], para = []; for (let k = 0; k < f.length; k += 2) { t += f[k] + f[k + 1]; sai.push(t); para.push(f[k + 1]); } return { sai, para }; });
  const o = { i, linha, tipo: p.tipo, origem: p.origem, destino: p.destino, traco: p.traco, paragens: p.paragens, dist: p.dist, perfis, partidas };
  linha.padroes.push(o);
  p.paragens.forEach((n, k) => gares[n].passam.push([o, k]));
  return o;
});
for (const l of linhas) l.centro = gares[l.padroes[0].paragens.find((n) => gares[n].id === 'porto-campanha')].centro;

const DIA = 864e5, dataDe = (d) => Date.UTC(+d.slice(0, 4), +d.slice(4, 6) - 1, +d.slice(6)), zero = dataDe(cru.inicio);
/** Em que dia do horário estamos. Depois de acabar, usa o mesmo dia da semana da última semana e avisa. */
export function diaDoHorario(dia, mais = 0) {
  let n = (dataDe(dia) - zero) / DIA + mais;
  const certo = n >= 0 && n < cru.dias;
  if (n < 0) n = ((n % 7) + 7) % 7;
  if (n >= cru.dias) n = cru.dias - 7 + ((n - cru.dias) % 7);
  return { n, certo };
}
const anda = (qual, n) => (parseInt(cru.calendarios[qual][n >> 2], 16) >> (n & 3)) & 1;
/** Os calendários em que há comboios nesse dia do horário. */
export const calendariosDe = (n) => cru.calendarios.flatMap((_, i) => (anda(i, n) ? [i] : []));
const feitos = new Map();
/** Os comboios de cada percurso, em segundos desde a meia-noite, com os de ontem à noite e os de amanhã cedo. */
export function comboiosDoDia(dia = relogio().dia) {
  if (feitos.has(dia)) return feitos.get(dia);
  const dias = [-1, 0, 1].map((m) => [m * 86400, diaDoHorario(dia, m).n]);
  const t = padroes.map((p) => dias.flatMap(([mais, n]) => p.partidas.filter((x) => anda(x.dias, n)).map((x) => ({ ...x, h: x.h + mais }))).filter((x) => x.h + p.perfis[x.perfil].sai.at(-1) > 0 && x.h < 108000).sort((a, b) => a.h - b.h));
  if (feitos.size > 3) feitos.clear();
  feitos.set(dia, t);
  return t;
}
