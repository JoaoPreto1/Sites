// Datas e horas locais do restaurante, guardadas como texto "2026-12-14" e "2026-12-14T18:00".
// As contas fazem-se em minutos UTC para não dependerem do fuso do servidor nem da mudança de hora.

export const pad = (n) => String(n).padStart(2, '0');

export const isoDia = (d) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;

export function hojeIso(now = new Date()) {
  // o dia de hoje em Lisboa
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon' }).format(now);
}

export function agoraLocal(now = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Lisbon', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(now).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}

export const diaDate = (iso) => new Date(`${iso.slice(0, 10)}T00:00:00Z`);

export function somarDias(iso, n) {
  const d = diaDate(iso);
  d.setUTCDate(d.getUTCDate() + n);
  return isoDia(d);
}

// Segunda-feira da semana do dia dado
export function inicioSemana(iso) {
  const dow = (diaDate(iso).getUTCDay() + 6) % 7;
  return somarDias(iso, -dow);
}

export const diasDaSemana = (segunda) => Array.from({ length: 7 }, (_, i) => somarDias(segunda, i));

// "2026-12-14T18:00" para minutos desde 1970
export const minutos = (dt) => Date.parse(`${dt}:00Z`) / 60000;

export function deMinutos(m) {
  const d = new Date(m * 60000);
  return `${isoDia(d)}T${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`;
}

export const duracao = (inicio, fim) => minutos(fim) - minutos(inicio);

// Um turno "18:00 às 02:00" acaba no dia seguinte
export function turnoDeHoras(dia, horaInicio, horaFim) {
  const inicio = `${dia}T${horaInicio}`;
  let fim = `${dia}T${horaFim}`;
  if (minutos(fim) <= minutos(inicio)) fim = `${somarDias(dia, 1)}T${horaFim}`;
  return { inicio, fim };
}

// Minutos de um intervalo que caem no período noturno (22h às 7h)
export function minutosNoturnos(inicio, fim, de = 22, ate = 7) {
  let total = 0;
  const a = minutos(inicio);
  const b = minutos(fim);
  let dia = somarDias(inicio.slice(0, 10), -1);
  while (minutos(`${dia}T00:00`) < b) {
    const n0 = minutos(`${dia}T${pad(de)}:00`);
    const n1 = minutos(`${somarDias(dia, 1)}T${pad(ate)}:00`);
    total += Math.max(0, Math.min(b, n1) - Math.max(a, n0));
    dia = somarDias(dia, 1);
  }
  return total;
}

export const horas = (min) => Math.round((min / 60) * 10) / 10;

export const hhmm = (dt) => dt.slice(11, 16);
