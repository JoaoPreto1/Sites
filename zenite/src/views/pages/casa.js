import { OPENING, SCHOOL_PROGRAMS, SEASON_SKY, SHOWS, SITE, TICKETS, showBySlug } from '../../config/site.js';
import { addDays, dayShort, monthName, seasonOf, weekday } from '../../utils/dates.js';
import { moonOn, moonSvg } from '../../utils/moon.js';
import { art, esc, euros, pageHead, secHead } from '../html.js';
import { moonTable, sessionList } from './home.js';

// Diagrama das fases: o Sol à esquerda, a Terra ao centro e a Lua em oito posições da órbita, cada uma com a metade virada ao Sol acesa
function phasesDiagram() {
  const C = 210;
  const R = 130;
  const moons = Array.from({ length: 8 }, (_, k) => {
    const a = (k / 8) * Math.PI * 2;
    const x = C + Math.cos(a + Math.PI) * R;
    const y = C - Math.sin(a + Math.PI) * R;
    return `<g><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15" class="fd__e"/><path d="M${x.toFixed(1)} ${(y - 15).toFixed(1)}A15 15 0 0 0 ${x.toFixed(1)} ${(y + 15).toFixed(1)}Z" class="fd__l"/></g>`;
  }).join('');
  return `<svg class="fd" viewBox="0 0 520 420" role="img" aria-label="Diagrama: a Lua dá a volta à Terra e tem sempre metade iluminada pelo Sol; da Terra vemos uma parte diferente dessa metade em cada dia">
  <g class="fd__raios">${Array.from({ length: 9 }, (_, i) => `<path d="M0 ${30 + i * 45}H70"/>`).join('')}</g>
  <text x="8" y="22" class="fd__tx">Luz do Sol</text>
  <circle cx="${C}" cy="${C}" r="${R}" class="fd__orb"/>
  ${moons}
  <circle cx="${C}" cy="${C}" r="26" class="fd__terra"/>
  <text x="${C}" y="${C + 4}" text-anchor="middle" class="fd__tx fd__tx--b">Terra</text>
  <text x="${C + R + 26}" y="${C + 4}" class="fd__tx">Cheia</text>
  <text x="${C - R - 76}" y="${C + 4}" class="fd__tx">Nova</text>
  <text x="${C - 12}" y="${C - R - 26}" class="fd__tx">Quarto</text>
</svg>`;
}

function monthCalendar(iso) {
  const first = `${iso.slice(0, 7)}-01`;
  const lead = (weekday(first) + 6) % 7;
  const days = [];
  for (let d = first; d.slice(0, 7) === iso.slice(0, 7); d = addDays(d, 1)) days.push(d);
  return `<div class="mes">
  <p class="mes__t">${esc(monthName(iso))} ${iso.slice(0, 4)}</p>
  <ol class="mes__g">${['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'].map((d) => `<li class="mes__h num" aria-hidden="true">${d}</li>`).join('')}${'<li aria-hidden="true"></li>'.repeat(lead)}${days
    .map((d) => {
      const m = moonOn(d);
      return `<li class="mes__d${d === iso ? ' mes__d--hoje' : ''}">${moonSvg(d, 36, { label: `${dayShort(d)}: ${m.name.toLowerCase()}, ${m.illumination}%` })}<span class="num">${Number(d.slice(8))}</span></li>`;
    })
    .join('')}</ol>
</div>`;
}

