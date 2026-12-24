// Datas e horas locais do negócio, guardadas como texto "2026-12-14" e "2026-12-14T18:00".
// As contas fazem-se em minutos UTC para não dependerem do fuso do servidor nem da mudança de hora.
export const pad = (n) => String(n).padStart(2, '0');

// Um relógio só, para os testes o poderem adiantar
export const relogio = { agora: () => new Date() };

export const isoDia = (d) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;

export function agoraLocal(now = relogio.agora()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Lisbon', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(now)
      .map((x) => [x.type, x.value]),
  );
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}

export const hojeIso = () => agoraLocal().slice(0, 10);

const diaDate = (iso) => new Date(`${iso.slice(0, 10)}T00:00:00Z`);

export function somarDias(iso, n) {
  const d = diaDate(iso);
  d.setUTCDate(d.getUTCDate() + n);
  return isoDia(d);
}

// 1 = segunda … 7 = domingo
export const diaSemana = (iso) => diaDate(iso).getUTCDay() || 7;

// "2026-12-14T18:00" para minutos desde 1970, e ao contrário
export const minutos = (dt) => Date.parse(`${dt}:00Z`) / 60000;
export function deMinutos(m) {
  const d = new Date(m * 60000);
  return `${isoDia(d)}T${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`;
}
export const duracao = (inicio, fim) => minutos(fim) - minutos(inicio);
export const hhmm = (dt) => dt.slice(11, 16);
export const doDia = (dt) => Number(dt.slice(11, 13)) * 60 + Number(dt.slice(14, 16));
export const horaDe = (min) => `${pad(Math.floor(min / 60))}:${pad(min % 60)}`;

const DIAS = ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado', 'domingo'];
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

// "hoje", "amanhã", "sexta" (na próxima semana) ou "sexta, 8 de janeiro"
export function diaTexto(iso) {
  const n = (diaDate(iso) - diaDate(hojeIso())) / 86400000;
  if (n === 0) return 'hoje';
  if (n === 1) return 'amanhã';
  const nome = DIAS[diaSemana(iso) - 1];
  return n > 1 && n < 7 ? nome : `${nome}, ${diaDate(iso).getUTCDate()} de ${MESES[diaDate(iso).getUTCMonth()]}`;
}
export const quando = (dt) => `${diaTexto(dt)} às ${hhmm(dt)}`;
