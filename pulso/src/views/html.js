export const esc = (value = '') =>
  String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const initialData = (data) =>
  `<script type="application/json" id="initial-data">${JSON.stringify(data).replace(/</g, '\u003c')}</script>`;

// Imagem da wger, servida por nós em webp 4:3 (320 e 640 px) com as medidas reservadas
export function wgerImg(id, alt, { sizes = '(max-width: 700px) 50vw, 240px', eager = false, cls = 'ex-img' } = {}) {
  if (!id) return `<span class="${cls} ex-img--vazia" aria-hidden="true"><svg viewBox="0 0 34 20"><path d="M0 10h8l3-8 5 16 4-12 3 4h11" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg></span>`;
  return `<img class="${cls}" src="/img/wger/${id}-320.webp" srcset="/img/wger/${id}-320.webp 320w, /img/wger/${id}-640.webp 640w" sizes="${sizes}" width="640" height="480" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

export const licenca = (l) => (l ? `<a href="${esc(l.url)}" rel="license noopener" target="_blank">${esc(l.name)}</a>, ${esc(l.author)}` : '');

export const pageHead = ({ kicker, title, lead = '', crumbs = [] }) => `<section class="topo">
  <nav class="migalhas" aria-label="Caminho"><a href="/">Início</a>${crumbs.map(([l, href]) => `<span aria-hidden="true">/</span>${href ? `<a href="${href}">${esc(l)}</a>` : `<span aria-current="page">${esc(l)}</span>`}`).join('')}</nav>
  <p class="k">${esc(kicker)}</p>
  <h1>${title}</h1>
  ${lead ? `<p class="topo__lead">${lead}</p>` : ''}
</section>`;
