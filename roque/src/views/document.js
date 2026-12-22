import { SITE } from '../config/site.js';
import { simbolos } from '../../public/js/shared/diagrama.js';
import { renderHead } from '../seo/head.js';

export const VERSION = Date.now().toString(36);

const NAV = [
  ['/torneio', 'Torneio'],
  ['/classificacao', 'Classificação'],
  ['/partidas', 'Partidas'],
  ['/aulas', 'Aulas'],
  ['/mesas', 'Mesas'],
];
const atual = (path, href) => (path === href || path.startsWith(`${href}/`) ? ' aria-current="page"' : '');

const cabecalho = (path) => `<header class="cab">
  <a class="marca" href="/" aria-label="${SITE.name}, página inicial">Roque</a>
  <button class="cab__menu" type="button" aria-expanded="false" aria-controls="menu" data-menu>Menu</button>
  <nav class="cab__nav" id="menu" aria-label="Principal">
    ${NAV.map(([href, nome]) => `<a href="${href}"${atual(path, href)}>${nome}</a>`).join('\n    ')}
    <a href="/entrar"${atual(path, '/entrar')} data-conta>Entrar</a>
    <a class="cab__socio" href="/socio" data-socio>Fazer-me sócio</a>
  </nav>
</header>`;

const rodape = () => `<footer class="rod">
  <p class="rod__marca">Roque</p>
  <div class="rod__cols">
    <div><h2>Sala</h2><p>${SITE.morada}<br><a href="mailto:${SITE.email}">${SITE.email}</a></p></div>
    <div><h2>Horário</h2><p>Segunda, quarta e sexta, das 20h30 à meia-noite<br>Sábado, das 15h00 às 19h00</p></div>
    <div><h2>Clube</h2><ul><li><a href="/torneio">Torneio</a></li><li><a href="/partidas">Partidas</a></li><li><a href="/mesas">Guardar mesa</a></li></ul></div>
    <div><h2>Conta</h2><ul><li><a href="/entrar">Entrar</a></li><li><a href="/socio">Fazer-me sócio</a></li><li><a href="/privacidade">Privacidade</a></li></ul></div>
  </div>
  <p class="rod__nota">Projeto fictício de demonstração. O clube, os sócios, a morada e os contactos são inventados. As partidas históricas são verdadeiras.</p>
</footer>`;

export function documentHtml({ page, body, path, scripts = [], bodyClass = '', preload = [] }) {
  return `<!doctype html>
<html lang="pt-PT">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${renderHead({ ...page, path: page.path ?? path })}
  <meta name="theme-color" content="#ffffff">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
  ${preload.join('\n  ')}
  <link rel="stylesheet" href="/css/site.css?v=${VERSION}">
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
  <a class="saltar" href="#conteudo">Saltar para o conteúdo</a>
  ${simbolos()}
  ${cabecalho(path)}
  <main id="conteudo">
${body}
  </main>
  ${rodape()}
  <div class="sr" id="live" aria-live="polite"></div>
  <script type="module" src="/js/site.js?v=${VERSION}"></script>
  ${scripts.map((s) => `<script type="module" src="/js/pages/${s}.js?v=${VERSION}"></script>`).join('\n  ')}
</body>
</html>`;
}
