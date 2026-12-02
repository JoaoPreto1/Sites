import { FABRICS, SITE } from '../config/site.js';
import { renderHead } from '../seo/head.js';

export const VERSION = Date.now().toString(36);

export const NAV = [
  ['/tecidos', 'Tecidos'],
  ['/desenhar', 'Desenhar'],
  ['/como-funciona', 'Como funciona'],
];

const current = (path, href) => (path === href || path.startsWith(`${href}/`) ? ' aria-current="page"' : '');
const LOGO = '<span class="logo" aria-hidden="true">LINHA</span>';

function header(path) {
  return `<header class="cab" data-cab>
  <nav class="cab__nav" aria-label="Principal">${NAV.map(([href, label]) => `<a href="${href}"${current(path, href)}>${label}</a>`).join('')}</nav>
  <a class="cab__logo" href="/" aria-label="${SITE.name}, página inicial">${LOGO}</a>
  <div class="cab__dir">
    <a class="cab__conta" href="/entrar" data-account>Entrar</a>
    <a class="cab__bt" href="/marcar">Marcar prova</a>
    <button class="cab__menu" type="button" aria-expanded="false" aria-controls="menu" data-abrir-menu>Menu</button>
  </div>
</header>
<div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu" hidden>
  <div class="menu__topo"><a class="cab__logo" href="/" aria-label="${SITE.name}, página inicial">${LOGO}</a><button class="cab__menu" type="button" data-fechar-menu>Fechar</button></div>
  <ol class="menu__lista">${[['/', 'Início'], ...NAV, ['/marcar', 'Marcar prova']].map(([href, label], i) => `<li><a href="${href}"${href === '/' ? (path === '/' ? ' aria-current="page"' : '') : current(path, href)}><span>${String(i + 1).padStart(2, '0')}</span>${label}</a></li>`).join('')}</ol>
  <div class="menu__pe"><a href="/entrar" data-account>Entrar</a><span>${SITE.street} · Chiado</span></div>
</div>`;
}

function footer() {
  return `<footer class="rod">
  <div class="rod__t">
    <p class="rod__big">Uma linha <br><i>de cada vez.</i></p>
    <div><h2 class="mono">Tecidos</h2><ul>${FABRICS.slice(0, 5).map((f) => `<li><a href="/tecidos/${f.slug}">${f.name}</a></li>`).join('')}<li><a href="/tecidos">Ver os ${FABRICS.length}</a></li></ul></div>
    <div><h2 class="mono">Atelier</h2><ul><li><a href="/desenhar">Desenhar uma peça</a></li><li><a href="/como-funciona">Como funciona</a></li><li><a href="/marcar">Marcar prova</a></li><li><a href="/entrar" data-account>A minha conta</a></li></ul></div>
    <div><h2 class="mono">Visitar</h2><p>${SITE.street}<br>${SITE.postal}<br>Terça a sábado, 10h–19h<br><a href="mailto:${SITE.email}">${SITE.email}</a></p></div>
  </div>
  <div class="rod__b"><span>Atelier fictício, criado para demonstração: alfaiates, clientes, tecidos e preços são inventados.</span><span>Fotografias do Unsplash, dos seus autores.</span></div>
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
  <link rel="preload" href="/fonts/bodoni.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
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