export function skyBody({ sky, date }) {
  const season = SEASON_SKY[seasonOf(date)];
  return `${pageHead({ n: '02', label: 'O céu hoje', title: `${esc(sky.moon.name)}.`, lead: `Hoje à noite a Lua está ${sky.moon.illumination}% iluminada e tem ${String(sky.moon.age).replace('.', ',')} dias. Calculamos as fases pelo ciclo médio de 29,5 dias, por isso podem desviar-se umas horas das tabelas oficiais.`, crumbs: [['O céu hoje']] })}
<section class="sec ceu-hoje">
  <div class="ceu-hoje__lua">${moonSvg(date, 320, { cls: 'lua-svg lua-svg--grande' })}</div>
  ${moonTable(sky)}
</section>
<section class="sec">
  ${secHead({ n: '01', label: 'Este mês', title: 'Todas as noites do mês.', lead: 'Cada círculo é a Lua às nove da noite desse dia. Hoje está marcado a vermelho.' })}
  ${monthCalendar(date)}
</section>
<section class="sec fases">
  ${secHead({ n: '02', label: 'Porquê', title: 'A Lua não muda. Muda o que vemos dela.', lead: 'Metade da Lua está sempre iluminada pelo Sol. Ao dar a volta à Terra, em 29 dias e meio, mostra-nos uma parte diferente dessa metade.' })}
  <div class="fases__g">${phasesDiagram()}
    <ol class="fases__l">
      <li><strong>Lua nova.</strong> A Lua está entre a Terra e o Sol: a face acesa está virada para o outro lado e não a vemos.</li>
      <li><strong>Quarto crescente.</strong> Uma semana depois vemos metade do disco, aceso do lado direito, ao fim da tarde.</li>
      <li><strong>Lua cheia.</strong> A Terra fica no meio e vemos a face acesa inteira. Nasce quando o Sol se põe.</li>
      <li><strong>Quarto minguante.</strong> Acesa do lado esquerdo, nasce a meio da noite e vê-se de manhã.</li>
    </ol>
  </div>
</section>
<section class="sec">
  ${secHead({ n: '03', label: season.label, title: `O que procurar no céu de ${season.label.toLowerCase()}.`, lead: 'Constelações que se veem sempre nesta altura do ano, à noite, a partir de Portugal. Melhor longe das luzes da cidade.' })}
  <ol class="procura">${season.items.map(([name, text], i) => `<li><span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${esc(name)}</h3><p>${esc(text)}</p></li>`).join('')}</ol>
</section>`;
}

export function observatoryBody({ roof, upcoming }) {
  const show = showBySlug('observacao');
  return `${pageHead({ n: '03', label: 'Observatório', title: 'O céu verdadeiro, no telhado.', lead: 'Às sextas e sábados, às nove da noite, subimos com vinte pessoas ao telhado, onde está o telescópio de 40 cm.', crumbs: [['Observatório']] })}
<section class="sec obs">
  <div class="obs__im">${art('telescopio', { sizes: '(max-width: 760px) 100vw, 50vw', eager: true })}</div>
  <div class="obs__tx">
    <div class="tempo tempo--${esc(roof.state)}" role="status">
      <span class="num">Céu no telhado · atualizado pela equipa</span>
      <strong>${esc(roof.label)}</strong>
      <p>${esc(roof.note || roof.text)}</p>
    </div>
    ${show.text.map((p) => `<p>${esc(p)}</p>`).join('')}
    <h2 class="num">O que levar</h2>
    <ul class="aprende"><li>Um casaco, mesmo no verão: no telhado está sempre mais frio</li><li>O telemóvel, para tentar uma fotografia da Lua pela ocular</li><li>Nada de lanternas brancas: damos-te uma vermelha à entrada</li></ul>
  </div>
</section>
<section class="sec">
  ${secHead({ n: '→', label: 'Próximas noites', title: 'Noites de observação.', lead: `${euros(show.prices.adulto)} adulto, ${euros(show.prices.crianca)} criança (a partir dos ${show.minAge} anos). Sem lugares marcados: o telhado é de quem chega.` })}
  ${upcoming.length ? sessionList(upcoming, { showDay: true }) : '<p class="vazio">Não há noites marcadas nas próximas semanas.</p>'}
</section>`;
}

