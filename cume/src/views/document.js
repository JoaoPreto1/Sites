import { SITE } from '../config/site.js';
import { renderHead } from '../seo/head.js';

export const VERSION = Date.now().toString(36);

export const NAV = [
  ['/expedicoes', 'Expedições'],
  ['/calendario', 'Calendário'],
  ['/guias', 'Guias'],
  ['/preparacao', 'Preparação'],
];

const current = (path, href) => (path === href || path.startsWith(`${href}/`) ? ' aria-current="page"' : '');
const LOGO = '<svg class="logo-m" viewBox="0 0 26 20" aria-hidden="true"><path d="M1 19 10 4l4.5 7 3-4.5L25 19z"/></svg>';

function header(path) {
  return `<header class="cab" data-cab>
  <a class="cab__logo" href="/" aria-label="${SITE.name}, página inicial">${LOGO}<span>CUME</span></a>
  <nav class="cab__nav" aria-label="Principal">${NAV.map(([href, label]) => `<a href="${href}"${current(path, href)}>${label}</a>`).join('')}</nav>
  <div class="cab__dir">
    <a class="cab__conta" href="/entrar" data-account>Entrar</a>
    <a class="cab__bt" href="/calendario">Reservar lugar</a>
    <button class="cab__menu" type="button" aria-expanded="false" aria-controls="menu" data-abrir-menu><span>Menu</span></button>
  </div>
</header>
<div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu" hidden>
  <div class="menu__topo"><a class="cab__logo" href="/">${LOGO}<span>CUME</span></a><button class="cab__menu" type="button" data-fechar-menu><span>Fechar</span></button></div>
  <ol class="menu__lista">${[['/', 'Início'], ...NAV].map(([href, label], i) => `<li><a href="${href}"${href === '/' ? (path === '/' ? ' aria-current="page"' : '') : current(path, href)}><span>0${i + 1}</span>${label}</a></li>`).join('')}</ol>
  <div class="menu__pe"><a href="/entrar" data-account>Entrar</a><a href="/calendario">Reservar lugar</a></div>
</div>`;
}

function footer() {
  return `<footer class="rod">
  <div class="rod__t">
    <p class="rod__big">Até lá<br>acima.</p>
    <div><h2 class="mono">Expedições</h2><ul><li><a href="/expedicoes/pico-acores">Pico</a></li><li><a href="/expedicoes/picos-da-europa">Picos da Europa</a></li><li><a href="/expedicoes/gran-paradiso">Gran Paradiso</a></li><li><a href="/expedicoes/grossglockner">Grossglockner</a></li><li><a href="/expedicoes/mont-blanc">Mont Blanc</a></li></ul></div>
    <div><h2 class="mono">Cume</h2><ul><li><a href="/calendario">Calendário</a></li><li><a href="/guias">Guias</a></li><li><a href="/preparacao">Preparação</a></li><li><a href="/entrar" data-account>A minha conta</a></li></ul></div>
    <div><h2 class="mono">Contacto</h2><p>${SITE.street}<br>${SITE.postal}<br><a href="mailto:${SITE.email}">${SITE.email}</a></p></div>
  </div>
  <div class="rod__b"><span>Empresa fictícia, criada para demonstração: guias, saídas e preços são inventados. As montanhas, as altitudes e os refúgios são reais.</span><span>Fotografias do Unsplash, dos seus autores.</span></div>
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
  <link rel="preload" href="/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
  ${bodyClass === 'inicio' ? '<link rel="preload" href="/fonts/archivo-cume.woff2" as="font" type="font/woff2" crossorigin>' : ''}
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
