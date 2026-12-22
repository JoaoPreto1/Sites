// Dias guardados como texto "2026-12-14", sempre no calendário de Lisboa
import { FECHADO, HORARIO } from '../config/site.js';

export const hojeIso = (now = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon' }).format(now);
export const horaAgora = (now = new Date()) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Lisbon', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(now);

const data = (iso) => new Date(`${iso.slice(0, 10)}T00:00:00Z`);
export const diaSemana = (iso) => data(iso).getUTCDay();

export function somarDias(iso, n) {
  const d = data(iso);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

const formato = (opcoes) => {
  const f = new Intl.DateTimeFormat('pt-PT', { timeZone: 'UTC', ...opcoes });
  return (iso) => f.format(data(iso));
};
export const diaNome = formato({ weekday: 'long' });
export const diaMes = formato({ day: 'numeric', month: 'long' });
export const diaCompleto = (iso) => `${diaNome(iso)}, ${diaMes(iso)}`;

export const horario = (iso) => (FECHADO.includes(iso.slice(5, 10)) ? null : (HORARIO[diaSemana(iso)] ?? null));

// Os próximos n dias em que a sala abre, a contar de hoje (hoje conta até à hora de fecho)
export function proximasNoites(n, desde = hojeIso()) {
  const lista = [];
  for (let d = desde; lista.length < n; d = somarDias(d, 1)) {
    const h = horario(d);
    if (!h) continue;
    if (d === hojeIso() && h[1] !== '00:00' && horaAgora() >= h[1]) continue;
    lista.push({ dia: d, abre: h[0], fecha: h[1] });
  }
  return lista;
}

export function proximaSexta(desde) {
  let d = desde;
  while (diaSemana(d) !== 5 || !horario(d)) d = somarDias(d, 1);
  return d;
}
export function ultimaSexta(desde) {
  let d = desde;
  while (diaSemana(d) !== 5 || !horario(d)) d = somarDias(d, -1);
  return d;
}
