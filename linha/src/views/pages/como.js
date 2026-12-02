import { APPOINTMENTS, GARMENTS, SITE, STAGES, TIERS } from '../../config/site.js';
import { esc, euros, pageHead, photo } from '../html.js';

export const FAQ = [
  ['Quanto tempo demora um fato?', `Seis semanas desde a primeira consulta, com duas provas pelo meio. Se tiveres uma data (um casamento, por exemplo), diz-nos na consulta e organizamos as provas à volta dela.`],
  ['Tenho de pagar tudo à cabeça?', `Não. Pagas um sinal de ${SITE.depositPct} % na primeira consulta, quando tiramos as medidas, e o resto quando levantas a peça.`],
  ['E se depois da última prova não ficar bem?', 'Acertamos até ficar. Os acertos depois da entrega também não se pagam durante o primeiro ano.'],
  ['Posso trazer o meu próprio tecido?', 'Pode, se tiver pelo menos os metros que a peça pede. O preço é o da peça com tecido clássico.'],
  ['Fazem fatos para mulher?', 'Fazemos. O molde é desenhado a partir das tuas medidas, por isso não há "modelo de homem" nem "modelo de mulher".'],
  ['Posso desmarcar uma prova?', 'Até 24 horas antes, na tua conta. Com menos tempo, liga-nos para o atelier.'],
];

const steps = () => `<ol class="pass">
  ${STAGES.map((s, i) => `<li><span class="pass__n">${String(i + 1).padStart(2, '0')}</span><div><h3>${esc(s.label)}</h3><p>${esc(s.text)}</p></div></li>`).join('')}
</ol>`;

const prices = () => `<div class="precos" role="region" aria-label="Tabela de preços" tabindex="0"><table class="tab tab--papel">
  <caption class="sr">Preço de cada peça por nível de tecido</caption>
  <thead><tr><th scope="col">Peça</th>${TIERS.map((t) => `<th scope="col">${esc(t.label)}</th>`).join('')}<th scope="col">Tecido</th></tr></thead>
  <tbody>${GARMENTS.map((g) => `<tr><th scope="row">${esc(g.name)}</th>${TIERS.map((t) => `<td>${euros(g.price + t.extra)}</td>`).join('')}<td>${g.metres.toLocaleString('pt-PT')} m</td></tr>`).join('')}</tbody>
</table></div>`;

export const howBody = () => `${pageHead({ kicker: 'Como funciona', title: 'Três visitas <br><i>e um molde teu.</i>', lead: `Da primeira conversa até levares a peça vestida passam ${SITE.weeks} semanas. Vens ao atelier três vezes: para escolher e medir, para provar e para levantar.`, crumbs: [['Como funciona']] })}
<section class="sec papel como">
  <div class="como__g">
    <div>
      <h2 class="mono ouro">As visitas</h2>
      <ul class="visitas">${Object.values(APPOINTMENTS).map((a) => `<li><b>${esc(a.label)}</b><span>${a.minutes} min</span><p>${esc(a.text)}</p></li>`).join('')}</ul>
      <p class="heroi__ac"><a class="bt" href="/marcar?tipo=consulta">Marcar a primeira consulta</a></p>
    </div>
    <div>
      <h2 class="mono ouro">As fases</h2>
      ${steps()}
    </div>
  </div>
</section>
<section class="sec como__f">
  <figure>${photo('xadrez', { sizes: '(max-width: 900px) 100vw, 50vw' })}</figure>
  <figure>${photo('verde', { sizes: '(max-width: 900px) 100vw, 50vw' })}</figure>
</section>
<section class="sec papel">
  <div class="sec__cab"><p class="mono">Preços</p><h2>O preço <br><i>sem surpresas.</i></h2><p>A peça e o nível do tecido fazem o preço. Lapelas, fechos e bolsos especiais somam-se e vês tudo no <a class="lk" href="/desenhar">desenhador</a>.</p></div>
  ${prices()}
</section>
<section class="sec papel faq" aria-labelledby="faq-t">
  <div class="sec__cab"><p class="mono">Perguntas</p><h2 id="faq-t">O que nos <br><i>perguntam mais.</i></h2></div>
  <div class="faq__l">${FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
</section>`;
