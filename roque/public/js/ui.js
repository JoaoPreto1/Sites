export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
export const esc = (v = '') => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function anunciar(texto) {
  const live = document.getElementById('live');
  live.textContent = '';
  setTimeout(() => (live.textContent = texto), 60);
}

const formato = (o) => new Intl.DateTimeFormat('pt-PT', { timeZone: 'UTC', ...o });
const longo = formato({ weekday: 'long', day: 'numeric', month: 'long' });
export const dia = (iso) => longo.format(new Date(`${iso.slice(0, 10)}T00:00:00Z`));
export const hora = (h) => h.replace(':', 'h');
export const pontos = (n) => (n % 1 ? `${Math.floor(n) || ''}½` : String(n));
export const sinal = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : '0');
export const dados = () => JSON.parse(document.getElementById('initial-data').textContent);
