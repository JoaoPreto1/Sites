import { BIG_PHOTOS, PATTERNS, PHOTO_ALT, SEASONS } from '../config/site.js';

export const esc = (value = '') =>
  String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const initialData = (data) =>
  `<script type="application/json" id="initial-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

export const euros = (n) => `${Number(n).toLocaleString('pt-PT')} €`;
export const metres = (n) => `${Number(n).toLocaleString('pt-PT', { maximumFractionDigits: 1 })} m`;

export const widthsOf = (name) => (BIG_PHOTOS.includes(name) ? [480, 800, 1200, 1920] : [480, 800, 1200]);
export const srcsetOf = (name) => widthsOf(name).map((w) => `/img/fotos/${name}-${w}.webp ${w}w`).join(', ');

// Fotografia em webp, recortada a 3:2, com várias larguras e medidas reservadas
export function photo(name, { sizes = '(max-width: 760px) 100vw, 50vw', eager = false, cls = '', alt } = {}) {
  return `<img${cls ? ` class="${cls}"` : ''} src="/img/fotos/${name}-800.webp" srcset="${srcsetOf(name)}" sizes="${sizes}" width="1200" height="800" alt="${esc(alt ?? PHOTO_ALT[name] ?? '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

export const preloadPhoto = (name, sizes = '100vw') => ({ href: `/img/fotos/${name}-800.webp`, srcset: srcsetOf(name), sizes });

// Amostra de tecido desenhada em CSS: as cores vêm do tecido, o padrão da classe
export const swatch = (f, cls = '') => `<span class="pano pano--${f.pattern}${cls ? ` ${cls}` : ''}" style="--b:${f.base};--l:${f.line}" aria-hidden="true"></span>`;

export const fabricMeta = (f) => `${PATTERNS[f.pattern]} · ${f.weight} g/m · ${SEASONS[f.season]}`;

// Poucos metros: menos do que um fato de três peças
export const stockNote = (f) => (f.metres < 3.2 ? `<span class="selo selo--aviso">Últimos ${esc(metres(f.metres))}</span>` : '');

export const pageHead = ({ kicker, title, lead = '', crumbs = [] }) => `<section class="topo">
  <div class="topo__tx">
    <nav class="migalhas" aria-label="Caminho"><a href="/">Início</a>${crumbs.map(([l, href]) => `<span aria-hidden="true">/</span>${href ? `<a href="${href}">${esc(l)}</a>` : `<span aria-current="page">${esc(l)}</span>`}`).join('')}</nav>
    <p class="mono">${esc(kicker)}</p>
    <h1>${title}</h1>
    ${lead ? `<p class="topo__lead">${lead}</p>` : ''}
  </div>
  <div class="regua" aria-hidden="true"></div>
</section>`;
