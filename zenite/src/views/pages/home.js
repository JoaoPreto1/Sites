import { AUDIENCES, DOME_CAPACITY, DOME_RINGS, KINDS, SHOWS, SITE } from '../../config/site.js';
import { dayLong, dayShort, dayTab } from '../../utils/dates.js';
import { moonSvg } from '../../utils/moon.js';
import { art, esc, fillBar, freeLabel, num, secHead } from '../html.js';

export const phaseIndex = (moon) => Math.round((moon.angle / (Math.PI * 2)) * 8) % 8;
export const posterSrcset = (k) => [480, 800, 1200].map((w) => `/img/arte/lua-fase-${k}-${w}.webp ${w}w`).join(', ');
export const POSTER_SIZES = '(max-width: 1000px) 92vw, 44vw';

export const sessionRow = (s, { hot = false, showDay = false } = {}) => {
  const closed = !s.bookable;
  return `<li class="srow${hot ? ' srow--hot' : ''}${closed ? ' srow--off' : ''}">
  <span class="srow__tm">${showDay ? `<small>${esc(dayShort(s.date))}</small>` : ''}${s.time}</span>
  <a class="srow__t" href="/sessoes/${s.show}">${esc(s.title)}</a>
  <span class="srow__ty num">${esc(s.kindLabel)} · ${esc(AUDIENCES[s.audience])} · ${s.minAge}+</span>
  <span class="srow__lot">${fillBar(s)}<span class="num">${freeLabel(s)}</span></span>
  ${s.bookable ? `<a class="srow__go" href="/reservar?sessao=${encodeURIComponent(s.id)}" aria-label="Reservar ${esc(s.title)}, ${esc(dayShort(s.date))} às ${s.time}"><span aria-hidden="true">→</span></a>` : '<span class="srow__go srow__go--off" aria-hidden="true">—</span>'}
</li>`;
};

export const sessionList = (list, opts = {}) =>
  list.length ? `<ol class="sched">${list.map((s, i) => sessionRow(s, { ...opts, hot: opts.hotId === s.id })).join('')}</ol>` : '<p class="vazio">Não há sessões neste dia.</p>';

