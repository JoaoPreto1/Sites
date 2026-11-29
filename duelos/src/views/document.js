import { env } from '../config/env.js';
import { SITE } from '../config/site.js';
import { renderHead } from '../seo/head.js';

export const VERSION = Date.now().toString(36);

export const NAV = [
  ['/', 'Duelo da semana'],
  ['/duelos', 'Todos os duelos'],
  ['/arquivo', 'Arquivo'],
  ['/como-funciona', 'Como funciona'],
];

const current = (path, href) => (href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`)) ? ' aria-current="page"' : '';

function header(path) {
  return `<header class="cab">
  <a class="cab__logo" href="/" aria-label="${SITE.name}, página inicial">DUELOS<i>.</i></a>
  <nav class="cab__nav" aria-label="Principal">${NAV.map(([href, label]) => `<a href="${href}"${current(path, href)}>${label}</a>`).join('')}</nav>
  <a class="cab__conta" href="/entrar" data-account>Entrar</a>
  <details class="cab__menu"><summary>Menu</summary><nav aria-label="Menu">${NAV.map(([href, label]) => `<a href="${href}"${current(path, href)}>${label}</a>`).join('')}<a href="/entrar" data-account>Entrar</a></nav></details>
</header>`;
}

function footer() {
  return `<footer class="rod">
  <div class="rod__t">
    <p class="rod__big">DUELOS<i>.</i></p>
    <div><h2>Votar</h2><ul><li><a href="/">Duelo da semana</a></li><li><a href="/duelos">Todos os duelos</a></li><li><a href="/arquivo">Arquivo</a></li><li><a href="/como-funciona">Como funciona</a></li></ul></div>
    <div><h2>Regras</h2><ul><li><a href="/termos">Termos</a></li><li><a href="/privacidade">Privacidade</a></li><li><a href="/cookies">Cookies</a></li><li><a href="/como-funciona#calma">Gastar com calma</a></li></ul></div>
    <div><h2>Contacto</h2><p><a href="mailto:${SITE.email}">${SITE.email}</a></p><p class="rod__18"><span>18+</span> Super-votos só para maiores de 18. Não são apostas e não dão prémios.</p></div>
  </div>
  <div class="rod__b"><span>Sem ligação às pessoas, clubes ou marcas que aparecem nos duelos. As fotografias são do Wikimedia Commons, com licença livre, e pertencem aos seus autores (crédito junto de cada uma).</span><span>${env.demo ? 'Versão de demonstração: votos, contas e pagamentos fictícios.' : `© ${new Date().getFullYear()} ${SITE.name}`}</span></div>
</footer>`;
}

const demoFaixa = () =>
  env.demo ? '<p class="demo-faixa"><strong>Demonstração.</strong> Os votos e os pagamentos são fictícios e há votos novos a chegar sozinhos para mostrar o site a funcionar.</p>' : '';

const cookies = () => `<div class="aviso-cookies" data-cookies hidden>
  <p>Usamos só cookies necessárias: uma para contar o seu voto grátis uma vez e outra para manter a sessão. Não há publicidade nem estatísticas de terceiros. <a href="/cookies">Saber mais</a></p>
  <button class="bt bt--peq" type="button" data-cookies-ok>Percebi</button>
</div>`;

export function documentHtml({ page, body, path, scripts = [], data = '', bodyClass = '', preload = [] }) {
  return `<!doctype html>
<html lang="pt-PT">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${renderHead({ ...page, path: page.path ?? path })}
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="preload" href="/fonts/anton.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/manrope.woff2" as="font" type="font/woff2" crossorigin>
  ${preload.map((p) => `<link rel="preload" as="image" href="${p.href}"${p.srcset ? ` imagesrcset="${p.srcset}" imagesizes="${p.sizes}"` : ''} fetchpriority="high">`).join('\n  ')}
  <link rel="stylesheet" href="/css/app.css?v=${VERSION}">
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
  <a class="saltar" href="#conteudo">Saltar para o conteúdo</a>
  ${demoFaixa()}
  ${header(path)}
  <main id="conteudo">
${body}
  </main>
  ${footer()}
  ${cookies()}
  <div class="sr" id="live" aria-live="polite"></div>
  ${data}
  <script type="module" src="/js/site.js?v=${VERSION}"></script>
  ${scripts.map((s) => `<script type="module" src="/js/pages/${s}.js?v=${VERSION}"></script>`).join('\n  ')}
</body>
</html>`;
}
