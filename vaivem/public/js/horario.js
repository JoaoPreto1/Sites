// Sem rede, as próximas passagens saem do horário que ficou guardado neste aparelho.
import { tinta } from './cor.js';

const formato = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
export function relogio(quando = Date.now()) {
  const p = Object.fromEntries(formato.formatToParts(quando).map((x) => [x.type, x.value]));
  return { dia: p.year + p.month + p.day, seg: +p.hour * 3600 + +p.minute * 60 + +p.second };
}
const horas = (s) => `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}`;
/** As passagens até daqui a hora e meia (três horas nos comboios); null se o dia não está guardado. */
export function seguintes(h, quando = Date.now(), limite = 14) {
  const { dia, seg } = relogio(quando), janela = h.classe === 'gare' ? 10800 : 5400;
  if (!h.dias[dia]) return null;
  const amanha = Object.keys(h.dias).filter((d) => d > dia).sort()[0], l = [];
  for (const [d, soma] of [[dia, 0], [amanha, 86400]]) for (let i = 0, t = h.dias[d] ?? []; i < t.length; i += 2) {
    const em = t[i] + soma - seg;
    if (em >= 0 && em < janela) { const [nome, cor, destino] = h.destinos[t[i + 1]]; l.push({ nome, cor, destino, min: Math.floor(em / 60), hora: horas(t[i]) }); }
  }
  return l.slice(0, limite);
}
const el = (tag, props = {}, ...f) => { const o = Object.assign(document.createElement(tag), props); o.append(...f); return o; };
export function listaGuardada(l, comboio) {
  if (!l) return el('p', { className: 'vazio', textContent: 'Sem rede, e o horário de hoje não ficou guardado neste aparelho.' });
  if (!l.length) return el('p', { className: 'vazio', textContent: 'O horário guardado não tem passagens a seguir.' });
  return el('ul', { className: `passagens${comboio ? ' comprida' : ''}` }, ...l.map((x) => {
    const placa = el('b', { className: 'placa', textContent: x.nome });
    placa.style.setProperty('--cor', x.cor); placa.style.setProperty('--letra', tinta(x.cor));
    return el('li', {}, placa, el('span', {}, x.destino, el('small', { textContent: `Horário, ${x.hora}` })), el('strong', { textContent: x.min < 1 ? 'a chegar' : `${x.min} min` }));
  }));
}
/** Vai buscar os horários dos favoritos, para lá estarem quando a rede faltar. Uma vez por dia chega. */
export async function guardarHorarios(sitios) {
  const hoje = relogio().dia;
  let feitos = {};
  try { feitos = JSON.parse(localStorage.getItem('vaivem:horarios')) ?? {}; } catch { /* recomeça */ }
  for (const s of sitios.filter((x) => /^(paragem|estacao|gare)\//.test(x) && feitos[x] !== hoje).slice(0, 40)) {
    try { if ((await fetch(`/api/horario/${s}`)).ok) feitos[s] = hoje; } catch { return; }
  }
  try { localStorage.setItem('vaivem:horarios', JSON.stringify(feitos)); } catch { /* sem espaço: volta a pedir amanhã */ }
}