export function schoolsBody() {
  return `${pageHead({ n: '04', label: 'Escolas', title: 'Uma turma, uma galáxia.', lead: 'Visitas de estudo de terça a sexta, às 10h, antes de abrirmos ao público. A sala fica só para a escola.', crumbs: [['Escolas']] })}
<section class="sec">
  ${secHead({ n: '01', label: 'Programas', title: 'Um para cada ciclo.' })}
  <ol class="ciclos">${SCHOOL_PROGRAMS.map((p, i) => {
    const show = showBySlug(p.show);
    return `<li><span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${esc(p.label)}</h3><p>${esc(p.text)}</p><a class="lk" href="/sessoes/${show.slug}">${esc(show.title)} <span aria-hidden="true">→</span></a></li>`;
  }).join('')}</ol>
</section>
<section class="sec esc">
  ${secHead({ n: '02', label: 'Pedido', title: 'Pedir uma visita.', lead: 'Respondemos por email em dois dias úteis, com a hora confirmada. Até 130 alunos por visita; 4 € por aluno, professores não pagam.' })}
  <form class="form form--esc" data-escola novalidate>
    <p class="form__erro" data-form-error tabindex="-1" hidden></p>
    <div class="campo"><label for="e-school">Escola</label><input id="e-school" name="school" autocomplete="organization" required maxlength="120"><span class="campo__e" data-error="school"></span></div>
    <div class="campo"><label for="e-contact">Professor ou professora responsável</label><input id="e-contact" name="contact" autocomplete="name" required maxlength="80"><span class="campo__e" data-error="contact"></span></div>
    <div class="campo"><label for="e-email">Email</label><input id="e-email" name="email" type="email" autocomplete="email" required maxlength="120"><span class="campo__e" data-error="email"></span></div>
    <div class="campo"><label for="e-phone">Telefone</label><input id="e-phone" name="phone" type="tel" autocomplete="tel" required maxlength="18"><span class="campo__e" data-error="phone"></span></div>
    <div class="campo"><label for="e-program">Ciclo</label><select id="e-program" name="program" required><option value="">Escolher</option>${SCHOOL_PROGRAMS.map((p) => `<option value="${p.key}">${esc(p.label)}</option>`).join('')}</select><span class="campo__e" data-error="program"></span></div>
    <div class="campo"><label for="e-students">Número de alunos</label><input id="e-students" name="students" type="number" min="5" max="130" inputmode="numeric" required><span class="campo__e" data-error="students"></span></div>
    <div class="campo"><label for="e-date">Dia que preferem</label><input id="e-date" name="date" type="date" required><span class="campo__e" data-error="date"></span></div>
    <div class="campo campo--l"><label for="e-notes">Notas <span class="opc">(opcional)</span></label><textarea id="e-notes" name="notes" rows="3" maxlength="600" placeholder="Necessidades especiais, outra hora, o que estão a dar nas aulas"></textarea><span class="campo__e" data-error="notes"></span></div>
    <div class="hp" aria-hidden="true"><label for="e-website">Não preencher</label><input id="e-website" name="website" tabindex="-1" autocomplete="off"></div>
    <button class="bt" type="submit">Enviar pedido</button>
  </form>
</section>`;
}

export function visitBody() {
  const prices = SHOWS.filter((s, i, a) => a.findIndex((x) => JSON.stringify(x.prices) === JSON.stringify(s.prices)) === i);
  return `${pageHead({ n: '05', label: 'Visitar', title: 'Horário, preços e caminho.', lead: 'Os bilhetes compram-se aqui no site ou à entrada, se houver lugares. Chega dez minutos antes: depois de apagarmos as luzes não se entra.', crumbs: [['Visitar']] })}
<section class="sec vis">
  <div>
    <h2 class="num">Horário</h2>
    <table class="tab"><tbody>${OPENING.map((o) => `<tr><th scope="row">${esc(o.days)}</th><td>${esc(o.hours)}</td></tr>`).join('')}</tbody></table>
  </div>
  <div>
    <h2 class="num">Preços</h2>
    <table class="tab"><thead><tr><th scope="col">Sessão</th>${TICKETS.map((t) => `<th scope="col">${t.label}<small>${t.hint}</small></th>`).join('')}</tr></thead><tbody>${prices
      .map((s) => `<tr><th scope="row">${esc(s.kind === 'cupula' ? (s.slug === 'primeiros-ceus' ? 'Os primeiros céus' : 'Sessões na cúpula') : s.title)}</th>${TICKETS.map((t) => `<td>${euros(s.prices[t.key])}</td>`).join('')}</tr>`)
      .join('')}</tbody></table>
    <p class="nota">Crianças até aos 2 anos não pagam e ficam ao colo. Cancelamento grátis até ${SITE.cancelHours} horas antes.</p>
  </div>
</section>
<section class="sec vis" id="chegar">
  <div>
    <h2 class="num">Como chegar</h2>
    <p class="vis__m">${esc(SITE.street)}<br>${esc(SITE.postal)}</p>
    <ul class="aprende"><li>A pé: dez minutos a subir desde a Baixa</li><li>De autocarro: paragem "Observatório", à porta</li><li>De carro: há um parque público a cinco minutos; não temos estacionamento próprio</li></ul>
  </div>
  <div>
    <h2 class="num">Acessibilidade</h2>
    <ul class="aprende"><li>Entrada, cúpula e casas de banho sem degraus</li><li>Quatro lugares para cadeira de rodas no anel E, marcados no mapa da sala</li><li>Sessões com interpretação em língua gestual no primeiro domingo de cada mês</li><li>O telhado tem elevador até ao último piso; os últimos seis degraus têm plataforma</li></ul>
  </div>
</section>`;
}
