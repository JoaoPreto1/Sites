import { SITE } from '../config/site.js';
import { renderHead } from '../seo/head.js';

export const VERSION = Date.now().toString(36);

export const MARCA = '<span class="marca__anel" aria-hidden="true"></span><span>Turno</span>';

const NAV_PUBLICA = [
  ['/#escalas', 'Escalas'],
  ['/#trocas', 'Trocas'],
  ['/#horas', 'Horas'],
  ['/#precos', 'Preços'],
];

// Separadores da app: a gerência e quem faz turnos veem coisas diferentes
export const TABS = {
  gerente: [
    ['/escala', 'Escala', 'M4 5h16v15H4zM4 10h16M9 5v15'],
    ['/aprovar', 'Trocas', 'M7 7h12l-3-3M17 17H5l3 3'],
    ['/horas', 'Horas', 'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0'],
    ['/equipa', 'Equipa', 'M16 19v-1a4 4 0 0 0-8 0v1M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6M20 19v-1a3 3 0 0 0-2-3M17 5a3 3 0 0 1 0 6'],
  ],
  funcionario: [
    ['/semana', 'Semana', 'M4 5h16v15H4zM4 10h16M9 5v15'],
    ['/ponto', 'Ponto', 'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0'],
    ['/trocas', 'Trocas', 'M7 7h12l-3-3M17 17H5l3 3'],
  ],
};

const atual = (path, href) => (path === href ? ' aria-current="page"' : '');

function cabecalhoPublico() {
  return `<header class="cab">
  <div class="cab__in">
    <a class="marca" href="/" aria-label="${SITE.name}, página inicial">${MARCA}</a>
    <nav class="cab__nav" aria-label="Principal">${NAV_PUBLICA.map(([href, label]) => `<a href="${href}">${label}</a>`).join('')}</nav>
    <div class="cab__dir">
      <a class="lk" href="/entrar" data-conta>Entrar</a>
      <a class="bt bt--escuro" href="/experimentar">Experimentar 30 dias</a>
    </div>
  </div>
</header>`;
}

function cabecalhoApp(path, role) {
  return `<header class="cab cab--app">
  <div class="cab__in">
    <a class="marca" href="/" aria-label="${SITE.name}, página inicial">${MARCA}</a>
    <span class="cab__casa" data-casa></span>
    <nav class="cab__nav" aria-label="App">${TABS[role].map(([href, label]) => `<a href="${href}"${atual(path, href)}>${label}</a>`).join('')}</nav>
    <div class="cab__dir">
      <span class="cab__quem" data-quem></span>
      <button class="bt bt--fio bt--peq" type="button" data-sair>Sair</button>
    </div>
  </div>
</header>`;
}

const barraTabs = (path, role) =>
  `<nav class="tabs" aria-label="App no telemóvel">${TABS[role].map(([href, label, d]) => `<a href="${href}"${atual(path, href)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg><span>${label}</span></a>`).join('')}</nav>`;

function rodape() {
  return `<footer class="rod">
  <div class="rod__in">
    <div class="rod__marca"><a class="marca" href="/" aria-label="${SITE.name}, página inicial">${MARCA}</a><p>Escalas, trocas e horas para restaurantes.</p></div>
    <div><h2>Produto</h2><ul><li><a href="/#escalas">Escalas</a></li><li><a href="/#trocas">Trocas</a></li><li><a href="/#horas">Horas</a></li></ul></div>
    <div><h2>Para quem</h2><ul><li><a href="/#para">Tascas e cafés</a></li><li><a href="/#para">Restaurantes</a></li><li><a href="/#para">Grupos</a></li></ul></div>
    <div><h2>Turno</h2><ul><li><a href="/#precos">Preços</a></li><li><a href="/#perguntas">Perguntas</a></li><li><a href="/privacidade">Privacidade</a></li></ul></div>
    <div><h2>Conta</h2><ul><li><a href="/entrar">Entrar</a></li><li><a href="/experimentar">Criar conta</a></li></ul></div>
  </div>
  <p class="rod__nota">Projeto fictício de demonstração: o Turno, a Tasca do Largo e as pessoas da equipa são inventados.</p>
</footer>`;
}

export function documentHtml({ page, body, path, scripts = [], role = null, bodyClass = '' }) {
  const app = Boolean(role);
  return `<!doctype html>
<html lang="pt-PT">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  ${renderHead({ ...page, path: page.path ?? path })}
  <meta name="theme-color" content="#e8e8e3">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/fonts/schibsted.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/css/site.css?v=${VERSION}">
</head>
<body class="${[app && 'app', bodyClass].filter(Boolean).join(' ')}">
  <a class="saltar" href="#conteudo">Saltar para o conteúdo</a>
  ${app ? cabecalhoApp(path, role) : cabecalhoPublico()}
  <main id="conteudo"${app ? ' class="app__main"' : ''}>
${body}
  </main>
  ${app ? barraTabs(path, role) : rodape()}
  <div class="sr" id="live" aria-live="polite"></div>
  <script type="module" src="/js/site.js?v=${VERSION}"></script>
  ${scripts.map((s) => `<script type="module" src="/js/pages/${s}.js?v=${VERSION}"></script>`).join('\n  ')}
</body>
</html>`;
}
