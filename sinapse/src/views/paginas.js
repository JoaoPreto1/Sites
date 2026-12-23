import { env } from '../config/env.js';
import { pessoa } from '../config/pessoa.js';
import { esc, imagem } from './html.js';
import { pagina } from './base.js';

const capa = (p) => (p.imagens ? p.imagens[0].ficheiro : `${p.slug}-capa`);
const autor = { '@type': 'Person', name: pessoa.nome, url: env.siteUrl + '/', sameAs: [pessoa.github] };

function poster(modo) {
  const src = (l) => `/img/cerebro-${modo}-${l}.webp`;
  const srcset = [480, 900, 1400].map((l) => `${src(l)} ${l}w`).join(', ');
  const sizes = '(max-width: 760px) 130vw, 104vh';
  return {
    preload: `<link rel="preload" as="image" href="${src(900)}" imagesrcset="${srcset}" imagesizes="${sizes}" fetchpriority="high">`,
    img: `<img id="poster" src="${src(900)}" srcset="${srcset}" sizes="${sizes}" width="1400" height="1120" alt="Cérebro em 3D visto de lado, com uma zona para cada projeto" fetchpriority="high">`,
  };
}

export function inicio({ projetos, modo }) {
  const p = poster(modo);
  const [primeiro, ...resto] = pessoa.nome.split(' ');
  return pagina({
    titulo: `${pessoa.nome}, sites para explorar por dentro`,
    descricao: 'Portefólio dentro de um cérebro 3D. Cada zona leva a um projeto: carrega nela e entra por uma veia até ao site.',
    caminho: '/',
    modo,
    lugar: 'cerebro',
    preload: p.preload,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      name: `Portefólio de ${pessoa.nome}`,
      url: env.siteUrl + '/',
      inLanguage: 'pt-PT',
      mainEntity: autor,
      hasPart: projetos.map((x) => ({ '@type': 'CreativeWork', name: x.nome, description: x.frase, url: x.aberta ? `${env.siteUrl}/projetos/${x.slug}` : x.codigo })),
    },
    conteudo: `<section class="cerebro">
  <h1 class="tinta">Um cérebro com um projeto em cada zona.</h1>
  <p class="nome" aria-hidden="true"><span>${esc(primeiro)}</span><span>${esc(resto.join(' '))}</span></p>
  <div class="palco" id="palco">${p.img}</div>
  <svg class="linhas" id="linhas" aria-hidden="true"></svg>
  <ul class="zonas" id="zonas">
${projetos
  .map(
    (x) => `    <li class="tinta z-${x.slug}"><a${x.aberta ? ' class="aberta"' : ''} href="${x.aberta ? `/projetos/${x.slug}` : `/projetos#${x.slug}`}" data-slug="${x.slug}" data-zona="${x.zona}" data-ponto="${x.ponto.join(' ')}"><strong>${esc(x.nome)}</strong><span>${esc(x.aberta ? x.frase : x.area)}</span></a></li>`,
  )
  .join('\n')}
  </ul>
  <ul class="legenda" aria-hidden="true"><li>De um lado ao outro</li><li>Da frente para trás</li><li>De cima para baixo</li></ul>
  <p class="dica tinta">Arrasta para rodar. Carrega numa zona para entrar.</p>
${projetos
  .filter((x) => !x.aberta)
  .map(
    (x) => `  <dialog class="ficha" id="ficha-${x.slug}" aria-labelledby="t-${x.slug}">
    ${imagem(capa(x), `Página inicial do ${x.nome}`, { sizes: '(max-width: 760px) 90vw, 420px' })}
    <div><h2 id="t-${x.slug}">${esc(x.nome)}</h2><p>${esc(x.descricao)}</p><p class="aviso">A veia desta zona ainda está por abrir.</p>
    <div class="acoes"><a class="botao" href="${esc(x.codigo)}">Ver o código</a><form method="dialog"><button class="botao claro">Fechar</button></form></div></div>
  </dialog>`,
  )
  .join('\n')}
</section>`,
  });
}

