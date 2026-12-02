export const esc = (value = '') =>
  String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const DAYS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const DAYS_LONG = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const asDate = (iso) => new Date(`${iso.slice(0, 10)}T12:00:00Z`);

export const day = (iso) => {
  const d = asDate(iso);
  return `${DAYS[d.getUTCDay()]}, ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
};
export const dayLong = (iso) => {
  const d = asDate(iso);
  return `${DAYS_LONG[d.getUTCDay()]}, ${d.getUTCDate()} de ${MONTHS[d.getUTCMonth()]}`;
};
export const euros = (n) => `${Number(n).toLocaleString('pt-PT')} €`;

export const initialData = () => {
  const el = document.getElementById('initial-data');
  return el ? JSON.parse(el.textContent) : {};
};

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

// Amostra de tecido em CSS, igual à do servidor
export const swatch = (f, cls = '') => `<span class="pano pano--${esc(f.fabricPattern ?? f.pattern)}${cls ? ` ${cls}` : ''}" style="--b:${esc(f.fabricBase ?? f.base)};--l:${esc(f.fabricLine ?? f.line)}" aria-hidden="true"></span>`;

export const supportsWebGL = () => {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
};
