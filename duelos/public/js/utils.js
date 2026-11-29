export const esc = (value = '') =>
  String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const num = (n) => Number(n).toLocaleString('pt-PT');
export const euros = (n) => `${num(n)} €`;
export const pct = (n) => `${String(n).replace('.', ',')}%`;

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const partes = (iso) =>
  Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Lisbon', day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date(iso))
      .map((p) => [p.type, p.value]),
  );
export const quando = (iso) => {
  const p = partes(iso);
  return `${p.day} ${MESES[p.month - 1]} ${p.year}, ${p.hour}:${p.minute}`;
};
export const hora = (iso) => {
  const p = partes(iso);
  return `${p.hour}:${p.minute}`;
};

// "há 3 min", "há 2 h"
export function ha(iso) {
  const s = Math.max(0, Math.round((Date.now() - Date.parse(iso)) / 1000));
  if (s < 60) return `há ${s} s`;
  if (s < 3600) return `há ${Math.round(s / 60)} min`;
  if (s < 86400) return `há ${Math.round(s / 3600)} h`;
  const d = Math.round(s / 86400);
  return `há ${d} ${d === 1 ? 'dia' : 'dias'}`;
}

// Conta de um número até outro, devagar (sem animação para quem a desligou)
export function contar(el, ate, ms = 700) {
  const de = Number(el.dataset.valor ?? String(el.textContent).replace(/\D/g, '')) || 0;
  el.dataset.valor = ate;
  if (de === ate || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = num(ate);
    return;
  }
  const t0 = performance.now();
  const passo = (t) => {
    const f = Math.min(1, (t - t0) / ms);
    el.textContent = num(Math.round(de + (ate - de) * (1 - Math.pow(1 - f, 3))));
    if (f < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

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

// Valor de um <input type="datetime-local"> (hora deste aparelho) em ISO com fuso
export const localParaIso = (v) => (v ? new Date(v).toISOString() : '');

export const storage = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {}
  },
};
