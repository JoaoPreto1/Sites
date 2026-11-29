import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { FOTOS, LARGURAS, creditoFoto } from '../config/fotos.js';
import { REGRAS, TIPOS } from '../config/site.js';
import { dataCurta } from '../utils/dates.js';

export const esc = (value = '') =>
  String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const initialData = (data) =>
  `<script type="application/json" id="initial-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

export const num = (n) => Number(n).toLocaleString('pt-PT');
export const euros = (n) => `${num(n)} €`;
export const pctTxt = (n) => `${String(n).replace('.', ',')}%`;

// Só as larguras que existem (as fotos pequenas no original não têm 1200 px)
const dir = fileURLToPath(new URL('../../public/img/fotos/', import.meta.url));
const larguras = Object.fromEntries(Object.keys(FOTOS).map((n) => [n, LARGURAS.filter((w) => existsSync(`${dir}${n}-${w}.webp`))]));
export const srcsetOf = (nome) => larguras[nome].map((w) => `/img/fotos/${nome}-${w}.webp ${w}w`).join(', ');
const base = (nome) => (larguras[nome].includes(800) ? 800 : larguras[nome].at(-1));

// Fotografia em retrato 4:5, com várias larguras e medidas reservadas
export function foto(nome, { sizes = '50vw', eager = false, cls = '', alt } = {}) {
  return `<img${cls ? ` class="${cls}"` : ''} src="/img/fotos/${nome}-${base(nome)}.webp" srcset="${srcsetOf(nome)}" sizes="${sizes}" width="800" height="1000" alt="${esc(alt ?? FOTOS[nome]?.alt ?? '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
export const preloadFoto = (nome, sizes) => ({ href: `/img/fotos/${nome}-${base(nome)}.webp`, srcset: srcsetOf(nome), sizes });

// ---------- O duelo: duas fotografias e dois tubos que enchem ----------

const tubo = (l, chave) => `<div class="col col--${chave}">
      <div class="tubo tubo--${chave}" role="img" aria-label="${esc(l.nome)}: ${pctTxt(l.pct)} dos pontos" data-tubo="${chave}">
        <div class="liq liq--gratis" data-gratis style="height:${l.enchimento.gratis}%"><i class="onda"></i></div>
        <div class="liq liq--pago" data-pago style="bottom:${l.enchimento.gratis}%;height:${l.enchimento.pago}%"></div>
      </div>
      <p class="col__pct" data-pct="${chave}">${pctTxt(l.pct)}</p>
      <p class="col__nums"><span data-gratis-n="${chave}">${num(l.gratis)}</span> votos<br><span data-super-n="${chave}">${num(l.super)}</span> super-votos</p>
    </div>`;

// Nomes compridos ("Pastel de nata") ficam só com a primeira palavra no botão; o resto vai para os leitores de ecrã
function nomeCurto(nome) {
  const espaco = nome.indexOf(' ');
  if (nome.length <= 12 || espaco < 0) return esc(nome);
  return `${esc(nome.slice(0, espaco))}<span class="sr">${esc(nome.slice(espaco))}</span>`;
}

const botoes = (d, chave, l) =>
  d.estado === 'aberto'
    ? `<div class="bts">
        <button class="bt bt--voto" type="button" data-votar="${chave}">Votar <span class="sr">em </span>${nomeCurto(l.nome)}</button>
        <a class="bt bt--super" href="/super-voto/${d.slug}?lado=${chave}" data-super="${chave}">Super-voto <span class="sr">para ${esc(l.nome)}</span><small>1 € = ${REGRAS.pontosSuperVoto} votos</small></a>
      </div>`
    : '';

const resultado = (d) => {
  if (d.estado === 'agendado') return `<p class="arena__res">Abre ${esc(dataCurta(d.inicio))}. Volte para votar.</p>`;
  if (d.estado !== 'fechado') return '';
  if (d.vencedor === 'empate') return '<p class="arena__res">Empate.</p>';
  return `<p class="arena__res">Venceu <strong>${esc(d[d.vencedor].nome)}</strong></p>`;
};

