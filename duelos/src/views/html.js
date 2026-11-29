import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { FOTOS, LARGURAS, creditoFoto } from '../config/fotos.js';
import { CATEGORIAS, REGRAS, TIPOS } from '../config/site.js';
import { dataCurta } from '../utils/dates.js';

export const esc = (value = '') =>
  String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const initialData = (data) =>
  `<script type="application/json" id="initial-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

export const num = (n) => Number(n).toLocaleString('pt-PT');
export const euros = (n) => `${num(n)} €`;
export const pctTxt = (n) => `${String(n).replace('.', ',')}%`;

// "há 3 min", "há 2 h", "há 4 dias"
export function ha(iso, agora = Date.now()) {
  const s = Math.max(0, Math.round((agora - Date.parse(iso)) / 1000));
  if (s < 60) return `há ${s} s`;
  if (s < 3600) return `há ${Math.round(s / 60)} min`;
  if (s < 86400) return `há ${Math.round(s / 3600)} h`;
  return `há ${Math.round(s / 86400)} ${Math.round(s / 86400) === 1 ? 'dia' : 'dias'}`;
}

// "fecha em 3 dias", "fecha em 4 h", "fecha em 12 min"
function falta(iso, agora = Date.now()) {
  const s = Math.max(0, Math.round((Date.parse(iso) - agora) / 1000));
  if (s >= 86400) return `${Math.floor(s / 86400)} ${Math.floor(s / 86400) === 1 ? 'dia' : 'dias'}`;
  if (s >= 3600) return `${Math.floor(s / 3600)} h`;
  return `${Math.max(1, Math.floor(s / 60))} min`;
}

// Só as larguras que existem (as fotos pequenas no original não têm 1200 px)
const dir = fileURLToPath(new URL('../../public/img/fotos/', import.meta.url));
const larguras = Object.fromEntries(Object.keys(FOTOS).map((n) => [n, LARGURAS.filter((w) => existsSync(`${dir}${n}-${w}.webp`))]));
export const srcsetOf = (nome) => larguras[nome].map((w) => `/img/fotos/${nome}-${w}.webp ${w}w`).join(', ');
const base = (nome) => (larguras[nome].includes(800) ? 800 : larguras[nome].at(-1));

// Fotografia em retrato 4:5, com várias larguras e medidas reservadas
export function foto(nome, { sizes = '50vw', eager = false, cls = '', alt } = {}) {
  return `<img${cls ? ` class="${cls}"` : ''} src="/img/fotos/${nome}-${base(nome)}.webp" srcset="${srcsetOf(nome)}" sizes="${sizes}" width="800" height="1000" alt="${esc(alt ?? FOTOS[nome]?.alt ?? '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
export const preloadFoto = (nome, sizes) => (nome ? { href: `/img/fotos/${nome}-${base(nome)}.webp`, srcset: srcsetOf(nome), sizes } : null);

// Iniciais para o cartaz: "StableRonaldo" → SR, "JasonTheWeen" → JW, "Pastel de nata" → PN
export function iniciais(nome) {
  const palavras = String(nome).split(/\s+/).filter((p) => p.length > 2 || /^[A-Z]/.test(p));
  const letras = palavras.length > 1 ? palavras.map((p) => p[0]) : (String(nome).match(/[A-ZÀ-Ý0-9]/g) ?? [String(nome)[0]]);
  const r = letras.length > 2 ? [letras[0], letras.at(-1)] : letras;
  return r.join('').toUpperCase().slice(0, 2);
}

// Quem não tem fotografia com licença livre leva um cartaz desenhado: iniciais grandes na cor do lado
export function cartaz(l, chave, { alt } = {}) {
  const decorativo = alt === '';
  return `<span class="cartaz cartaz--${chave}"${decorativo ? ' aria-hidden="true"' : ` role="img" aria-label="${esc(alt ?? `Cartaz de ${l.nome}`)}"`}><span class="cartaz__i${(l.marca ?? '').length > 2 ? ' cartaz__i--3' : ''}" aria-hidden="true">${esc(l.marca ?? iniciais(l.nome))}</span><span class="cartaz__n" aria-hidden="true">${esc(l.nome)}</span></span>`;
}

// Fotografia do lado, ou o cartaz quando não há
export const retrato = (l, chave, opts = {}) => (l.foto ? foto(l.foto, opts) : cartaz(l, chave, opts));
const creditos = (d) => [d.a.foto, d.b.foto].filter(Boolean).map(creditoFoto).join(' · ');

