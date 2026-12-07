export const esc = (v = '') =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const NAV = [
  ['/hoje', 'Hoje'],
  ['/niveis', 'Níveis'],
  ['/pinyin', 'Pinyin e tons'],
  ['/escrever', 'Escrever'],
  ['/dicionario', 'Dicionário'],
  ['/frases', 'Frases'],
  ['/gramatica', 'Gramática'],
  ['/sotaques', 'Sotaques'],
  ['/testes', 'Testes'],
];

export const dadosIniciais = (d) => `<script type="application/json" id="dados">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`;

export function pagina({ titulo, caminho, corpo, scripts = [], dados = null, classe = '' }) {
  const atual = (href) => (href === '/' ? caminho === '/' : caminho.startsWith(href)) ? ' aria-current="page"' : '';
  return `<!doctype html>
<html lang="pt-PT">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#070b1c">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="apple-touch-icon" href="/img/icone-192.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<title>${esc(titulo ? `${titulo} · Lanternas` : 'Lanternas · Aprender chinês')}</title>
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="/img/lanterna.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/figtree.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/dm-serif.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/wenkai/lxgwwenkai-regular.css">
<link rel="stylesheet" href="/css/app.css">
</head>
<body class="${classe}">
<a class="saltar" href="#conteudo">Saltar para o conteúdo</a>
<header class="topo">
  <a class="marca" href="/"><span class="marca__zh" aria-hidden="true">灯</span>Lanternas</a>
  <nav class="menu" aria-label="Principal">${NAV.map(([h, l]) => `<a href="${h}"${atual(h)}>${l}</a>`).join('')}</nav>
  <a class="revisao-btn" href="/revisao"${atual('/revisao')}>Revisão <b data-revisoes>·</b></a>
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="gaveta" aria-label="Abrir o menu"><span></span><span></span></button>
</header>
<div class="gaveta" id="gaveta">${NAV.map(([h, l]) => `<a href="${h}"${atual(h)}>${l}</a>`).join('')}<a href="/revisao"${atual('/revisao')}>Revisão</a><a href="/estudo"${atual('/estudo')}>Sala de estudo</a><a href="/radicais"${atual('/radicais')}>Radicais e peças</a><a href="/">Início</a><a href="/app"${atual('/app')}>App sem computador</a><button class="btn instalar" type="button" data-instalar hidden>Instalar a app</button></div>
<nav class="barra-app" aria-label="Atalhos">
  <a href="/hoje"${atual('/hoje')}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/><circle cx="12" cy="12" r="4"/></svg><span>Hoje</span></a>
  <a href="/niveis"${atual('/niveis')}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 2v3"/><rect x="9" y="5" width="6" height="2" rx="1"/><ellipse cx="12" cy="12.5" rx="7" ry="5.5"/><path d="M12 7v11M9 7.5c-1.5 3-1.5 7 0 10M15 7.5c1.5 3 1.5 7 0 10"/><rect x="9" y="18" width="6" height="2" rx="1"/></svg><span>Níveis</span></a>
  <a href="/revisao"${atual('/revisao')}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/></svg><span>Rever</span><b class="barra-app__n" data-revisoes-barra hidden></b></a>
  <a href="/testes"${atual('/testes')}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3v2h6V3M8.5 11l2 2 4-4M8.5 17h7"/></svg><span>Testes</span></a>
  <button type="button" class="barra-app__mais" aria-controls="gaveta" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span>Mais</span></button>
</nav>
<main id="conteudo">
${corpo}
</main>
<footer class="rodape">
  <p>Lanternas · site pessoal para aprender chinês. Dados abertos: Hanzi Writer e Make Me a Hanzi (traços e peças), CC-CEDICT (dicionário, CC BY-SA 4.0), complete-hsk-vocabulary (níveis HSK), Tatoeba (frases, CC BY 2.0 FR), MyMemory (traduções automáticas). Vozes e reconhecimento de voz do próprio browser.</p>
</footer>
${dados ? dadosIniciais(dados) : ''}
<script type="module" src="/js/comum.js"></script>
${scripts.map((s) => `<script type="module" src="/js/pages/${s}.js"></script>`).join('\n')}
</body>
</html>`;
}
