import { SITE } from '../config/site.js';
import { renderHead } from '../seo/head.js';

export const VERSAO = Date.now().toString(36);
const NAV = [['/#planta', 'Planta'], ['/#mover', 'Como te moves'], ['/sites', 'Todos os sites'], ['/creditos', 'Créditos']];

export function documento({ page, path, corpo, scripts = [], head = '', classe = '' }) {
  const aqui = (h) => (h === path ? ' aria-current="page"' : '');
  return `<!doctype html>
<html lang="pt-PT" data-sitio="${SITE.slug}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  ${renderHead({ ...page, path })}
  <meta name="theme-color" content="${SITE.cor}">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/fonts/newsreader.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/schibsted.woff2" as="font" type="font/woff2" crossorigin>
  ${head}
  <link rel="stylesheet" href="/css/site.css?v=${VERSAO}">
</head>
<body class="${classe}">
  <a class="saltar" href="#conteudo">Saltar para o conteúdo</a>
  <header class="topo">
    <a class="marca" href="/">${SITE.nome}</a>
    <nav aria-label="Principal">${NAV.map(([h, t]) => `<a href="${h}"${aqui(h)}>${t}</a>`).join('')}</nav>
  </header>
  <main id="conteudo" tabindex="-1">
${corpo}
  </main>
  <footer class="rodape">
    <p>${SITE.nome}, de João Preto. Quase todos os negócios destes sites são inventados.</p>
    <nav aria-label="Rodapé"><a href="/creditos">Créditos</a><a href="/privacidade">Privacidade</a><a href="/atelier">Atelier</a><a href="https://github.com/JoaoPreto1/Sites/tree/main/${SITE.slug}">Código no GitHub</a></nav>
  </footer>
  ${scripts.map((s) => `<script type="module" src="/js/${s}.js?v=${VERSAO}"></script>`).join('\n  ')}
</body>
</html>`;
}
