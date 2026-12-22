import { cabeca, esc } from '../seo/cabeca.js';
import { voos } from '../data/voos.js';
import { recolhido } from '../data/porto.js';

const i = (d, extra = '') => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${d}</svg>`;

export const GRUPO_ICONES = [
  ['miradouros', 'Miradouros', '<path d="M3 19 9 8l4 7 3-4 5 8z"/><circle cx="17" cy="5.5" r="1.8"/>'],
  ['metro', 'Metro e comboio', '<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9 20l1.5-3.5M15 20l-1.5-3.5"/>'],
  ['museus', 'Museus', '<path d="M3 9.5 12 4l9 5.5zM5 20h14M6.5 10v7M12 10v7M17.5 10v7"/>'],
  ['jardins', 'Jardins', '<path d="M12 21v-7M12 14c-4.5 0-6.5-2.5-6.5-5S8 3 12 3s6.5 3.5 6.5 6-2 5-6.5 5z"/>'],
  ['igrejas', 'Igrejas', '<path d="M12 2.5v5M10 4.5h4M12 7.5 6 12v8.5h12V12zM12 20.5V16"/>'],
  ['mercados', 'Mercados', '<path d="M4 9h16l-1.5 11h-13zM8.5 9 12 3.5 15.5 9"/>'],
];

const metrosTexto = (m) => (m >= 1000 ? `${(m / 1000).toFixed(1).replace('.', ',')} km` : `${m} m`);

export function fichaHtml(f) {
  const ligar = (o) => `<li><a href="/${o.classe}/${o.id}" data-ir="${o.classe}/${o.id}"><span>${esc(o.nome)}</span>${o.a != null ? `<small>${o.a < 15 ? 'mesmo aqui' : `a ${metrosTexto(o.a)}`}</small>` : ''}</a></li>`;
  const onde = f.freguesias.length > 1 ? `Passa por ${f.freguesias.length} freguesias: ${f.freguesias.join('; ')}` : f.freguesias[0] || 'Porto';
  return `<h2 id="ficha-nome" tabindex="-1">${esc(f.nome)}</h2>
<p class="tipo">${esc(f.tipo)}${f.metros ? `, cerca de ${metrosTexto(Math.round(f.metros / 10) * 10)}` : ''}</p>
<p class="onde">${esc(onde)}</p>
${f.rua ? `<h3>Na rua</h3><ul class="linhas">${ligar(f.rua)}</ul>` : ''}
${f.cruza?.length ? `<h3>Cruza com</h3><ul class="linhas">${f.cruza.map(ligar).join('')}</ul>` : ''}
${f.perto.length ? `<h3>Ali perto</h3><ul class="linhas">${f.perto.map(ligar).join('')}</ul>` : ''}`;
}

export function pagina({ ficha, caminho }) {
  const titulo = ficha ? `${ficha.nome}, Porto: vê no mapa 3D | Vaivém` : 'Vaivém: o Porto em 3D, visto de cima';
  const descricao = ficha
    ? `${ficha.nome} (${ficha.tipo.toLowerCase()}) no mapa 3D do Porto, com relevo, edifícios em altura, ruas que cruza e o que há por perto.`
    : 'Mapa interativo do Porto em 3D: relevo, edifícios em altura, pontes sobre o Douro e pesquisa de todas as ruas, estações, jardins e monumentos.';
  const dados = ficha
    ? { '@context': 'https://schema.org', '@type': 'Place', name: ficha.nome, address: { '@type': 'PostalAddress', addressLocality: 'Porto', addressCountry: 'PT' }, geo: { '@type': 'GeoCoordinates', latitude: ficha.centro[1], longitude: ficha.centro[0] } }
    : { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Vaivém', applicationCategory: 'TravelApplication', operatingSystem: 'Web', inLanguage: 'pt-PT', description: descricao, areaServed: { '@type': 'City', name: 'Porto' } };
  return `<!doctype html>
