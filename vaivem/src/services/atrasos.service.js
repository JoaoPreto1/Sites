// Quanto tempo a mais cada linha demora, por dia e por hora. Só guarda somas: nada sobre quem usa o site.
import fs from 'node:fs';
import { linhas, linhaPorId, relogio } from '../data/stcp.js';

const DIAS = 35, MINIMO = 900;
let dias = {}, ficheiro = null, mexido = false;

export function abrir(caminho) {
  ficheiro = caminho;
  try { dias = JSON.parse(fs.readFileSync(caminho, 'utf8')).dias ?? {}; } catch (e) { if (e.code !== 'ENOENT') { console.error('atrasos:', e.message); fs.renameSync(caminho, `${caminho}.estragado`); } }
}
export function gravar() {
  if (!ficheiro || !mexido) return;
  fs.writeFileSync(`${ficheiro}.novo`, JSON.stringify({ dias }));
  fs.renameSync(`${ficheiro}.novo`, ficheiro);
  mexido = false;
}
/** Um autocarro demorou `seg` segundos num troço para o qual o horário conta `previsto`. */
export function registar(linha, seg, previsto, quando) {
  if (seg < 15 || seg > 240 || previsto < 0 || previsto > 900) return;
  const { dia, seg: s } = relogio(quando), d = (dias[dia] ??= {}), l = (d[linha] ??= {}), h = (l[Math.floor(s / 3600)] ??= [0, 0, 0]);
  h[0] += Math.round(seg); h[1] += Math.round(previsto); h[2]++;
  mexido = true;
  const todos = Object.keys(dias).sort();
  while (todos.length > DIAS) delete dias[todos.shift()];
}
const semana = (dia) => new Date(`${dia.slice(0, 4)}-${dia.slice(4, 6)}-${dia.slice(6)}T12:00:00Z`).getUTCDay();
// Duração de uma viagem inteira, para dizer o atraso em minutos
const viagem = new Map(linhas.filter((l) => l.padroes.length).map((l) => { const p = l.padroes.toSorted((a, b) => b.total - a.total)[0]; return [l.id, p.tempos.reduce((s, t) => s + t.at(-1), 0) / p.tempos.length]; }));

/** dia: 0 (domingo) a 6, 'hoje' ou null para todos. hora: 0 a 23 ou null. */
export function atrasos({ dia = null, hora = null, linha = null } = {}) {
  const hoje = relogio().dia, usados = Object.keys(dias).filter((d) => dia === null || (dia === 'hoje' ? d === hoje : semana(d) === dia)), soma = {}, horas = Array.from({ length: 24 }, () => [0, 0, 0]);
  for (const d of usados) for (const [l, porHora] of Object.entries(dias[d])) {
    if (linha && l !== linha) continue;
    for (const [h, v] of Object.entries(porHora)) {
      v.forEach((x, i) => { horas[h][i] += x; });
      if (hora === null || +h === hora) { const s = (soma[l] ??= [0, 0, 0]); v.forEach((x, i) => { s[i] += x; }); }
    }
  }
  const pct = ([a, b]) => (b >= MINIMO ? Math.round((a / b - 1) * 100) : null);
  const todas = Object.entries(soma).filter(([l, v]) => linhaPorId.has(l) && v[1] >= MINIMO).map(([id, v]) => { const l = linhaPorId.get(id), x = v[0] / v[1] - 1; return { id, nome: l.nome, cor: l.cor, percurso: l.percurso, pct: Math.round(x * 100), mais: Math.round((x * viagem.get(id)) / 60), viagem: Math.round(viagem.get(id) / 60), leituras: v[2] }; });
  return { linhas: todas.filter((l) => l.mais > 0).sort((a, b) => b.mais - a.mais || b.pct - a.pct).slice(0, 10), medidas: todas.length, horas: horas.map(pct), dias: usados.length, desde: Object.keys(dias).sort()[0] ?? null };
}
/** Para os testes. */
export const esquecer = () => { dias = {}; };
