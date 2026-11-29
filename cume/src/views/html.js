import { BIG_PHOTOS, PHOTO_ALT } from '../config/site.js';

export const esc = (value = '') =>
  String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const initialData = (data) =>
  `<script type="application/json" id="initial-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

export const euros = (n) => `${Number(n).toLocaleString('pt-PT')} €`;
export const metres = (n) => `${Number(n).toLocaleString('pt-PT')} m`;

export const widthsOf = (name) => (BIG_PHOTOS.includes(name) ? [480, 800, 1200, 1920] : [480, 800, 1200]);
export const srcsetOf = (name) => widthsOf(name).map((w) => `/img/fotos/${name}-${w}.webp ${w}w`).join(', ');

// Fotografia em webp, recortada a 3:2, com várias larguras e medidas reservadas
export function photo(name, { sizes = '(max-width: 760px) 100vw, 50vw', eager = false, cls = '', alt } = {}) {
  return `<img${cls ? ` class="${cls}"` : ''} src="/img/fotos/${name}-800.webp" srcset="${srcsetOf(name)}" sizes="${sizes}" width="1200" height="800" alt="${esc(alt ?? PHOTO_ALT[name] ?? '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

export const preloadPhoto = (name, sizes = '100vw') => ({ href: `/img/fotos/${name}-800.webp`, srcset: srcsetOf(name), sizes });

const STATUS = {
  aberta: ['Aberta', 'ab'],
  garantida: ['Garantida', 'ok'],
  esgotada: ['Esgotada', 'off'],
  adiada: ['Adiada', 'warn'],
  cancelada: ['Cancelada', 'off'],
  passada: ['Já foi', 'off'],
};
export const statusBadge = (s) => `<span class="selo selo--${STATUS[s][1]}">${STATUS[s][0]}</span>`;
export const seats = (d) => (d.free === 0 ? 'Sem lugares' : `${d.free} ${d.free === 1 ? 'lugar' : 'lugares'}`);

export const levelDots = (n) => `<span class="niv" role="img" aria-label="Nível ${n} de 4">${[1, 2, 3, 4].map((i) => `<i${i <= n ? ' class="on"' : ''}></i>`).join('')}</span>`;

export const pageHead = ({ kicker, title, lead = '', crumbs = [], photo: ph, dark = true }) => `<section class="topo${ph ? ' topo--foto' : ''}${dark ? '' : ' topo--claro'}">
  ${ph ? `<div class="topo__f">${photo(ph, { sizes: '100vw', eager: true })}</div>` : ''}
  <div class="topo__tx">
    <nav class="migalhas" aria-label="Caminho"><a href="/">Início</a>${crumbs.map(([l, href]) => `<span aria-hidden="true">/</span>${href ? `<a href="${href}">${esc(l)}</a>` : `<span aria-current="page">${esc(l)}</span>`}`).join('')}</nav>
    <p class="mono">${esc(kicker)}</p>
    <h1>${title}</h1>
    ${lead ? `<p class="topo__lead">${lead}</p>` : ''}
  </div>
</section>`;
