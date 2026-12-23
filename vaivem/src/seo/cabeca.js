import { env } from '../config/env.js';

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export { esc };

export function cabeca({ titulo, descricao, caminho, dados, ingles }) {
  const pt = env.siteUrl + caminho, en = `${env.siteUrl}/en${caminho === '/' ? '' : caminho}`, url = ingles ? en : pt;
  return `<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descricao)}">
<link rel="canonical" href="${esc(url)}">
<link rel="alternate" hreflang="pt" href="${esc(pt)}">
<link rel="alternate" hreflang="en" href="${esc(en)}">
<link rel="alternate" hreflang="x-default" href="${esc(pt)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="${ingles ? 'en_GB' : 'pt_PT'}">
<meta property="og:site_name" content="Vaivém">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descricao)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${env.siteUrl}/img/partilha.jpg">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(dados).replace(/</g, '\\u003c')}</script>`;
}
