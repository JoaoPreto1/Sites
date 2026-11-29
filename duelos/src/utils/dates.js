// Datas em hora de Lisboa, para os duelos fecharem à hora certa no verão e no inverno
const TZ = 'Europe/Lisbon';

const partes = (date) =>
  Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23', weekday: 'short' })
      .formatToParts(date)
      .filter((p) => p.type !== 'literal')
      .map((p) => [p.type, p.value]),
  );

// Diferença (em minutos) entre Lisboa e UTC num dado instante: 0 no inverno, 60 no verão
function desvio(date) {
  const p = partes(date);
  const comoUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
  return Math.round((comoUtc - date.getTime()) / 60000);
}

// Instante correspondente a um dia e hora de Lisboa
export function lisboa(isoDia, hora = 0, minuto = 0) {
  const [y, m, d] = isoDia.split('-').map(Number);
  const palpite = new Date(Date.UTC(y, m - 1, d, hora, minuto));
  return new Date(palpite.getTime() - desvio(palpite) * 60000);
}

export const hoje = (agora = new Date()) => {
  const p = partes(agora);
  return `${p.year}-${p.month}-${p.day}`;
};
export const horaLisboa = (agora = new Date()) => +partes(agora).hour;

export const somarDias = (isoDia, n) => {
  const d = new Date(`${isoDia}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

// Domingo desta semana (ou hoje, se for domingo)
export const domingo = (isoDia = hoje()) => {
  const dia = new Date(`${isoDia}T12:00:00Z`).getUTCDay();
  return somarDias(isoDia, dia === 0 ? 0 : 7 - dia);
};

const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

export function dataLonga(iso) {
  const p = partes(new Date(iso));
  const dia = new Date(Date.UTC(+p.year, +p.month - 1, +p.day)).getUTCDay();
  return `${DIAS[dia]}, ${+p.day} de ${MESES[+p.month - 1]} às ${p.hour}h${p.minute === '00' ? '' : p.minute}`;
}

export function dataCurta(iso) {
  const p = partes(new Date(iso));
  return `${+p.day} ${MESES[+p.month - 1].slice(0, 3)} ${p.year}`;
}
