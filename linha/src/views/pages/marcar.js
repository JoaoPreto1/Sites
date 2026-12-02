import { APPOINTMENTS, HOURS, SITE, TAILORS } from '../../config/site.js';
import { dayLong, dayTab } from '../../utils/dates.js';
import { esc } from '../html.js';

export function bookingBody({ days, type }) {
  return `<section class="mar">
  <aside class="mar__lado" aria-label="Resumo da marcação">
    <div class="etiqueta" data-etiqueta>
      <span class="etiqueta__furo" aria-hidden="true"></span>
      <p class="mono">Linha · ${esc(SITE.street)}</p>
      <p class="etiqueta__tipo" data-r-tipo>${esc(APPOINTMENTS[type].label)}</p>
      <dl>
        <div><dt>Dia</dt><dd data-r-dia>Por escolher</dd></div>
        <div><dt>Hora</dt><dd data-r-hora>—</dd></div>
        <div><dt>Com</dt><dd data-r-alf>Quem estiver livre</dd></div>
        <div><dt>Duração</dt><dd data-r-min>${APPOINTMENTS[type].minutes} minutos</dd></div>
      </dl>
    </div>
    <p class="mar__h">Terça a sábado, ${HOURS.open.replace(':00', 'h')}–${HOURS.close.replace(':00', 'h')}. Marcações com pelo menos duas horas de antecedência; desmarca-se na conta até 24 horas antes.</p>
  </aside>
  <div class="mar__form papel">
    <nav class="migalhas" aria-label="Caminho"><a href="/">Início</a><span aria-hidden="true">/</span><span aria-current="page">Marcar</span></nav>
    <h1>Marca uma hora <br><i>no atelier.</i></h1>
    <form class="form" data-marcar novalidate>
      <div class="form__erro" data-form-error tabindex="-1" hidden></div>
      <fieldset class="passo"><legend><span>01</span>O que vens fazer</legend>
        <div class="escolhas">${Object.entries(APPOINTMENTS).map(([k, a]) => `<label class="escolha"><input type="radio" name="type" value="${k}"${k === type ? ' checked' : ''}><b>${esc(a.label)}</b><small>${a.minutes} min · ${esc(a.text)}</small></label>`).join('')}</div>
      </fieldset>
      <fieldset class="passo" data-passo-enc><legend><span>02</span>A encomenda</legend>
        <div data-encomendas><p class="nota">Para provas e levantamentos escolhe a encomenda. <a class="lk" href="/entrar" data-entrar>Entra na tua conta</a> para a veres aqui.</p></div>
        <span class="campo__e" data-error="orderId"></span>
      </fieldset>
      <fieldset class="passo"><legend><span>03</span>O dia</legend>
        <div class="dias" role="radiogroup" aria-label="Dia">${days.map((d) => {
          const t = dayTab(d);
          return `<label class="dia"><input type="radio" name="date" value="${d}" aria-label="${esc(dayLong(d))}"><span>${t.wd}</span><b>${t.n}</b><span>${t.month}</span></label>`;
        }).join('')}</div>
        <span class="campo__e" data-error="date"></span>
      </fieldset>
      <fieldset class="passo"><legend><span>04</span>A hora</legend>
        <div class="horas" data-horas><p class="nota">Escolhe primeiro o dia.</p></div>
        <span class="campo__e" data-error="time"></span>
      </fieldset>
      <fieldset class="passo"><legend><span>05</span>Com quem</legend>
        <div class="escolhas">
          <label class="escolha"><input type="radio" name="tailorId" value="" checked><b>Tanto faz</b><small>Quem estiver livre</small></label>
          ${TAILORS.map((t) => `<label class="escolha"><input type="radio" name="tailorId" value="${t.id}"><b>${esc(t.name)}</b><small>${esc(t.role)}</small></label>`).join('')}
        </div>
      </fieldset>
      <div class="campo"><label for="note">Nota <span class="opc">(opcional)</span></label><textarea id="note" name="note" rows="2" maxlength="240" placeholder="Por exemplo: trago os sapatos do casamento."></textarea></div>
      <button class="bt bt--cheio" type="submit">Marcar</button>
    </form>
    <div class="feito" data-feito hidden tabindex="-1"></div>
  </div>
</section>`;
}
