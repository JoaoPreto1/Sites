// Pequenas ajudas partilhadas pelas páginas da app
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export const esc = (v = '') => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function anunciar(texto) {
  const live = document.getElementById('live');
  if (!live) return;
  live.textContent = '';
  setTimeout(() => (live.textContent = texto), 60);
}

export const EQUIPAS = { sala: 'Sala', cozinha: 'Cozinha', bar: 'Bar' };
const DIAS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const DIAS_C = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

const d = (iso) => new Date(`${iso.slice(0, 10)}T00:00:00Z`);
export const diaNome = (iso) => DIAS[d(iso).getUTCDay()];
export const diaCurto = (iso) => `${DIAS_C[d(iso).getUTCDay()]} ${d(iso).getUTCDate()}`;
export const dataCurta = (iso) => `${d(iso).getUTCDate()} ${MESES[d(iso).getUTCMonth()]}`;
export const hora = (dt) => dt.slice(11, 16);
export const intervalo = (t) => `${hora(t.inicio)}–${hora(t.fim)}`;
export const num = (n) => String(n).replace('.', ',');
export const euros = (n) => `${Math.round(n).toLocaleString('pt-PT')} €`;

export function somarDias(iso, n) {
  const x = d(iso);
  x.setUTCDate(x.getUTCDate() + n);
  return x.toISOString().slice(0, 10);
}

export const hojeIso = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon' }).format(new Date());

export function semanaTexto(segunda) {
  const fim = somarDias(segunda, 6);
  return `${dataCurta(segunda)} – ${dataCurta(fim)}`;
}

export const iniciais = (nome) => nome.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();

export function quandoFoi(isoTs) {
  const min = Math.round((Date.now() - Date.parse(isoTs)) / 60000);
  if (min < 1) return 'agora mesmo';
  if (min < 60) return `há ${min} min`;
  const h = Math.round(min / 60);
  if (h < 24) return `há ${h} h`;
  const dias = Math.round(h / 24);
  return dias === 1 ? 'ontem' : `há ${dias} dias`;
}

// A página de uma semana guarda-a no endereço (?semana=AAAA-MM-DD) para o botão voltar funcionar
export function semanaDoEndereco() {
  const s = new URLSearchParams(location.search).get('semana');
  return s && /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : hojeIso();
}
export function guardarNoEndereco(chave, valor) {
  const url = new URL(location.href);
  url.searchParams.set(chave, valor);
  history.replaceState(null, '', url);
}
