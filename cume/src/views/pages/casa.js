import { EXPEDITIONS, GUIDES, LEVELS, SITE } from '../../config/site.js';
import { monthLabel } from '../../utils/dates.js';
import { esc, euros, pageHead, photo } from '../html.js';
import { departureRow } from './home.js';

export function calendarBody({ departures, slug }) {
  const byMonth = Map.groupBy(departures, (d) => d.start.slice(0, 7));
  return `${pageHead({ kicker: 'Calendário', title: 'Todas as<br>saídas.', lead: 'As saídas de verão abrem em novembro. O Pico sobe-se quase todo o ano; os Alpes, de junho a setembro.', crumbs: [['Calendário']], photo: 'fila' })}
<section class="sec sec--claro">
  <div class="filtros" role="group" aria-label="Expedição">
    <a class="chip${!slug ? ' chip--on' : ''}" href="/calendario"${!slug ? ' aria-current="true"' : ''}>Todas</a>
    ${EXPEDITIONS.map((e) => `<a class="chip${slug === e.slug ? ' chip--on' : ''}" href="/calendario?expedicao=${e.slug}"${slug === e.slug ? ' aria-current="true"' : ''}>${esc(e.name)}</a>`).join('')}
  </div>
  ${[...byMonth].map(([m, list]) => `<h2 class="mes">${esc(monthLabel(`${m}-01`))}</h2><ol class="saidas">${list.map(departureRow).join('')}</ol>`).join('') || '<p class="vazio">Não há saídas marcadas.</p>'}
</section>`;
}

export function guidesBody() {
  return `${pageHead({ kicker: 'Guias', title: 'Quem vai<br>à frente.', lead: 'Os guias decidem tudo na montanha: a hora de saída, o ritmo e, se for preciso, a volta para trás. Nunca discutimos essa decisão.', crumbs: [['Guias']], photo: 'aresta' })}
<section class="sec sec--claro">
  <ol class="guias guias--grandes">${GUIDES.map((g) => `<li><span class="guias__mono" aria-hidden="true">${g.initials}</span><h2>${esc(g.name)}</h2><p class="mono">${esc(g.cert)}</p><p>${esc(g.text)}</p><p class="guias__x"><span>${esc(g.langs)}</span><span>${g.mountains.map((s) => esc(EXPEDITIONS.find((e) => e.slug === s).name)).join(' · ')}</span></p></li>`).join('')}</ol>
</section>
<section class="sec sec--claro cita">
  <blockquote><p>“A montanha fica lá. Se hoje não dá, voltamos para o ano.”</p><footer class="mono">A regra número um da Cume</footer></blockquote>
</section>`;
}

const PLAN = [
  ['Semanas 1 e 2', 'Três caminhadas por semana, de uma hora, com subidas. Escadas em vez de elevador.'],
  ['Semanas 3 e 4', 'Uma caminhada longa ao fim de semana (4 horas) e duas de uma hora com mochila de 8 kg.'],
  ['Semanas 5 e 6', 'Duas saídas seguidas no fim de semana, de 5 horas cada. Para o glaciar, junta treino de força nas pernas.'],
  ['Semanas 7 e 8', 'Um dia de 8 horas com 1200 metros de subida. Na última semana, descanso e alongamentos.'],
];

export const FAQ = [
  ['Preciso de experiência?', 'Para o Pico e os Picos da Europa, não: precisas de boa forma. Para o Gran Paradiso e o Grossglockner ensinamos tudo no primeiro dia. Para o Mont Blanc pedimos uma expedição de glaciar feita antes.'],
  ['E se o tempo estiver mau?', 'Os Alpes têm um dia de reserva. Se nem assim der, descemos e devolvemos a parte do refúgio que não usámos. A decisão é sempre do guia.'],
  ['Que seguro preciso?', 'Um seguro de montanha que cubra resgate em altitude. Na reserva há uma lista onde marcas que já o tens.'],
  ['Posso alugar o material?', `Sim: crampons, piolet, arnês e capacete por ${euros(SITE.rentalPrice)} por pessoa. As botas têm de ser tuas, bem amaciadas.`],
  ['Como funciona o cancelamento?', 'Mais de 60 dias antes, devolvemos tudo menos 50 €. Entre 30 e 60 dias, fica o sinal. Menos de 30 dias, não há devolução, mas podes passar o lugar a outra pessoa.'],
];

export function prepBody() {
  return `${pageHead({ kicker: 'Preparação', title: 'Oito semanas<br>antes.', lead: 'A maior parte do trabalho faz-se cá em baixo. Com este plano chegas ao primeiro dia sem medo das subidas.', crumbs: [['Preparação']], photo: 'subida' })}
<section class="sec sec--claro">
  <div class="sec__cab"><p class="mono">Os níveis</p><h2>Qual é<br>o teu?</h2></div>
  <ol class="niveis niveis--linha">${LEVELS.map((l) => `<li style="--n:${l.n}"><span class="niveis__b"></span><span class="mono">Nível ${l.n}</span><h3>${esc(l.label)}</h3><p>${esc(l.text)}</p><p class="niveis__e">${EXPEDITIONS.filter((e) => e.level === l.n).map((e) => `<a class="lk" href="/expedicoes/${e.slug}">${esc(e.name)}</a>`).join(' ')}</p></li>`).join('')}</ol>
</section>
<section class="sec sec--claro plano">
  <div class="plano__f">${photo('piolet', { sizes: '(max-width: 900px) 100vw, 40vw' })}</div>
  <div><p class="mono">Plano de treino</p><h2>Devagar,<br>todas as semanas.</h2><ol class="plano__l">${PLAN.map(([w, t]) => `<li><span class="mono">${w}</span><p>${esc(t)}</p></li>`).join('')}</ol></div>
</section>
<section class="sec sec--claro">
  <div class="sec__cab"><p class="mono">Perguntas</p><h2>Antes<br>de reservar.</h2></div>
  <div class="faq" id="faq">${FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
</section>`;
}
