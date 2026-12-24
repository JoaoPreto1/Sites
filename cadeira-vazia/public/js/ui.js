export const $ = (id) => document.getElementById(id);
export const esc = (v = '') => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const DIAS = ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'];
export const minDia = (dt) => Number(dt.slice(11, 13)) * 60 + Number(dt.slice(14, 16));
export const horaDe = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

let fecha;
export function dizer(texto, mau = false) {
  const p = $('mensagem');
  if (!p) return;
  p.textContent = texto;
  p.classList.toggle('mau', mau);
  p.hidden = false;
  clearTimeout(fecha);
  fecha = setTimeout(() => (p.hidden = true), 7000);
}
for (const d of document.querySelectorAll('dialog')) {
  d.querySelector('[data-fechar]').addEventListener('click', () => d.close());
  d.addEventListener('click', (e) => e.target === d && d.close());
}
export function falta(iso) {
  const s = Math.max(0, Math.ceil((Date.parse(iso) - Date.now()) / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
const FIM = { recusada: 'não podia', expirou: 'não respondeu a tempo', aceite: 'aceitou', cancelada: 'saiu da lista', enviada: 'a responder' };
export const historia = (t) => t.map((o) => `${esc(o.nome)} ${FIM[o.estado]}`).join(', ');
