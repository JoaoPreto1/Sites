export const esc = (value = '') =>
  String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const DIAS = ['', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
export const DIAS_C = ['', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const SEMANA = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const asDate = (iso) => new Date(`${iso.slice(0, 10)}T12:00:00Z`);

export const todayISO = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
export const addDays = (iso, n) => {
  const d = asDate(iso);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
export const weekday = (iso) => ((asDate(iso).getUTCDay() + 6) % 7) + 1;
export const dayLong = (iso) => {
  const d = asDate(iso);
  return `${SEMANA[d.getUTCDay()]}, ${d.getUTCDate()} de ${MESES[d.getUTCMonth()]}`;
};
export const dayShort = (iso) => {
  const d = asDate(iso);
  return `${d.getUTCDate()} ${MESES[d.getUTCMonth()]}`;
};
// Metas de uma semana (as mesmas regras do servidor: src/services/plan.service.js).
// r é a entrada do "ritmo" da semana: { tipo: adaptacao | normal | leve, degrau, travada }
export const alvoNaSemana = (it, r) => it.alvo + (r?.degrau ?? 0) * (it.passo ?? 0);
export const seriesNaSemana = (it, r) => (it.passo && r?.tipo && r.tipo !== 'normal' ? Math.max(Math.min(2, it.series), it.series - 1) : it.series);
// Sem registos (pré-visualização, cópia antiga): sobe um degrau em cada semana normal
export function ritmoPadrao(semanas) {
  let degrau = 0;
  return Array.from({ length: semanas }, (_, i) => {
    const s = i + 1;
    const tipo = s === 1 ? 'adaptacao' : s % 4 === 0 && s < semanas ? 'leve' : 'normal';
    if (tipo === 'normal' && s > 1) degrau++;
    return { semana: s, tipo, degrau, travada: null };
  });
}
export const fmtAlvo = (it, alvo = it.alvo) => (it.unidade === 's' ? `${alvo} s` : `${alvo}`);
export const nf = (n) => Number(n).toLocaleString('pt-PT');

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

// Imagem da wger servida por nós (igual à do servidor)
export const wgerImg = (id, alt = '', sizes = '120px') =>
  id
    ? `<img class="ex-img" src="/img/wger/${id}-320.webp" srcset="/img/wger/${id}-320.webp 320w, /img/wger/${id}-640.webp 640w" sizes="${sizes}" width="640" height="480" alt="${esc(alt)}" loading="lazy" decoding="async">`
    : '<span class="ex-img ex-img--vazia" aria-hidden="true"><svg viewBox="0 0 34 20"><path d="M0 10h8l3-8 5 16 4-12 3 4h11" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg></span>';

export const supportsWebGL = () => {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
};

export const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
