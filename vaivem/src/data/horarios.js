import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

// Os horários que vêm com o site ficam em dados/. Os que o servidor vai buscar sozinho ficam em guardado/horarios,
// com o dia em que começam no nome: stcp-20270102.json
const DADOS = fileURLToPath(new URL('../../dados/', import.meta.url));
export const PASTA = process.env.PASTA_HORARIOS || fileURLToPath(new URL('../../guardado/horarios/', import.meta.url));
export const NOMES = ['stcp', 'metro', 'comboios'];

const dia = (d) => d.toISOString().slice(0, 10).replaceAll('-', '');
export const hojeEmLisboa = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon' }).format(new Date()).replaceAll('-', '');

/** Primeiro e último dia que um horário cobre. */
export function datas(nome, j) {
  if (nome === 'stcp') { const l = Object.keys(j.calendario).sort(); return [l[0], l.at(-1)]; }
  if (nome === 'metro') return [j.calendario.map((c) => c[0]).sort()[0], j.calendario.map((c) => c[1]).sort().at(-1)];
  const a = j.inicio, zero = Date.UTC(+a.slice(0, 4), +a.slice(4, 6) - 1, +a.slice(6));
  return [a, dia(new Date(zero + (j.dias - 1) * 864e5))];
}

/** O ficheiro que vale hoje: o mais recente que já começou, ou o que vem com o site. */
export function ficheiroDe(nome, hoje = hojeEmLisboa(), pasta = PASTA) {
  const l = fs.existsSync(pasta) ? fs.readdirSync(pasta).filter((f) => new RegExp(`^${nome}-\\d{8}\\.json$`).test(f)).sort() : [];
  const bom = l.filter((f) => f.slice(nome.length + 1, -5) <= hoje).at(-1);
  if (!bom) return `${DADOS}${nome}.json`;
  // Um site atualizado à mão pode trazer um horário mais novo do que o guardado
  const doSite = datas(nome, JSON.parse(fs.readFileSync(`${DADOS}${nome}.json`, 'utf8')))[0];
  return doSite <= hoje && doSite > bom.slice(nome.length + 1, -5) ? `${DADOS}${nome}.json` : `${pasta}/${bom}`;
}
export const lerHorario = (nome) => JSON.parse(fs.readFileSync(ficheiroDe(nome), 'utf8'));
