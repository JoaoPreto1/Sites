import { AUDIENCES, KINDS, SHOWS, TICKETS } from '../../config/site.js';
import { dayLong, dayShort, dayTab } from '../../utils/dates.js';
import { art, esc, euros, num, pageHead, secHead } from '../html.js';
import { sessionList, sessionRow, showCard } from './home.js';

const FILTERS = [['', 'Tudo'], ...Object.entries(AUDIENCES)];

export function programBody({ date, week, list, audience }) {
  const qs = (d, a) => {
    const p = new URLSearchParams();
    if (d) p.set('dia', d);
    if (a) p.set('publico', a);
    const s = p.toString();
    return `/sessoes${s ? `?${s}` : ''}`;
  };
  const shown = audience ? list.filter((s) => s.audience === audience) : list;
  return `${pageHead({ n: '01', label: 'Sessões', title: 'Programa.', lead: 'Escolhe o dia, depois a sessão. Os lugares escolhem-se no mapa da sala, a seguir.', crumbs: [['Sessões']] })}
<section class="sec sec--prog">
  <nav class="dias" aria-label="Dias">${week
    .map((d) => {
      const t = dayTab(d.date);
      const on = d.date === date;
      return d.open
        ? `<a class="dia${on ? ' dia--on' : ''}" href="${qs(d.date, audience)}"${on ? ' aria-current="date"' : ''}><span class="num">${t.wd}</span><b>${t.n}</b><span class="num">${d.count} sessões</span></a>`
        : `<span class="dia dia--off"><span class="num">${t.wd}</span><b>${t.n}</b><span class="num">Fechado</span></span>`;
    })
    .join('')}</nav>
  <div class="filtros" role="group" aria-label="Público">${FILTERS.map(([key, label]) => `<a class="chip${audience === key ? ' chip--on' : ''}" href="${qs(date, key)}"${audience === key ? ' aria-current="true"' : ''}>${label}</a>`).join('')}</div>
  <h2 class="prog__dia">${esc(dayLong(date))}</h2>
  ${shown.length ? sessionList(shown) : `<p class="vazio">${list.length ? 'Não há sessões para este público neste dia. <a class="lk" href="' + qs(date, '') + '">Ver todas</a>' : 'À segunda-feira o planetário está fechado para manutenção.'}</p>`}
</section>
<section class="sec">
  ${secHead({ n: '02', label: 'Espetáculos', title: 'O que está em cena.', lead: 'Cada espetáculo repete-se ao longo da semana em horas diferentes.' })}
  <ol class="esps">${SHOWS.map(showCard).join('')}</ol>
</section>`;
}

export function showBody({ show, upcoming, index }) {
  const kind = KINDS[show.kind];
  return `<section class="esp-cab">
  <div class="esp-cab__tx">
    <nav class="migalhas" aria-label="Caminho"><a href="/">Início</a><span aria-hidden="true">/</span><a href="/sessoes">Sessões</a><span aria-hidden="true">/</span><span aria-current="page">${esc(show.title)}</span></nav>
    <p class="num v">${num(index + 1)} — ${esc(kind.label)}</p>
    <h1>${esc(show.title)}</h1>
    <p class="esp-cab__lead">${esc(show.lead)}</p>
  </div>
  <div class="esp-cab__im">${art(show.art, { sizes: '(max-width: 760px) 100vw, 50vw', eager: true })}</div>
</section>
<section class="sec esp-corpo">
  <div class="esp-corpo__tx">${show.text.map((p) => `<p>${esc(p)}</p>`).join('')}
    <h2 class="num">Vais sair a saber</h2>
    <ul class="aprende">${show.learn.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
  </div>
  <dl class="dados dados--esp">
    <div><dt class="num">Onde</dt><dd>${esc(kind.place)}</dd></div>
    <div><dt class="num">Duração</dt><dd>${show.minutes} minutos</dd></div>
    <div><dt class="num">Idade</dt><dd>A partir dos ${show.minAge} anos</dd></div>
    <div><dt class="num">Público</dt><dd>${esc(AUDIENCES[show.audience])}</dd></div>
    ${TICKETS.map((t) => `<div><dt class="num">${t.label}</dt><dd>${euros(show.prices[t.key])}</dd></div>`).join('')}
  </dl>
</section>
<section class="sec" id="sessoes">
  ${secHead({ n: '→', label: 'Próximas sessões', title: 'Quando passa.' })}
  ${upcoming.length ? `<ol class="sched">${upcoming.map((s) => sessionRow(s, { showDay: true })).join('')}</ol>` : '<p class="vazio">Não há sessões marcadas nas próximas semanas.</p>'}
</section>
<section class="sec">
  ${secHead({ n: '+', label: 'Também em cena', title: 'Outras viagens.' })}
  <ol class="esps">${SHOWS.map((s, i) => [s, i]).filter(([s]) => s.slug !== show.slug).slice(0, 3).map(([s, i]) => showCard(s, i)).join('')}</ol>
</section>`;
}

export { dayShort };