<html lang="pt-PT">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#e4e8ea">
${cabeca({ titulo, descricao, caminho, dados })}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/instrument-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css">
<script type="module" src="/js/app.js"></script>
</head>
<body>
<a class="saltar" href="#q">Saltar para a pesquisa</a>
<main>
<h1 class="so-leitor">${esc(ficha ? `${ficha.nome}, no mapa 3D do Porto` : 'Vaivém, o Porto em 3D visto de cima')}</h1>
<div id="mapa" role="region" aria-label="Mapa 3D do Porto" data-voos="${esc(JSON.stringify(voos))}"${ficha ? ` data-ficha="${esc(`${ficha.classe}/${ficha.id}`)}"` : ''}>${ficha ? '' : '<picture><source media="(max-width: 760px)" srcset="/img/porto-824.webp" width="824" height="1720"><img class="capa" src="/img/porto-1440.webp" width="1440" height="900" alt="" fetchpriority="high"></picture>'}<p class="espera" id="espera" role="status">${ficha ? 'A levantar a cidade…' : ''}</p></div>

<section class="painel" aria-label="Pesquisa e lugares">
  <form class="procura" role="search" action="/" autocomplete="off">
    <label class="so-leitor" for="q">Procurar rua ou lugar no Porto</label>
    ${i('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>')}
    <input id="q" name="q" type="text" inputmode="search" enterkeyhint="search" maxlength="80" placeholder="Rua, praça, estação…" role="combobox" aria-expanded="false" aria-controls="resultados" aria-autocomplete="list">
    <button type="button" id="limpar" aria-label="Limpar pesquisa" hidden>${i('<path d="m6 6 12 12M18 6 6 18"/>')}</button>
  </form>
  <ul id="resultados" role="listbox" aria-label="Resultados" hidden></ul>
  <p id="aviso" class="aviso" role="status"></p>
  <div class="corpo" id="corpo">
    <div id="ficha" class="ficha" aria-labelledby="ficha-nome"${ficha ? '' : ' hidden'}>
      <button type="button" id="voltar" class="voltar">${i('<path d="m14 6-6 6 6 6"/>')}Voltar</button>
      <div id="ficha-corpo">${ficha ? fichaHtml(ficha) : ''}</div>
    </div>
    <div id="inicio"${ficha ? ' hidden' : ''}>
      <h2>Mostrar no mapa</h2>
      <div class="grupos">${GRUPO_ICONES.map(([id, nome, d]) => `<button type="button" data-grupo="${id}" aria-pressed="false">${i(d)}<span>${nome}</span></button>`).join('')}</div>
      <div class="tit"><h2>Voar até</h2><button type="button" id="passeio" class="passeio">Passeio por todos</button></div>
      <ol class="voos">${voos.map((v, n) => `<li><button type="button" data-voo="${n}"><strong>${esc(v.nome)}</strong><span>${esc(v.nota)}</span></button></li>`).join('')}</ol>
      <p class="fontes">Ruas e lugares: <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, recolhidos a ${recolhido.split('-').reverse().join('/')}. Toca em qualquer rua do mapa para saberes o nome.</p>
    </div>
  </div>
</section>

<div class="comandos" role="group" aria-label="Comandos do mapa">
  <button type="button" id="norte" aria-label="Virar para norte">${i('<path d="m12 3 4.5 9h-9z" fill="currentColor"/><path d="m12 21 4.5-9h-9z"/>', ' id="agulha"')}</button>
  <button type="button" id="mais" aria-label="Aproximar">${i('<path d="M12 5v14M5 12h14"/>')}</button>
  <button type="button" id="menos" aria-label="Afastar">${i('<path d="M5 12h14"/>')}</button>
  <button type="button" id="vista" class="texto" aria-pressed="false" aria-label="Ver mesmo de cima">2D</button>
  <button type="button" id="noite" aria-label="Modo noite" aria-pressed="false">${i('<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/>')}</button>
  <button type="button" id="aqui" aria-label="Onde estou">${i('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4"/>')}</button>
</div>
</main>
<noscript><p class="sem-js">O mapa 3D precisa de JavaScript para funcionar.</p></noscript>
</body>
</html>`;
}