export function projeto({ projeto: x, modo }) {
  const [primeira] = x.imagens;
  return pagina({
    titulo: `${x.nome}: ${x.frase}`,
    descricao: `${x.descricao.split('. ')[0]}. Projeto de ${pessoa.nome}, com o código aberto.`,
    caminho: `/projetos/${x.slug}`,
    modo,
    lugar: x.slug,
    preload: `<link rel="preload" as="image" href="/img/${primeira.ficheiro}-960.webp" imagesrcset="${[480, 960, 1300].map((l) => `/img/${primeira.ficheiro}-${l}.webp ${l}w`).join(', ')}" imagesizes="(max-width: 760px) 92vw, 46vw" fetchpriority="high">`,
    jsonLd: [
      { '@context': 'https://schema.org', '@type': 'WebApplication', name: x.nome, description: x.descricao, url: `${env.siteUrl}/projetos/${x.slug}`, image: `${env.siteUrl}/img/${primeira.ficheiro}-1300.webp`, applicationCategory: 'TravelApplication', operatingSystem: 'Web', inLanguage: 'pt-PT', author: autor },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Projetos', item: `${env.siteUrl}/projetos` }, { '@type': 'ListItem', position: 2, name: x.nome }] },
    ],
    conteudo: `<article class="projeto">
  <figure class="ecra" id="ecra">${imagem(primeira.ficheiro, primeira.alt, { sizes: '(max-width: 760px) 92vw, 46vw', ansiosa: true })}</figure>
  <div class="texto">
    <h1 class="tinta">${esc(x.nome)}</h1>
    <p class="tinta">${esc(x.descricao)} ${esc(x.porque)}</p>
    <div class="acoes tinta"><a class="botao" href="${esc(x.codigo)}">Ver o código</a><a class="botao claro" href="/" data-voltar>Voltar ao cérebro</a></div>
  </div>
  <div class="lado tinta">
    <div class="vistas" role="group" aria-label="Imagens do ${esc(x.nome)}">
${x.imagens.map((i, n) => `      <button type="button" data-imagem="${i.ficheiro}" data-alt="${esc(i.alt)}" aria-pressed="${n === 0}">${esc(i.nome)}</button>`).join('\n')}
    </div>
    <dl><dt>Feito com</dt><dd>${x.tecnologias.map(esc).join(', ')}</dd><dt>Dados</dt><dd>${esc(x.dados)}</dd></dl>
  </div>
</article>`,
  });
}

export function lista({ projetos, modo }) {
  return pagina({
    titulo: `Todos os projetos de ${pessoa.nome}`,
    descricao: `Os projetos de ${pessoa.nome} em lista simples: ${projetos.map((p) => p.nome).join(', ')}.`,
    caminho: '/projetos',
    modo,
    lugar: 'lista',
    cena: false,
    jsonLd: { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: projetos.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.nome, url: p.aberta ? `${env.siteUrl}/projetos/${p.slug}` : p.codigo })) },
    conteudo: `<div class="lista">
  <h1>Todos os projetos</h1>
  <ul>
${projetos
  .map(
    (p, i) => `    <li id="${p.slug}">${imagem(capa(p), `Página inicial do ${p.nome}`, { sizes: '(max-width: 760px) 92vw, 44vw', ansiosa: i === 0 })}
      <div><h2>${esc(p.nome)}</h2><p>${esc(p.descricao)}</p><p class="onde">No cérebro: ${esc(p.area.toLowerCase())}</p>
      <div class="acoes">${p.aberta ? `<a class="botao" href="/projetos/${p.slug}">Entrar no ${esc(p.nome)}</a>` : ''}<a class="botao${p.aberta ? ' claro' : ''}" href="${esc(p.codigo)}">Ver o código<span class="so-leitor"> do ${esc(p.nome)}</span></a></div></div></li>`,
  )
  .join('\n')}
  </ul>
</div>`,
  });
}

export function erro({ modo, titulo, texto }) {
  return pagina({ titulo, descricao: texto, caminho: '/', modo, lugar: 'lista', cena: false, noindex: true, conteudo: `<div class="lista erro"><h1>${esc(titulo)}</h1><p>${esc(texto)}</p><a class="botao" href="/">Voltar ao cérebro</a></div>` });
}
