import { EXPEDITIONS, GUIDES, LEVELS, SITE, levelOf } from '../../config/site.js';
import { esc, euros, levelDots, metres, pageHead, photo } from '../html.js';
import { departureRow, expeditionCard } from './home.js';

export function listBody({ level, nextByslug }) {
  const shown = level ? EXPEDITIONS.filter((e) => e.level === level) : EXPEDITIONS;
  return `${pageHead({ kicker: 'Expedições', title: 'Do primeiro<br>trilho ao<br>Mont Blanc.', lead: 'Cinco montanhas, cada uma com o seu nível. Escolhe pela altura, pelos dias ou pelo que já fizeste antes.', crumbs: [['Expedições']], photo: 'glaciar' })}
<section class="sec sec--claro">
  <div class="filtros" role="group" aria-label="Nível">
    <a class="chip${!level ? ' chip--on' : ''}" href="/expedicoes"${!level ? ' aria-current="true"' : ''}>Todas</a>
    ${LEVELS.map((l) => `<a class="chip${level === l.n ? ' chip--on' : ''}" href="/expedicoes?nivel=${l.n}"${level === l.n ? ' aria-current="true"' : ''}>${l.n} · ${esc(l.label)}</a>`).join('')}
  </div>
  ${shown.length ? `<ol class="exps">${shown.map((e) => expeditionCard(e, nextByslug[e.slug])).join('')}</ol>` : '<p class="vazio">Não há expedições deste nível.</p>'}
</section>`;
}

// Perfil de altitude: um ponto por dia, com a altitude máxima de cada dia
function profile(e) {
  const W = 1000, H = 280, pad = 40;
  const max = Math.max(...e.itinerary.map((d) => d.alt));
  const xs = (i) => pad + (i * (W - pad * 2)) / (e.itinerary.length - 1);
  const ys = (a) => H - 30 - (a / max) * (H - 80);
  const pts = e.itinerary.map((d, i) => [xs(i), ys(d.alt)]);
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const area = `${line} L${xs(e.itinerary.length - 1)} ${H - 30} L${pad} ${H - 30}Z`;
  return `<svg class="perfil" viewBox="0 0 ${W} ${H}" role="img" aria-label="Perfil de altitude: ${e.itinerary.map((d) => `dia ${d.day}, ${metres(d.alt)}`).join('; ')}">
  <defs><linearGradient id="pf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".35"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>
  ${[0.25, 0.5, 0.75, 1].map((f) => `<line class="perfil__g" x1="${pad}" x2="${W - pad}" y1="${ys(max * f)}" y2="${ys(max * f)}"/><text class="perfil__gt" x="${W - pad + 6}" y="${ys(max * f) + 4}">${metres(Math.round((max * f) / 100) * 100)}</text>`).join('')}
  <path d="${area}" fill="url(#pf)"/><path d="${line}" class="perfil__l"/>
  ${pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${e.itinerary[i].alt === max ? 8 : 5}" class="perfil__p${e.itinerary[i].alt === max ? ' perfil__p--cume' : ''}"/><text x="${x}" y="${H - 8}" text-anchor="middle" class="perfil__d">Dia ${i + 1}</text>`).join('')}
</svg>`;
}

export function detailBody({ e, departures }) {
  const level = levelOf(e.level);
  const guides = GUIDES.filter((g) => g.mountains.includes(e.slug));
  return `<section class="exp-top">
  <div class="exp-top__f">${photo(e.photos[0], { sizes: '100vw', eager: true })}</div>
  <div class="exp-top__tx">
    <nav class="migalhas" aria-label="Caminho"><a href="/">Início</a><span aria-hidden="true">/</span><a href="/expedicoes">Expedições</a><span aria-hidden="true">/</span><span aria-current="page">${esc(e.name)}</span></nav>
    <p class="mono">${esc(e.region)}</p>
    <h1>${esc(e.name)}</h1>
    <p class="exp-top__alt">${metres(e.summit)}</p>
  </div>
  <dl class="factos">
    <div><dt class="mono">Nível</dt><dd>${levelDots(e.level)} ${esc(level.label)}</dd></div>
    <div><dt class="mono">Duração</dt><dd>${e.days} dias</dd></div>
    <div><dt class="mono">Grupo</dt><dd>Até ${e.groupMax} pessoas</dd></div>
    <div><dt class="mono">Guias</dt><dd>1 para ${e.ratio}</dd></div>
    <div><dt class="mono">Preço</dt><dd>${euros(e.price)}</dd></div>
  </dl>
</section>

<section class="sec sec--claro exp-intro">
  <p class="exp-intro__lead">${esc(e.lead)}</p>
  <div class="exp-intro__tx"><p>${esc(e.text)}</p><p class="nota">${esc(level.text)}</p></div>
  <div class="exp-intro__f">${photo(e.photos[1], { sizes: '(max-width: 900px) 100vw, 40vw' })}</div>
</section>

<section class="sec sec--claro">
  <div class="sec__cab"><p class="mono">Dia a dia</p><h2>O plano.</h2><p>O perfil mostra a altitude mais alta de cada dia. O dia de reserva só se usa se o tempo não deixar subir.</p></div>
  ${profile(e)}
  <ol class="dias">${e.itinerary.map((d) => `<li><span class="dias__n mono">Dia ${d.day}</span><h3>${esc(d.title)}</h3><p>${esc(d.text)}</p><span class="dias__a">${metres(d.alt)}</span></li>`).join('')}</ol>
</section>

<section class="sec sec--claro listas">
  <div><h2 class="mono">Incluído</h2><ul class="lista lista--sim">${e.includes.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>
  <div><h2 class="mono">Não incluído</h2><ul class="lista lista--nao">${e.excludes.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>
  <div><h2 class="mono">Trazes tu</h2><ul class="lista">${e.gear.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>
</section>

<section class="sec sec--claro" id="datas">
  <div class="sec__cab"><p class="mono">Datas</p><h2>Escolhe<br>a saída.</h2><p>O sinal é de ${SITE.depositPct}%. O resto paga-se até 30 dias antes da partida.</p></div>
  ${departures.length ? `<ol class="saidas">${departures.map(departureRow).join('')}</ol>` : '<p class="vazio">Ainda não há datas marcadas para esta expedição.</p>'}
</section>

<section class="sec sec--claro">
  <div class="sec__cab"><p class="mono">Quem vai</p><h2>Os guias<br>desta montanha.</h2></div>
  <ol class="guias">${guides.map((g) => `<li><span class="guias__mono" aria-hidden="true">${g.initials}</span><h3>${esc(g.name)}</h3><p class="mono">${esc(g.cert)}</p><p>${esc(g.text)}</p></li>`).join('')}</ol>
</section>`;
}
