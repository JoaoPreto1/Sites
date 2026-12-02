// Datas como texto AAAA-MM-DD e horas HH:MM, sempre no fuso de Lisboa
const DAY = 24 * 60 * 60 * 1000;
const WEEKDAYS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const SHORT_DAYS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

const lisbon = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });

// "Agora" em Lisboa, como texto comparável: 2026-11-29T21:05
export function nowLocal(date = new Date()) {
  const p = Object.fromEntries(lisbon.formatToParts(date).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}
export const today = () => nowLocal().slice(0, 10);

const asDate = (iso) => new Date(`${iso}T12:00:00Z`);
export const addDays = (iso, n) => new Date(asDate(iso).getTime() + n * DAY).toISOString().slice(0, 10);
export const daysBetween = (from, to) => Math.round((asDate(to) - asDate(from)) / DAY);
export const weekday = (iso) => asDate(iso).getUTCDay();
export const isIsoDay = (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(asDate(v).getTime()) && asDate(v).toISOString().startsWith(v);

// Minutos que faltam entre agora (Lisboa) e um dia + hora locais
export function minutesUntil(iso, time, now = nowLocal()) {
  const toMin = (d, t) => daysBetween('2000-01-01', d) * 1440 + Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
  return toMin(iso, time) - toMin(now.slice(0, 10), now.slice(11, 16));
}

export const dayShort = (iso) => {
  const d = asDate(iso);
  return `${SHORT_DAYS[d.getUTCDay()]}, ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()].slice(0, 3)}`;
};
export const dayLong = (iso) => {
  const d = asDate(iso);
  return `${WEEKDAYS[d.getUTCDay()]}, ${d.getUTCDate()} de ${MONTHS[d.getUTCMonth()]}`;
};
export const dayTab = (iso) => {
  const d = asDate(iso);
  return { wd: SHORT_DAYS[d.getUTCDay()].toUpperCase(), n: String(d.getUTCDate()).padStart(2, '0'), month: MONTHS[d.getUTCMonth()].slice(0, 3) };
};
export const monthName = (iso) => MONTHS[asDate(iso).getUTCMonth()];

export function seasonOf(iso) {
  const m = asDate(iso).getUTCMonth() + 1;
  const d = asDate(iso).getUTCDate();
  const md = m * 100 + d;
  if (md >= 1221 || md < 320) return 'inverno';
  if (md < 621) return 'primavera';
  if (md < 923) return 'verao';
  return 'outono';
}

export const monthLabel = (iso) => `${MONTHS[asDate(iso).getUTCMonth()]} ${iso.slice(0, 4)}`;
export const dayMonth = (iso) => {
  const d = asDate(iso);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()].slice(0, 3)}`;
};
export const yearsBetween = (birth, on) => {
  const [y1, m1, d1] = birth.split('-').map(Number);
  const [y2, m2, d2] = on.split('-').map(Number);
  return y2 - y1 - (m2 < m1 || (m2 === m1 && d2 < d1) ? 1 : 0);
};
