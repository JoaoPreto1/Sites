import { SITE } from '../config/site.js';
import { renderHead } from '../seo/head.js';

export const VERSION = Date.now().toString(36);

export const NAV = [
  ['/exercicios', 'Exercícios'],
  ['/criar', 'Criar plano'],
  ['/sincronizar', 'Telemóvel e relógio'],
];

// Separadores da parte "app" (o plano de cada pessoa): em baixo no telemóvel, como numa app
export const TABS = [
  ['/hoje', 'Hoje', 'M3 12h4l3-8 4 16 3-8h4'],
  ['/plano', 'Plano', 'M5 4h14v16H5zM9 8h6M9 12h6M9 16h4'],
  ['/progresso', 'Progresso', 'M4 20V10M10 20V4M16 20v-7M22 20H2'],
  ['/exercicios', 'Exercícios', 'M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12'],
];

const current = (path, href) => (path === href || path.startsWith(`${href}/`) ? ' aria-current="page"' : '');
export const LOGO = '<svg class="logo__p" viewBox="0 0 34 20" aria-hidden="true"><path d="M0 10h8l3-8 5 16 4-12 3 4h11" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/></svg><span>pulso</span>';

function header(path, app) {
  return `<header class="cab">
  <a class="logo" href="/" aria-label="${SITE.name}, página inicial">${LOGO}</a>
  <nav class="cab__nav" aria-label="Principal">${(app ? TABS.map(([h, l]) => [h, l]) : NAV).map(([href, label]) => `<a href="${href}"${current(path, href)}>${label}</a>`).join('')}</nav>
  <div class="cab__dir">
    <button class="bt bt--fio cab__instalar" type="button" data-instalar hidden>Instalar app</button>
    <a class="bt bt--fio" href="/entrar" data-conta>Entrar</a>
  </div>
</header>`;
}

const tabbar = (path) => `<nav class="tabs" aria-label="App">${TABS.map(([href, label, d]) => `<a href="${href}"${current(path, href)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg><span>${label}</span></a>`).join('')}</nav>`;

function footer() {
  return `<footer class="rod">
  <div class="rod__t">
    <div><a class="logo" href="/" aria-label="${SITE.name}, página inicial">${LOGO}</a><p>Planos de treino em casa, à tua medida, que funcionam sem rede.</p></div>
    <div><h2 class="k">Treinar</h2><ul><li><a href="/criar">Criar plano</a></li><li><a href="/hoje">Treino de hoje</a></li><li><a href="/plano">O meu plano</a></li><li><a href="/progresso">Progresso</a></li></ul></div>
    <div><h2 class="k">Saber mais</h2><ul><li><a href="/exercicios">Exercícios</a></li><li><a href="/sincronizar">Telemóvel e relógio</a></li><li><a href="/creditos">Créditos e licenças</a></li><li><a href="/entrar" data-conta>A minha conta</a></li></ul></div>
  </div>
  <div class="rod__b"><span>Projeto fictício de demonstração: pessoas, contas e treinos são inventados. Não substitui um médico nem um fisioterapeuta.</span><span>Exercícios, imagens e vídeos da <a href="https://wger.de" rel="noopener" target="_blank">wger.de</a>, com a licença de cada autor (<a href="/creditos">ver créditos</a>).</span></div>
</footer>`;
}

export function documentHtml({ page, body, path, scripts = [], data = '', app = false, bodyClass = '', preload = [] }) {
  return `<!doctype html>
<html lang="pt-PT">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  ${renderHead({ ...page, path: page.path ?? path })}
  <meta name="theme-color" content="#070b1e">
  <link rel="manifest" href="/manifest.webmanifest">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
  <link rel="preload" href="/fonts/sora.woff2" as="font" type="font/woff2" crossorigin>
  ${preload.map((p) => `<link rel="preload" as="image" href="${p.href}"${p.srcset ? ` imagesrcset="${p.srcset}" imagesizes="${p.sizes}"` : ''} fetchpriority="high">`).join('\n  ')}
  <link rel="stylesheet" href="/css/app.css?v=${VERSION}">
</head>
<body class="${[app && 'app', bodyClass].filter(Boolean).join(' ')}">
  <a class="saltar" href="#conteudo">Saltar para o conteúdo</a>
  ${header(path, app)}
  <main id="conteudo">
${body}
  </main>
  ${footer()}
  ${app ? tabbar(path) : ''}
  <div class="sr" id="live" aria-live="polite"></div>
  ${data}
  <script type="module" src="/js/site.js?v=${VERSION}"></script>
  ${scripts.map((s) => `<script type="module" src="/js/pages/${s}.js?v=${VERSION}"></script>`).join('\n  ')}
</body>
</html>`;
}