export function arena(d, { titulo = 'h1', eager = false, horaDupla } = {}) {
  const tag = `${TIPOS[d.tipo]} · ${esc(d.categoriaNome)}`;
  const lado = (chave) => {
    const l = d[chave];
    return `<div class="foto foto--${chave}">
    ${foto(l.foto, { sizes: '(max-width: 820px) 50vw, 40vw', eager })}
    <p class="foto__nome${l.nome.length > 9 ? ' foto__nome--longo' : ''}"><small>${esc(l.sub)}</small><span>${esc(l.nome)}</span></p>
  </div>`;
  };
  const relogio = d.estado === 'fechado' ? '' : `<div class="relogio" data-relogio="${esc(d.estado === 'agendado' ? d.inicio : d.fim)}" role="timer" aria-label="${d.estado === 'agendado' ? 'Abre' : 'Fecha'} ${esc(dataCurta(d.estado === 'agendado' ? d.inicio : d.fim))}">
      <p class="relogio__t">${d.estado === 'agendado' ? 'Abre em' : 'Fecha em'}</p>
      <div class="relogio__n" aria-hidden="true"><span><b data-r="d">0</b>dias</span><span><b data-r="h">00</b>horas</span><span><b data-r="m">00</b>min</span><span><b data-r="s">00</b>seg</span></div>
    </div>`;
  return `<section class="arena arena--${d.estado}" data-duelo="${esc(d.slug)}" aria-labelledby="t-${esc(d.slug)}">
  ${lado('a')}
  <div class="arena__c">
    ${horaDupla?.ativa && d.estado === 'aberto' ? `<p class="dobro" data-dobro>⚡ Hora dupla: super-votos valem 2× · acaba às <span data-dobro-fim>${new Date(horaDupla.fim).toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Lisbon' })}</span></p>` : ''}
    <p class="arena__tag">${tag}</p>
    <${titulo} class="arena__t" id="t-${esc(d.slug)}">${esc(d.pergunta)} <span class="sr">${esc(d.a.nome)} ou ${esc(d.b.nome)}</span></${titulo}>
    ${relogio}
    ${resultado(d)}
    <div class="tubos">
      ${tubo(d.a, 'a')}
      <span class="tubos__vs" aria-hidden="true">VS</span>
      ${tubo(d.b, 'b')}
    </div>
    <p class="legenda"><span><i class="leg leg--gratis"></i>votos grátis</span><span><i class="leg leg--pago"></i>super-votos</span></p>
    <div class="arena__bts">${botoes(d, 'a', d.a)}${botoes(d, 'b', d.b)}</div>
    <p class="arena__msg" data-msg aria-live="polite"></p>
  </div>
  ${lado('b')}
  <p class="arena__cred">Fotos: ${esc(creditoFoto(d.a.foto))} · ${esc(creditoFoto(d.b.foto))}</p>
</section>`;
}

// Cartão pequeno para listas (outros duelos, arquivo)
export function cartao(d) {
  const venc = d.vencedor && d.vencedor !== 'empate' ? d[d.vencedor].nome : null;
  const estado = d.estado === 'fechado' ? (venc ? `Venceu ${esc(venc)} · ${pctTxt(d[d.vencedor].pct)}` : 'Empate') : d.estado === 'agendado' ? `Abre ${esc(dataCurta(d.inicio))}` : `Aberto · fecha ${esc(dataCurta(d.fim))}`;
  return `<li class="card card--${d.estado}">
    <a href="/duelos/${d.slug}">
      <span class="card__f">${foto(d.a.foto, { sizes: '96px', alt: '' })}${foto(d.b.foto, { sizes: '96px', alt: '' })}</span>
      <span class="card__tx"><small>${TIPOS[d.tipo]} · ${esc(d.categoriaNome)}</small><b>${esc(d.a.nome)} vs ${esc(d.b.nome)}</b><span>${estado}</span>
      <span class="mini" aria-hidden="true"><i style="width:${d.a.pct}%"></i></span></span>
    </a>
  </li>`;
}

export const vazio = (texto) => `<p class="vazio">${texto}</p>`;
