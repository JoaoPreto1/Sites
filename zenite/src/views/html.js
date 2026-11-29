export const esc = (value = '') =>
  String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const initialData = (data) =>
  `<script type="application/json" id="initial-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

export const euros = (n) => `${Number(n).toLocaleString('pt-PT', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2 })} €`;

// Imagens do espaço desenhadas pelo próprio site (scripts/arte.mjs), em webp com três larguras, 4:3
export const ART_ALT = {
  saturno: 'Ilustração de Saturno com os anéis inclinados, iluminado de lado',
  andromeda: 'Ilustração de uma galáxia em espiral vista de lado, com o núcleo amarelado',
  lua: 'Ilustração de crateras da Lua em luz rasante',
  nebulosa: 'Ilustração de uma nebulosa em tons de laranja e azul com estrelas novas',
  estrelas: 'Ilustração de um céu estrelado com as linhas de uma constelação',
  telescopio: 'Ilustração de rastos de estrelas a rodar à volta da Estrela Polar',
  cupula: 'Ilustração do interior da cúpula com a grelha de projeção e estrelas',
};

export const srcsetOf = (name) => [480, 800, 1200].map((w) => `/img/arte/${name}-${w}.webp ${w}w`).join(', ');

export function art(name, { sizes = '(max-width: 760px) 100vw, 33vw', eager = false, cls = '', alt } = {}) {
  return `<img${cls ? ` class="${cls}"` : ''} src="/img/arte/${name}-800.webp" srcset="${srcsetOf(name)}" sizes="${sizes}" width="1200" height="900" alt="${esc(alt ?? ART_ALT[name] ?? '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

export const num = (n) => String(n).padStart(2, '0');

// Cabeçalho de página: número da secção, título grande e uma frase à direita, alinhados à grelha
export const pageHead = ({ n, label, title, lead = '', crumbs = [] }) => `<section class="pg-cab">
  <nav class="migalhas" aria-label="Caminho"><a href="/">Início</a>${crumbs.map(([l, href]) => `<span aria-hidden="true">/</span>${href ? `<a href="${href}">${esc(l)}</a>` : `<span aria-current="page">${esc(l)}</span>`}`).join('')}</nav>
  <p class="num v">${esc(n)} — ${esc(label)}</p>
  <h1>${title}</h1>
  ${lead ? `<p class="pg-cab__lead">${lead}</p>` : ''}
</section>`;

export const secHead = ({ n, label, title, lead = '', id }) => `<div class="sec-cab"${id ? ` id="${id}"` : ''}>
  <p class="num v">${esc(n)} — ${esc(label)}</p>
  <h2>${title}</h2>
  ${lead ? `<p>${lead}</p>` : ''}
</div>`;

// Barra de lotação: quanto da sala já está vendido
export const fillBar = (s) => {
  const pct = Math.round((s.sold / s.capacity) * 100);
  return `<span class="lot" role="img" aria-label="${s.free} de ${s.capacity} lugares livres"><i style="width:${pct}%"></i></span>`;
};

export const freeLabel = (s) => {
  if (s.status === 'cancelada') return 'Cancelada';
  if (s.past) return 'Já começou';
  if (s.free === 0) return 'Esgotada';
  return `${s.free} ${s.free === 1 ? 'lugar' : 'lugares'}`;
};