// Selo de criador certificado
export const selo = (certificado, { texto = false } = {}) =>
  certificado ? `<span class="selo-cert" title="Criador certificado"><span aria-hidden="true">✓</span><span class="${texto ? '' : 'sr'}">${texto ? 'Certificado' : ' certificado'}</span></span>` : '';

const linhaCriador = (d) => {
  if (!d.criador) return '';
  const taxa = Math.round((d.criador.certificado ? REGRAS.comissaoCertificado : REGRAS.comissaoCriador) * 100);
  return `<p class="arena__cri">Criado por <a href="/criadores/${esc(d.criador.handle)}">@${esc(d.criador.handle)}</a> ${selo(d.criador.certificado)} · ${taxa} % dos super-votos vão para quem criou</p>`;
};

// ---------- O duelo: duas fotografias e dois tubos que enchem ----------

const tubo = (l, chave) => `<div class="col col--${chave}">
      <div class="tubo tubo--${chave}" role="img" aria-label="${esc(l.nome)}: ${pctTxt(l.pct)} dos pontos" data-tubo="${chave}">
        <div class="liq liq--gratis" data-gratis style="height:${l.enchimento.gratis}%"><i class="onda"></i></div>
        <div class="liq liq--pago" data-pago style="bottom:${l.enchimento.gratis}%;height:${l.enchimento.pago}%"></div>
        <span class="tubo__marca" aria-hidden="true"></span>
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
  if (d.vencedor === 'empate') return '<p class="arena__res arena__res--fim">Empate</p>';
  if (!d.vencedor) return '<p class="arena__res">Fechou sem votos.</p>';
  const v = d[d.vencedor];
  const p = d[d.vencedor === 'a' ? 'b' : 'a'];
  return `<p class="arena__res arena__res--fim"><span>Venceu</span> <strong>${esc(v.nome)}</strong><small>${num(v.pontos - p.pontos)} pontos de diferença</small></p>`;
};

export function arena(d, { titulo = 'h1', eager = false, horaDupla } = {}) {
  const tag = `${TIPOS[d.tipo]} · ${esc(d.categoriaNome)}`;
  const lado = (chave) => {
    const l = d[chave];
    const fim = d.estado === 'fechado' && d.vencedor && d.vencedor !== 'empate' ? (d.vencedor === chave ? ' foto--venceu' : ' foto--perdeu') : '';
    return `<div class="foto foto--${chave}${fim}">
    ${retrato(l, chave, { sizes: '(max-width: 820px) 50vw, 40vw', eager })}
    ${fim === ' foto--venceu' ? '<span class="faixa-venceu" aria-hidden="true">Venceu</span>' : ''}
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
    ${linhaCriador(d)}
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
    <div class="arena__extra" data-depois-voto hidden><button class="bt bt--peq bt--linha" type="button" data-imagem>Criar imagem para partilhar</button></div>
  </div>
  ${lado('b')}
  ${creditos(d) ? `<p class="arena__cred">Fotos: ${esc(creditos(d))}</p>` : '<p class="arena__cred">Sem fotografias com licença livre: cartazes desenhados pelo Duelos.</p>'}
