export const esc = (value = '') =>
  String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const DAYS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const asDate = (iso) => new Date(`${iso}T12:00:00Z`);

export const day = (iso) => {
  const d = asDate(iso);
  return `${DAYS[d.getUTCDay()]}, ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
};
export const euros = (n) => `${Number(n).toLocaleString('pt-PT')} €`;
export const todayIso = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon' }).format(new Date());
export const addDays = (iso, n) => new Date(asDate(iso).getTime() + n * 86400000).toISOString().slice(0, 10);

export const STATUS = { confirmada: 'Confirmada', pendente: 'Sinal por pagar', cancelada: 'Cancelada', concluida: 'Concluída', aberta: 'Aberta', garantida: 'Garantida', esgotada: 'Esgotada', adiada: 'Adiada', passada: 'Já foi' };
const TONE = { confirmada: 'ok', garantida: 'ok', concluida: 'ab', aberta: 'ab', pendente: 'warn', adiada: 'warn', cancelada: 'off', esgotada: 'off', passada: 'off' };
export const badge = (status) => `<span class="selo selo--${TONE[status] ?? 'ab'}">${esc(STATUS[status] ?? status)}</span>`;

const TICKET_NAMES = { adulto: ['adulto', 'adultos'], crianca: ['criança', 'crianças'], senior: ['sénior', 'seniores'] };
export const ticketText = (tickets) =>
  Object.entries(tickets)
    .filter(([, n]) => n > 0)
    .map(([k, n]) => `${n} ${TICKET_NAMES[k][n === 1 ? 0 : 1]}`)
    .join(', ') || 'Nenhum';

export function announce(msg) {
  const live = document.getElementById('live');
  if (!live) return;
  live.textContent = '';
  setTimeout(() => (live.textContent = msg), 50);
}

let toastTimer;
export function toast(msg, { erro = false } = {}) {
  document.querySelector('.toast')?.remove();
  const el = document.createElement('p');
  el.className = `toast${erro ? ' toast--erro' : ''}`;
  el.setAttribute('role', 'status');
  el.textContent = msg;
  document.body.append(el);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.remove(), 4500);
}

export const formData = (form) => Object.fromEntries(new FormData(form).entries());

const MONTHS_LONG = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
export const dayMonth = (iso) => { const d = new Date(`${iso}T12:00:00Z`); return `${d.getUTCDate()} ${MONTHS_LONG[d.getUTCMonth()].slice(0, 3)}`; };
