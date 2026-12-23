import { env } from '../config/env.js';
import { pessoa } from '../config/pessoa.js';
import { esc, imagem } from './html.js';
import { pagina } from './base.js';

const capa = (p) => `${p.slug}-1`;
const autor = { '@type': 'Person', name: pessoa.nome, url: env.siteUrl + '/', sameAs: pessoa.ligacoes.map((l) => l.url) };
const tamanho = (n) => (n > 18 ? 'muito-longo' : n > 11 ? 'longo' : n > 6 ? 'medio' : 'curto');
const ECRA = '(max-width: 760px) 84vw, min(56vw, 84vh)';
const passo = (classe, rotulo, p) => (p ? `<a class="passo ${classe} tinta" href="/projetos/${p.slug}"><span>${rotulo}</span><strong>${esc(p.nome)}</strong></a>` : '');
const conta = (n) => (n === 1 ? '1 projeto' : `${n} projetos`);
const dados = (z) => `data-zona="${z.id}" data-ponto="${z.ponto.join(' ')}"`;

function poster(modo) {
  const src = (l) => `/img/cerebro-${modo}-${l}.webp`;
  const srcset = [480, 900, 1400].map((l) => `${src(l)} ${l}w`).join(', ');
  const sizes = '(max-width: 760px) 122vw, 108vh';
  return {
    preload: `<link rel="preload" as="image" href="${src(900)}" imagesrcset="${srcset}" imagesizes="${sizes}" fetchpriority="high">`,
    img: `<img id="poster" src="${src(900)}" srcset="${srcset}" sizes="${sizes}" width="1400" height="1120" alt="Cérebro em 3D visto de lado, com projetos em cada zona" fetchpriority="high">`,
  };
}

// `zonas` traz já os projetos de cada uma; ao carregar na zona entra-se no primeiro
export function inicio({ zonas, cerebelo, modo }) {
  const p = poster(modo);
  const [primeiro, ...resto] = pessoa.nome.split(' ');
  const projetos = zonas.flatMap((z) => z.projetos);
  return pagina({
    titulo: `${pessoa.nome}, sites e apps para explorar por dentro`,
    descricao: `${projetos.length} projetos web, mobile e 3D de ${pessoa.nome} dentro de um cérebro 3D. Carrega numa zona e entra por uma veia até ao trabalho.`,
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
      mainEntity: { ...autor, description: pessoa.bio[0] },
      hasPart: projetos.map((x) => ({ '@type': 'CreativeWork', name: x.nome, description: x.frase, url: `${env.siteUrl}/projetos/${x.slug}` })),
    },
    conteudo: `<section class="cerebro">
  <h1 class="tinta">${projetos.length} projetos, arrumados por temas.</h1>
  <p class="nome" aria-hidden="true"><span>${esc(primeiro)}</span><span>${esc(resto.join(' '))}</span></p>
  <div class="palco" id="palco">${p.img}</div>
  <svg class="linhas" id="linhas" aria-hidden="true"></svg>
  <ul class="zonas" id="zonas">
${zonas
  .map(
    (z) => `    <li class="tinta z-${z.chave}"><a href="/projetos/${z.projetos[0].slug}" ${dados(z)}><strong>${esc(z.titulo)}</strong><span><span class="area">${esc(z.area)}, </span>${conta(z.projetos.length)}</span></a></li>`,
  )
  .join('\n')}
    <li class="tinta z-${cerebelo.chave}"><a href="/sobre" ${dados(cerebelo)}><strong>${esc(cerebelo.titulo)}</strong><span>${esc(cerebelo.area)}</span></a></li>
  </ul>
  <ul class="legenda" aria-hidden="true"><li>De um lado ao outro</li><li>Da frente para trás</li><li>De cima para baixo</li></ul>
  <p class="dica tinta">Arrasta para rodar. Carrega numa zona para entrar.</p>
</section>`,
  });
}