</section>`;
}

// Barra dos dois lados: azul à esquerda, dourado à direita, com a parte paga às riscas
export function barra(d, { rotulos = true } = {}) {
  const total = d.totalPontos || 1;
  const seg = (l, chave) => {
    const gratis = (l.gratis * REGRAS.pontosGratis) / total * 100;
    const pago = Math.max(0, l.pontos / total * 100 - gratis);
    return chave === 'a'
      ? `<i class="bar__g bar__g--a" style="width:${gratis.toFixed(2)}%"></i><i class="bar__p bar__p--a" style="width:${pago.toFixed(2)}%"></i>`
      : `<i class="bar__p bar__p--b" style="width:${pago.toFixed(2)}%"></i><i class="bar__g bar__g--b" style="width:${gratis.toFixed(2)}%"></i>`;
  };
  const vazio = !d.totalPontos;
  return `<span class="bar${vazio ? ' bar--vazia' : ''}" role="img" aria-label="${esc(d.a.nome)} ${pctTxt(d.a.pct)}, ${esc(d.b.nome)} ${pctTxt(d.b.pct)}">${vazio ? '' : seg(d.a, 'a') + seg(d.b, 'b')}</span>${rotulos ? `<span class="bar__r"><b class="cor-a">${vazio ? '—' : pctTxt(d.a.pct)}</b><b class="cor-b">${vazio ? '—' : pctTxt(d.b.pct)}</b></span>` : ''}`;
}

const estadoChip = (d) => {
  if (d.estado === 'aberto') return `<span class="chip-e chip-e--aberto"><i></i>Aberto · fecha em ${falta(d.fim)}</span>`;
  if (d.estado === 'agendado') return `<span class="chip-e chip-e--agendado">Abre ${esc(dataCurta(d.inicio))}</span>`;
  const venc = d.vencedor && d.vencedor !== 'empate' ? d[d.vencedor].nome : null;
  return `<span class="chip-e chip-e--fechado">${venc ? `🏆 Venceu ${esc(venc)}` : d.vencedor === 'empate' ? 'Empate' : 'Fechado'}</span>`;
};

// Cartão de um duelo para as listas: as duas fotografias cortadas na diagonal e a barra dos pontos
export function cartao(d, { h = 'h3' } = {}) {
  return `<li class="dc dc--${d.estado}">
    <a href="/duelos/${d.slug}" class="dc__a">
      <span class="dc__f" aria-hidden="true">
        <span class="dc__img dc__img--a">${retrato(d.a, 'a', { sizes: '(max-width: 700px) 60vw, 240px', alt: '' })}</span>
        <span class="dc__img dc__img--b">${retrato(d.b, 'b', { sizes: '(max-width: 700px) 60vw, 240px', alt: '' })}</span>
        <span class="dc__vs">VS</span>
        ${estadoChip(d)}
      </span>
      <span class="dc__tx">
        <small>${TIPOS[d.tipo]} · ${esc(d.categoriaNome)}</small>
        ${d.criador ? `<span class="dc__cri">por @${esc(d.criador.handle)}${d.criador.certificado ? ' <span class="selo-cert selo-cert--mini" aria-label="certificado">✓</span>' : ''}</span>` : ''}
        <${h} class="dc__t">${esc(d.a.nome)} <span>vs</span> ${esc(d.b.nome)}</${h}>
        <span class="dc__p">${esc(d.pergunta)}</span>
        ${barra(d)}
      </span>
    </a>
  </li>`;
}

export const cartoes = (lista, opts) => `<ul class="dcs">${lista.map((d) => cartao(d, opts)).join('')}</ul>`;

// Mosaico das categorias, com uma fotografia e quantos duelos tem cada uma
export function categoriasGrelha(contagem) {
  return `<ul class="cats">${CATEGORIAS.map(
    (c) => `<li><a class="cat" href="/duelos?categoria=${c.slug}">${c.foto ? foto(c.foto, { sizes: '(max-width: 700px) 50vw, 300px', alt: '' }) : ((p) => `<span class="cat__sem" aria-hidden="true" style="--n:${p.length}">${esc(p)}</span>`)(c.nome.includes(' e ') ? c.nome.split(/[ ,]/)[0] : c.nome)}<span class="cat__tx"><b>${esc(c.nome)}</b><small>${contagem[c.slug]?.abertos ? `${contagem[c.slug].abertos} ${contagem[c.slug].abertos === 1 ? 'duelo aberto' : 'duelos abertos'}` : `${contagem[c.slug]?.total ?? 0} ${contagem[c.slug]?.total === 1 ? 'duelo' : 'duelos'}`}</small></span></a></li>`,
  ).join('')}</ul>`;
}

// Gráfico da evolução: a linha é a parte do lado A; por baixo é azul, por cima dourado
export function grafico(d, pontos) {
  if (pontos.length < 2) return `<p class="vazio">O gráfico aparece quando o duelo tiver votos ao longo do tempo.</p>`;
  const W = 640;
  const H = 220;
  const pad = { l: 8, r: 8, t: 10, b: 26 };
  const passo = Math.ceil(pontos.length / 120);
  const amostra = pontos.filter((_, i) => i % passo === 0 || i === pontos.length - 1);
  const t0 = Date.parse(amostra[0].t);
  const t1 = Date.parse(amostra.at(-1).t);
  const x = (t) => pad.l + ((Date.parse(t) - t0) / Math.max(1, t1 - t0)) * (W - pad.l - pad.r);
  const quota = (p) => (p.a + p.b ? p.a / (p.a + p.b) : 0.5);
  // A escala vertical aproxima-se da zona onde o duelo andou (sempre com os 50 % à vista), com as marcas à esquerda
  const quotas = amostra.map(quota);
  const folga = Math.max(0.1, (Math.max(...quotas) - Math.min(...quotas)) * 0.25);
  const lo = Math.max(0, Math.min(0.5, ...quotas) - folga);
  const hi = Math.min(1, Math.max(0.5, ...quotas) + folga);
  const y = (q) => pad.t + (1 - (q - lo) / (hi - lo)) * (H - pad.t - pad.b);
  const linha = amostra.map((p, i) => `${i ? 'L' : 'M'}${x(p.t).toFixed(1)},${y(quota(p)).toFixed(1)}`).join(' ');
  const base = H - pad.b;
  const area = `${linha} L${x(amostra.at(-1).t).toFixed(1)},${base} L${x(amostra[0].t).toFixed(1)},${base} Z`;
  const primeiro = Math.round(quota(amostra[0]) * 1000) / 10;
  const ultimo = Math.round(quota(amostra.at(-1)) * 1000) / 10;
  const label = `Evolução: ${d.a.nome} começou com ${pctTxt(primeiro)} dos pontos e ${d.estado === 'fechado' ? 'acabou' : 'está'} com ${pctTxt(ultimo)}; ${d.b.nome} com ${pctTxt(Math.round((100 - ultimo) * 10) / 10)}.`;
  return `<figure class="graf">
  <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}" preserveAspectRatio="none">
    <rect x="${pad.l}" y="${pad.t}" width="${W - pad.l - pad.r}" height="${H - pad.t - pad.b}" class="graf__b"/>
    <path d="${area}" class="graf__a"/>
    <path d="${linha}" class="graf__l" vector-effect="non-scaling-stroke"/>
    <line x1="${pad.l}" x2="${W - pad.r}" y1="${y(0.5)}" y2="${y(0.5)}" class="graf__m" vector-effect="non-scaling-stroke"/>
  </svg>
  <span class="graf__y" aria-hidden="true"><span style="top:${((y(hi) / H) * 100).toFixed(1)}%">${Math.round(hi * 100)}%</span><span style="top:${((y(0.5) / H) * 100).toFixed(1)}%">50%</span><span style="top:${((y(lo) / H) * 100).toFixed(1)}%">${Math.round(lo * 100)}%</span></span>
  <figcaption><span>${esc(dataCurta(amostra[0].t))}</span><span class="graf__leg"><i class="cor-a">■</i> ${esc(d.a.nome)} <i class="cor-b">■</i> ${esc(d.b.nome)} · a escala é a parte de ${esc(d.a.nome)}; o tracejado é o empate</span><span>${d.estado === 'fechado' ? esc(dataCurta(amostra.at(-1).t)) : 'agora'}</span></figcaption>
