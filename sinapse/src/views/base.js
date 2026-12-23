import { env } from '../config/env.js';
import { pessoa } from '../config/pessoa.js';
import { esc, jsonSeguro } from './html.js';

export function pagina({ titulo, descricao, caminho, modo, lugar, conteudo, jsonLd, preload = '', noindex = false, cena = true }) {
  const url = env.siteUrl + caminho;
  const outro = modo === 'fios' ? 'vidro' : 'fios';
  return `<!doctype html>
<html lang="pt-PT">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descricao)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${esc(url)}">`}
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_PT">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descricao)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${env.siteUrl}/img/partilha.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="${modo === 'fios' ? '#000000' : '#ffc21a'}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
${preload}
<link rel="stylesheet" href="/css/sinapse.css">
${jsonLd ? `<script type="application/ld+json">${jsonSeguro(jsonLd)}</script>` : ''}
<script type="module" src="/js/${cena ? 'inicio' : 'lista'}.js"></script>
</head>
<body data-modo="${modo}" data-lugar="${lugar}">
<a class="saltar" href="#conteudo">Saltar para o conteúdo</a>
${cena ? '<canvas id="tela" aria-hidden="true"></canvas>' : ''}
<header class="topo">
  <a class="marca tinta" href="/">${esc(pessoa.nome)}</a>
  <nav class="menu tinta" aria-label="Principal"><a href="/projetos"${lugar === 'lista' ? ' aria-current="page"' : ''}><span>Todos os </span>projetos</a><a href="/sobre"${lugar === 'cerebelo' ? ' aria-current="page"' : ''}>Sobre<span> mim</span></a></nav>
  <button class="trocar tinta" id="trocar" type="button"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" class="aro"/><path class="metade" d="M12 1.5a10.5 10.5 0 0 1 0 21z"/><path class="riscos" d="M3 9.5h9M1.8 13h10.2M4 16.5h8M5.5 6h6.5"/></svg><span><span class="ver-em">Ver em </span><span id="outro-modo">${outro}</span></span></button>
</header>
<main id="conteudo" tabindex="-1">
${conteudo}
</main>
</body>
</html>`;
}
