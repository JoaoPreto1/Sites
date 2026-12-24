export const esc = (value = '') =>
  String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const dadosIniciais = (id, data) => `<script type="application/json" id="${id}">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

export const foto = (nome, alt, { sizes, w = 1280, h = 800, larguras = [480, 800, 1280], preguica = true, classe = '' } = {}) =>
  `<img${classe ? ` class="${classe}"` : ''} src="/img/${nome}-${larguras[1]}.webp" srcset="${larguras.map((l) => `/img/${nome}-${l}.webp ${l}w`).join(', ')}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${preguica ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"'}>`;
