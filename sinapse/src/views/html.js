const trocas = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (texto) => String(texto).replace(/[&<>"']/g, (c) => trocas[c]);
export const jsonSeguro = (dados) => JSON.stringify(dados).replace(/</g, '\\u003c');

export function imagem(ficheiro, alt, { sizes, ansiosa = false, classe = '' }) {
  const src = (l) => `/img/${ficheiro}-${l}.webp`;
  return `<img${classe ? ` class="${classe}"` : ''} src="${src(960)}" srcset="${[480, 960, 1300].map((l) => `${src(l)} ${l}w`).join(', ')}" sizes="${sizes}" width="1300" height="812" alt="${esc(alt)}"${ansiosa ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;
}
