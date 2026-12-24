import { SITE } from '../config/site.js';
import { renderHead } from '../seo/head.js';

export const VERSION = Date.now().toString(36);

const NAV = [['/#conversa', 'Como funciona'], ['/#cadeia', 'A cadeia'], ['/#oficios', 'Para quem'], ['/#preco', 'Preço']];
export const TABS = [
  ['/agenda', 'Agenda', 'M4 5h16v15H4zM4 10h16M9 5v15'],
  ['/espera', 'À espera', 'M16 19v-1a4 4 0 0 0-8 0v1M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6M20 19v-1a3 3 0 0 0-2-3M17 5a3 3 0 0 1 0 6'],
  ['/cadeias', 'Cadeias', 'M9 15l6-6M10.5 6.5l1.8-1.8a4 4 0 0 1 5.7 5.7l-1.8 1.8M13.5 17.5l-1.8 1.8a4 4 0 0 1-5.7-5.7l1.8-1.8'],
  ['/definicoes', 'Definições', 'M4 7h9M17 7h3M4 17h3M11 17h9M13 7a2 2 0 1 0 4 0 2 2 0 0 0-4 0M7 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0'],
];
const marca = `<a class="marca" href="/">${SITE.name}</a>`;
const aqui = (path, href) => (path === href ? ' aria-current="page"' : '');

const cabecalho = () => `<header class="topo">
    ${marca}
    <nav class="topo__nav" aria-label="Principal">${NAV.map(([h, l]) => `<a href="${h}">${l}</a>`).join('')}</nav>
    <a class="topo__entrar" href="/entrar" data-conta>Entrar</a>
    <a class="bt" href="/experimentar">Experimentar</a>
  </header>`;

const cabecalhoApp = (path) => `<header class="topo topo--app">
    ${marca}
    <nav class="topo__nav" aria-label="Painel">${TABS.map(([h, l]) => `<a href="${h}"${aqui(path, h)}>${l}</a>`).join('')}</nav>
    <span class="topo__casa" data-casa></span>
    <button class="bt bt--claro" type="button" data-sair>Sair</button>
  </header>`;

const barra = (path) => `<nav class="barra" aria-label="Painel no telemóvel">${TABS.map(([h, l, d]) => `<a href="${h}"${aqui(path, h)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>${l}</a>`).join('')}</nav>`;

const rodape = () => `<footer class="rodape">
    <div class="rodape__in">
      ${marca}
      <nav aria-label="Rodapé"><a href="/#perguntas">Perguntas</a><a href="/entrar">Entrar</a><a href="/experimentar">Criar conta</a><a href="/lista/barbearia-do-duarte">Lista de espera de exemplo</a><a href="/privacidade">Privacidade</a></nav>
      <p>Projeto fictício de demonstração. A Cadeira Vazia, os negócios e as pessoas são inventados, e as mensagens aparecem só no ecrã.</p>
    </div>
  </footer>`;

export function documentHtml({ page, body, path, scripts = [], app = false, so = false, bodyClass = '', head = '' }) {
  return `<!doctype html>
<html lang="pt-PT">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  ${renderHead({ ...page, path: page.path ?? path })}
  <meta name="theme-color" content="#d6e5dd">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/fonts/schibsted.woff2" as="font" type="font/woff2" crossorigin>
  ${head}
  <link rel="stylesheet" href="/css/${app ? 'app' : 'site'}.css?v=${VERSION}">
</head>
<body class="${bodyClass}">
  <a class="saltar" href="#conteudo">Saltar para o conteúdo</a>
  ${app ? cabecalhoApp(path) : so ? `<header class="topo">${marca}</header>` : cabecalho()}
  <main id="conteudo" tabindex="-1">
${body}
  </main>
  ${app ? barra(path) : so ? '' : rodape()}
  <div class="so-leitor" id="avisos" aria-live="polite"></div>
  ${so ? '' : `<script type="module" src="/js/site.js?v=${VERSION}"></script>`}
  ${scripts.map((s) => `<script type="module" src="/js/pages/${s}.js?v=${VERSION}"></script>`).join('\n  ')}
</body>
</html>`;
}