export const moonTable = (skyData, rows = 'full') => {
  const { moon, nextFull, nextNew, roof } = skyData;
  const items = [
    ['Fase', moon.name],
    ['Iluminada', `${moon.illumination}%`],
    ['Idade', `${String(moon.age).replace('.', ',')} dias`],
    ['Próxima cheia', dayShort(nextFull)],
    ['Próxima nova', dayShort(nextNew)],
  ];
  if (rows === 'full') items.push(['Telhado hoje', roof.label]);
  return `<dl class="dados">${items.map(([k, v]) => `<div><dt class="num">${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
};

export const nightsStrip = (nights, roofDays = []) => `<ol class="noites">${nights
  .map((m, i) => {
    const t = dayTab(m.date);
    const roof = roofDays.includes(m.date);
    return `<li class="noite${i === 0 ? ' noite--hoje' : ''}">${moonSvg(m.date, 64)}<span class="noite__d num">${i === 0 ? 'HOJE' : t.wd} ${t.n}</span><span class="noite__p">${m.illumination}%</span>${roof ? '<span class="noite__t num">telhado</span>' : ''}</li>`;
  })
  .join('')}</ol>`;

export const showCard = (show, i) => `<li class="esp">
  <a href="/sessoes/${show.slug}">
    <span class="esp__im">${art(show.art, { sizes: '(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 31vw' })}</span>
    <span class="esp__n num">${num(i + 1)}</span>
    <span class="esp__t">${esc(show.title)}</span>
    <span class="esp__m num">${esc(KINDS[show.kind].label)} · ${show.minutes} min · ${show.minAge}+</span>
  </a>
</li>`;

// A sala vista de cima: os cinco anéis de cadeiras à volta do projetor, desenhados como uma planta técnica
export function domePlan() {
  const C = 200;
  const rings = DOME_RINGS.map((r, i) => {
    const R = 62 + i * 26;
    const dots = Array.from({ length: r.seats }, (_, k) => {
      const a = (k / r.seats) * Math.PI * 2 - Math.PI / 2;
      return `<circle cx="${(C + Math.cos(a) * R).toFixed(1)}" cy="${(C + Math.sin(a) * R).toFixed(1)}" r="4.2"/>`;
    }).join('');
    return `<g class="planta__anel"><circle cx="${C}" cy="${C}" r="${R}" class="planta__guia"/>${dots}<text x="${C + 4}" y="${C - R - 8}" class="planta__l">${r.row}</text></g>`;
  }).join('');
  return `<svg class="planta" viewBox="0 0 400 400" role="img" aria-label="Planta da sala: ${DOME_CAPACITY} cadeiras em cinco anéis à volta do projetor">
  <circle cx="${C}" cy="${C}" r="190" class="planta__cup"/>
  ${rings}
  <circle cx="${C}" cy="${C}" r="22" class="planta__proj"/>
  <path d="M${C} ${C}L${C + 150} ${C - 150}" class="planta__cota"/>
</svg>`;
}

export function homeBody({ sky, day, dayLabel, hotId, roofDays, poster }) {
  const { moon } = sky;
  return `<section class="heroi" data-heroi>
  <div class="heroi__tx">
    <p class="num v">${esc(SITE.tagline.toUpperCase())} — ${SITE.lat} ${SITE.lon}</p>
    <h1>A Lua<br> esta<br> noite <sup>${moon.illumination}%</sup></h1>
    <p class="heroi__sub"><strong>Uma cúpula de ${SITE.domeSize} metros e um telescópio no telhado.</strong> Vê o céu projetado lá dentro e depois sobe para ver o verdadeiro.</p>
    <p class="heroi__ac"><a class="bt" href="/sessoes">Ver as sessões de hoje</a><a class="bt bt--linha" href="/ceu">O céu desta noite</a></p>
  </div>
  <figure class="lua" data-lua data-angle="${moon.angle.toFixed(4)}">
    <img class="lua__poster" src="/img/arte/lua-fase-${poster}-800.webp" srcset="${posterSrcset(poster)}" sizes="${POSTER_SIZES}" width="1200" height="1200" alt="A Lua desta noite: ${esc(moon.name.toLowerCase())}, ${moon.illumination}% iluminada" fetchpriority="high">
    <svg class="lua__orbita" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="50" rx="49" ry="18" transform="rotate(-16 50 50)"/><ellipse cx="50" cy="50" rx="49.5" ry="26" transform="rotate(-8 50 50)" class="tr"/><circle r="1.4" class="sat"><animateMotion dur="14s" repeatCount="indefinite" path="M99 50 A49 18 0 1 1 1 50 A49 18 0 1 1 99 50" rotate="auto"/></circle></svg>
    <figcaption class="sr">A Lua em 3D, com a fase de hoje. Arraste para rodar.</figcaption>
  </figure>
  <aside class="heroi__dados" aria-label="A Lua hoje">${moonTable(sky)}</aside>
</section>

<section class="sec">
  ${secHead({ n: '01', label: 'Sessões', title: `${esc(dayLabel)} na cúpula.`, lead: 'Cada sessão dura entre 25 e 90 minutos. A barra mostra quanto da sala já está ocupado.' })}
  ${sessionList(day, { hotId })}
  <p class="sec__mais"><a class="lk" href="/sessoes">Programa dos próximos sete dias <span aria-hidden="true">→</span></a></p>
</section>

<section class="sec">
  ${secHead({ n: '02', label: 'O céu', title: 'As próximas oito noites.', lead: 'As melhores noites para observar são as de Lua fina: a luz dela apaga as estrelas mais fracas. Às sextas e sábados subimos ao telhado.' })}
  ${nightsStrip(sky.nights, roofDays)}
  <p class="sec__mais"><a class="lk" href="/ceu">O céu deste mês e o que procurar <span aria-hidden="true">→</span></a></p>
</section>

<section class="sec">
  ${secHead({ n: '03', label: 'Espetáculos', title: 'Sete viagens, uma cadeira.', lead: 'Todas as sessões da cúpula são feitas por nós, com o céu calculado para Coimbra e para o dia em que vens.' })}
  <ol class="esps">${SHOWS.map(showCard).join('')}</ol>
</section>

<section class="sec sec--cupula">
  ${secHead({ n: '04', label: 'A sala', title: 'Escolhe onde te sentas.', lead: `${DOME_CAPACITY} cadeiras reclináveis em cinco anéis à volta do projetor. Ao reservar, escolhes o lugar num mapa como este.` })}
  <div class="cupula">
    <div class="cupula__pl">${domePlan()}</div>
    <ol class="cupula__notas">
      <li><span class="num">A — B</span><p><strong>Perto do projetor.</strong> O céu fica todo por cima de ti. Bom para quem quer sentir que está lá dentro.</p></li>
      <li><span class="num">C</span><p><strong>A fila do meio.</strong> A que recomendamos na primeira visita: vê-se a cúpula inteira sem rodar a cabeça.</p></li>
      <li><span class="num">D — E</span><p><strong>Junto à parede.</strong> Mais fácil de entrar e sair, boa para quem vem com crianças pequenas.</p></li>
      <li><span class="num">Ø ${SITE.domeSize} m</span><p><strong>A cúpula.</strong> Projeção de 8K em toda a superfície, com som à volta.</p></li>
    </ol>
  </div>
</section>

<section class="sec duo">
  <a class="duo__c duo__c--esc" href="/observatorio">
    <span class="num v">05 — Observatório</span>
    <span class="duo__t">Sexta e sábado,<br>no telhado.</span>
    <span class="duo__p">Um telescópio de 40 cm, vinte pessoas e o céu verdadeiro. Se estiver tapado, devolvemos o bilhete.</span>
    <span class="lk">Saber mais <span aria-hidden="true">→</span></span>
  </a>
  <a class="duo__c" href="/escolas">
    <span class="num v">06 — Escolas</span>
    <span class="duo__t">Uma turma,<br>uma galáxia.</span>
    <span class="duo__p">Sessões para cada ciclo, ligadas ao programa, de manhã antes de abrirmos ao público.</span>
    <span class="lk">Pedir uma visita <span aria-hidden="true">→</span></span>
  </a>
</section>`;
}

export const homeDescription = (sky, day) =>
  `Planetário e observatório em Coimbra. Hoje a Lua está ${sky.moon.illumination}% iluminada (${sky.moon.name.toLowerCase()}). ${day.length} sessões na cúpula de ${SITE.domeSize} metros, lugares escolhidos num mapa da sala e noites de observação no telhado.`;

export { dayLong };
