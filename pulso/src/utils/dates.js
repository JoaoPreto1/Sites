// Datas como texto AAAA-MM-DD no fuso de Lisboa, para o "hoje" não mudar à meia-noite UTC
const fmt = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon', year: 'numeric', month: '2-digit', day: '2-digit' });

export const todayISO = (now = new Date()) => fmt.format(now);

const asDate = (iso) => new Date(`${iso}T12:00:00Z`);
export const toISO = (d) => d.toISOString().slice(0, 10);

export const addDays = (iso, n) => {
  const d = asDate(iso);
  d.setUTCDate(d.getUTCDate() + n);
  return toISO(d);
};

// 1 = segunda … 7 = domingo
export const weekday = (iso) => ((asDate(iso).getUTCDay() + 6) % 7) + 1;

export const mondayOf = (iso) => addDays(iso, 1 - weekday(iso));

export const daysBetween = (a, b) => Math.round((asDate(b) - asDate(a)) / 86400000);

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const SEMANA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
export const shortDay = (iso) => {
  const d = asDate(iso);
  return `${SEMANA[d.getUTCDay()]}, ${d.getUTCDate()} ${MESES[d.getUTCMonth()]}`;
};