export function projeto({ projeto: x, zona, vizinhos, seguinte, modo }) {
  const primeira = capa(x), alt = (l) => `${x.nome}: ${l}`, i = vizinhos.indexOf(x);
  return pagina({
    titulo: `${x.nome}: ${x.frase}`,
    descricao: `${x.descricao.split('. ')[0].replace(/\.$/, '')}. Projeto de ${pessoa.nome}.`,
    caminho: `/projetos/${x.slug}`,
    modo,
    lugar: zona.chave,
    preload: `<link rel="preload" as="image" href="/img/${primeira}-960.webp" imagesrcset="${[480, 960, 1300].map((l) => `/img/${primeira}-${l}.webp ${l}w`).join(', ')}" imagesizes="${ECRA}" fetchpriority="high">`,
    jsonLd: [
      { '@context': 'https://schema.org', '@type': 'CreativeWork', name: x.nome, description: x.descricao, url: `${env.siteUrl}/projetos/${x.slug}`, image: `${env.siteUrl}/img/${primeira}-1300.webp`, inLanguage: 'pt-PT', keywords: x.tecnologias.join(', '), author: autor },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Projetos', item: `${env.siteUrl}/projetos` }, { '@type': 'ListItem', position: 2, name: x.nome }] },
    ],
    conteudo: `<article class="projeto" ${dados(zona)} data-slug="${x.slug}">
  <figure class="ecra" id="ecra">${imagem(primeira, alt(x.legendas[0]), { sizes: ECRA, ansiosa: true })}</figure>
  ${passo('anterior', 'Anterior', vizinhos.length > 2 || i > 0 ? vizinhos.at(i - 1) : null)}${passo('proximo', 'Seguinte', vizinhos.length > 2 || i < vizinhos.length - 1 ? vizinhos[(i + 1) % vizinhos.length] : null)}
  <div class="vistas tinta" role="group" aria-label="Imagens de ${esc(x.nome)}">
${x.legendas.map((l, n) => `    <button type="button" data-imagem="${x.slug}-${n + 1}" data-alt="${esc(alt(l))}" aria-pressed="${n === 0}">${esc(l)}</button>`).join('\n')}
  </div>
  <div class="painel tinta">
    <h1 class="${tamanho(x.nome.length)}">${esc(x.nome)}</h1>
    <div><p>${esc(x.descricao)}</p>${x.pontos.length ? `<ul class="pontos">${x.pontos.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}</div>
    <div><p><strong>Feito com</strong> ${x.tecnologias.map(esc).join(', ')}</p><p class="contexto">${esc(x.contexto)}</p>
      <div class="acoes">${x.ligacao ? `<a class="botao" href="${esc(x.ligacao.url)}">${esc(x.ligacao.texto)}</a>` : '<span class="privado">Código privado</span>'}<a class="botao claro" href="/" data-voltar>Voltar ao cérebro</a></div></div>
  </div>
  <nav class="vizinhos tinta" aria-label="${esc(zona.titulo)}">
    <h2>${esc(zona.titulo)}</h2>
    <ul>${vizinhos.map((v) => `<li><a href="/projetos/${v.slug}"${v === x ? ' aria-current="page"' : ''}>${esc(v.nome)}</a></li>`).join('')}</ul>
    <a class="seguinte" href="/projetos/${seguinte.projetos[0].slug}">Ir para ${esc(seguinte.titulo.toLowerCase())}</a>
  </nav>
</article>`,
  });
}

export function sobre({ cerebelo, modo }) {
  const bloco = (b) => `<h3>${esc(b.titulo)}</h3>${b.sitio ? `<p class="onde">${esc(b.sitio)}</p>` : ''}<p>${esc(b.texto)}</p>`;
  return pagina({
    titulo: `Sobre ${pessoa.nome}, developer full-stack`,
    descricao: `Quem é ${pessoa.nome}: developer web e mobile em Portugal, com estudos na ESMAD, estágio na NOS e projetos web, mobile e 3D.`,
    caminho: '/sobre',
    modo,
    lugar: cerebelo.chave,
    jsonLd: { '@context': 'https://schema.org', ...autor, description: pessoa.bio[0], alumniOf: 'ESMAD', knowsAbout: pessoa.competencias.map((c) => c.titulo) },
    conteudo: `<article class="projeto sobre tinta" ${dados(cerebelo)}>
  <div>
    <h1>Sobre mim</h1>
${pessoa.bio.map((t) => `    <p class="bio">${esc(t)}</p>`).join('\n')}
    <h2>Fala comigo</h2>
    <ul class="ligacoes">${pessoa.ligacoes.map((l) => `<li><a href="${esc(l.url)}">${esc(l.nome)}</a></li>`).join('')}</ul>
    <div class="acoes"><a class="botao" href="/" data-voltar>Voltar ao cérebro</a></div>
  </div>
  <div><h2>Estudos</h2>${pessoa.estudos.map(bloco).join('')}<h2>Experiência</h2>${pessoa.experiencia.map(bloco).join('')}</div>
  <div><h2>O que sei fazer</h2>${pessoa.competencias.map(bloco).join('')}</div>
</article>`,
  });
}

export function lista({ zonas, modo }) {
  const projetos = zonas.flatMap((z) => z.projetos);
  return pagina({
    titulo: `Todos os projetos de ${pessoa.nome}`,
    descricao: `Os ${projetos.length} projetos de ${pessoa.nome} em lista simples, arrumados por temas: sites, apps e 3D no browser.`,
    caminho: '/projetos',
    modo,
    lugar: 'lista',
    cena: false,
    jsonLd: { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: projetos.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.nome, url: `${env.siteUrl}/projetos/${p.slug}` })) },
    conteudo: `<div class="lista">
  <h1>Todos os projetos</h1>
${zonas
  .map(
    (z, i) => `  <section><header><h2>${esc(z.titulo)}</h2><p>${esc(z.area)}. ${esc(z.tema)}.</p></header><ul>
${z.projetos.map((p, n) => `    <li><a href="/projetos/${p.slug}">${imagem(capa(p), '', { sizes: '(max-width: 760px) 92vw, 30vw', ansiosa: i + n === 0 })}<h3>${esc(p.nome)}</h3></a><p>${esc(p.frase)}</p></li>`).join('\n')}
  </ul></section>`,
  )
  .join('\n')}
</div>`,
  });
}

export function erro({ modo, titulo, texto }) {
  return pagina({ titulo, descricao: texto, caminho: '/', modo, lugar: 'lista', cena: false, noindex: true, conteudo: `<div class="lista erro"><h1>${esc(titulo)}</h1><p>${esc(texto)}</p><a class="botao" href="/">Voltar ao cérebro</a></div>` });
}
