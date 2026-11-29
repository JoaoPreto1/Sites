import { ACCESSIBLE_SEATS, AUDIENCES, DOME_RINGS, SITE, TICKETS } from '../../config/site.js';
import { dayLong } from '../../utils/dates.js';
import { esc, euros } from '../html.js';

// Mapa da sala: cada cadeira é um botão posicionado à volta do projetor (A é o anel mais perto)
export function seatMap(taken = []) {
  const busy = new Set(taken);
  const buttons = DOME_RINGS.flatMap((ring, i) => {
    const R = 17 + i * 7.2;
    return Array.from({ length: ring.seats }, (_, k) => {
      const id = `${ring.row}${k + 1}`;
      const a = (k / ring.seats) * Math.PI * 2 - Math.PI / 2;
      const x = 50 + Math.cos(a) * R;
      const y = 50 + Math.sin(a) * R;
      const off = busy.has(id);
      const wheel = ACCESSIBLE_SEATS.includes(id);
      return `<button type="button" class="lug${off ? ' lug--off' : ''}${wheel ? ' lug--cr' : ''}" style="left:${x.toFixed(2)}%;top:${y.toFixed(2)}%" data-lug="${id}" aria-pressed="false"${off ? ' disabled' : ''} aria-label="Fila ${ring.row}, lugar ${k + 1}${wheel ? ', para cadeira de rodas' : ''}, ${off ? 'ocupado' : 'livre'}"></button>`;
    });
  }).join('');
  return `<div class="sala" data-sala>
  <div class="sala__c" aria-hidden="true">${DOME_RINGS.map((_, i) => `<i style="--r:${(17 + i * 7.2) * 2}%"></i>`).join('')}<b>Projetor</b></div>
  <div class="sala__l" role="group" aria-label="Lugares da sala">${buttons}</div>
</div>`;
}

export function bookingBody({ session }) {
  const s = session;
  const closed = !s.bookable;
  return `<section class="res">
  <nav class="migalhas" aria-label="Caminho"><a href="/">Início</a><span aria-hidden="true">/</span><a href="/sessoes">Sessões</a><span aria-hidden="true">/</span><span aria-current="page">Reservar</span></nav>
  <div class="res__cab">
    <p class="num v">${esc(s.kindLabel)} · ${esc(AUDIENCES[s.audience])} · a partir dos ${s.minAge} anos</p>
    <h1>${esc(s.title)}</h1>
    <p class="res__quando"><strong>${esc(dayLong(s.date))}, ${s.time}</strong> · ${s.minutes} minutos · <a class="lk" href="/sessoes/${s.show}">Sobre o espetáculo</a></p>
  </div>
  ${closed ? `<p class="aviso" role="status">${s.status === 'cancelada' ? `Esta sessão foi cancelada${s.reason ? `: ${esc(s.reason)}` : ''}.` : s.free === 0 ? 'Esta sessão está esgotada.' : 'Esta sessão já não aceita reservas.'} <a class="lk" href="/sessoes?dia=${s.date}">Ver outras sessões deste dia</a></p>` : ''}
  <form class="res__g" data-reserva novalidate${closed ? ' hidden' : ''}>
    <div class="res__passo">
      <h2><span class="num">1</span> Bilhetes</h2>
      <ul class="bilh">${TICKETS.map((t) => `<li><span><strong>${t.label}</strong><small>${t.hint}</small></span><span class="bilh__p">${euros(s.prices[t.key])}</span><span class="passo" role="group" aria-label="${t.label}"><button type="button" data-menos="${t.key}" aria-label="Menos um bilhete ${t.label.toLowerCase()}">−</button><output data-qt="${t.key}" aria-live="polite">${t.key === 'adulto' ? 1 : 0}</output><button type="button" data-mais="${t.key}" aria-label="Mais um bilhete ${t.label.toLowerCase()}">+</button></span></li>`).join('')}</ul>
      <p class="nota">Até 10 bilhetes por reserva. ${s.seated ? '' : 'No telhado não há lugares marcados.'}</p>
    </div>
    ${s.seated ? `<div class="res__passo res__passo--sala">
      <h2><span class="num">2</span> Lugares <span class="res__conta" data-conta></span></h2>
      ${seatMap(s.takenSeats)}
      <p class="legenda"><span><i class="lug lug--x"></i>Livre</span><span><i class="lug lug--x lug--off"></i>Ocupado</span><span><i class="lug lug--x lug--on"></i>O teu</span><button type="button" class="lk" data-auto>Escolher por mim</button></p>
    </div>` : ''}
    <aside class="res__resumo">
      <h2><span class="num">${s.seated ? 3 : 2}</span> Resumo</h2>
      <dl class="dados"><div><dt class="num">Sessão</dt><dd>${esc(dayLong(s.date))}, ${s.time}</dd></div><div><dt class="num">Bilhetes</dt><dd data-res-bilhetes>1 adulto</dd></div>${s.seated ? '<div><dt class="num">Lugares</dt><dd data-res-lugares>—</dd></div>' : ''}<div><dt class="num">Total</dt><dd class="res__total" data-res-total>${euros(s.prices.adulto)}</dd></div></dl>
      <p class="form__erro" data-form-error tabindex="-1" hidden></p>
      <button class="bt bt--cheio" type="submit" data-confirmar>Confirmar reserva</button>
      <p class="nota">Pagas à entrada ou no telemóvel no dia. Cancelamento grátis até ${SITE.cancelHours} horas antes.</p>
    </aside>
  </form>
  <div class="bilhete" data-bilhete hidden tabindex="-1"></div>
</section>`;
}