</figure>`;
}

// Os números do duelo, lado a lado
export function estatisticas(d) {
  const linha = (rotulo, a, b) => `<tr><th scope="row">${rotulo}</th><td class="cor-a">${a}</td><td class="cor-b">${b}</td></tr>`;
  const pagoPct = (l) => (l.pontos ? pctTxt(Math.round(((l.pontos - l.gratis) / l.pontos) * 1000) / 10) : '0%');
  return `<table class="stats">
    <caption class="sr">Números do duelo</caption>
    <thead><tr><td></td><th scope="col" class="cor-a">${esc(d.a.nome)}</th><th scope="col" class="cor-b">${esc(d.b.nome)}</th></tr></thead>
    <tbody>
      ${linha('Pontos', num(d.a.pontos), num(d.b.pontos))}
      ${linha('Parte dos pontos', pctTxt(d.a.pct), pctTxt(d.b.pct))}
      ${linha('Votos grátis', num(d.a.gratis), num(d.b.gratis))}
      ${linha('Super-votos', num(d.a.super), num(d.b.super))}
      ${linha('Pontos vindos de super-votos', pagoPct(d.a), pagoPct(d.b))}
    </tbody>
  </table>`;
}

export const vazio = (texto) => `<p class="vazio">${texto}</p>`;

export const cabSec = (id, kicker, titulo, link) =>
  `<div class="sec__cab"><div><p class="sec__k">${kicker}</p><h2 class="sec__t" id="${id}">${titulo}</h2></div>${link ? `<a class="lk-seta" href="${link[0]}">${link[1]} <span aria-hidden="true">→</span></a>` : ''}</div>`;
