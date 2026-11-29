import { SITE } from '../config/site.js';
import { renderHead } from '../seo/head.js';

export const VERSION = Date.now().toString(36);

export const NAV = [
  ['/sessoes', 'Sessões'],
  ['/ceu', 'O céu hoje'],
  ['/observatorio', 'Observatório'],
  ['/escolas', 'Escolas'],
  ['/visitar', 'Visitar'],
];

const current = (path, href) => (path === href || path.startsWith(`${href}/`) ? ' aria-current="page"' : '');

function header(path) {
  return `<header class="cab">
  <a class="cab__logo" href="/" aria-label="${SITE.name}, página inicial"><i aria-hidden="true"></i>${SITE.name}</a>
  <nav class="cab__nav" aria-label="Principal">${NAV.map(([href, label]) => `<a href="${href}"${current(path, href)}>${label}</a>`).join('')}</nav>
  <div class="cab__dir">
    <a class="cab__conta" href="/entrar" data-account>Entrar</a>
    <a class="cab__bt" href="/sessoes">Bilhetes</a>
    <button class="cab__menu" type="button" aria-expanded="false" aria-controls="menu" data-abrir-menu><span>Menu</span></button>
  </div>
</header>
<div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu" hidden>
  <div class="menu__topo"><a class="cab__logo" href="/"><i aria-hidden="true"></i>${SITE.name}</a><button class="cab__menu" type="button" data-fechar-menu><span>Fechar</span></button></div>
  <ol class="menu__lista">${[['/', 'Início'], ...NAV].map(([href, label], i) => `<li><a href="${href}"${href === '/' ? (path === '/' ? ' aria-current="page"' : '') : current(path, href)}><span>0${i + 1}</span>${label}</a></li>`).join('')}</ol>
  <div class="menu__pe"><a href="/entrar" data-account>Entrar</a><span>${SITE.lat} ${SITE.lon}</span></div>
</div>`;
}

function footer() {
  return `<footer class="rod">
  <div class="rod__t">
    <p class="rod__big">Olha<br>para cima.</p>
    <div><h2 class="num">Visitar</h2><ul><li><a href="/sessoes">Sessões</a></li><li><a href="/visitar">Horário e preços</a></li><li><a href="/visitar#chegar">Como chegar</a></li><li><a href="/entrar" data-account>A minha conta</a></li></ul></div>
    <div><h2 class="num">O céu</h2><ul><li><a href="/ceu">O céu hoje</a></li><li><a href="/observatorio">Observatório</a></li><li><a href="/escolas">Escolas</a></li></ul></div>
    <div><h2 class="num">Contacto</h2><p>${SITE.street}<br>${SITE.postal}<br><a href="mailto:${SITE.email}">${SITE.email}</a></p></div>
  </div>
  <div class="rod__b"><span class="num">${SITE.lat} ${SITE.lon}</span><span>Planetário fictício, criado para demonstração: nomes, sessões e preços são inventados. As imagens do espaço são desenhadas pelo próprio site.</span></div>
</footer>`;
}

export function documentHtml({ page, body, path, scripts = [], data = '', bodyClass = '', preload = [] }) {
  return `<!doctype html>
<html lang="pt-PT">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${renderHead({ ...page, path: page.path ?? path })}
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/jetbrains-mono.woff2" as="font" type="font/woff2" crossorigin>
  ${preload.map((p) => `<link rel="preload" as="image" href="${p.href}"${p.srcset ? ` imagesrcset="${p.srcset}" imagesizes="${p.sizes}"` : ''} fetchpriority="high">`).join('\n  ')}
  <link rel="stylesheet" href="/css/app.css?v=${VERSION}">
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
  <a class="saltar" href="#conteudo">Saltar para o conteúdo</a>
  ${header(path)}
  <main id="conteudo">
${body}
  </main>
  ${footer()}
  <div class="sr" id="live" aria-live="polite"></div>
  ${data}
  <script type="module" src="/js/site.js?v=${VERSION}"></script>
  ${scripts.map((s) => `<script type="module" src="/js/pages/${s}.js?v=${VERSION}"></script>`).join('\n  ')}
</body>
</html>`;
}
