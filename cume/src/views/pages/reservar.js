import { SITE, expeditionBySlug } from '../../config/site.js';
import { dayLong } from '../../utils/dates.js';
import { esc, euros, levelDots, photo, seats } from '../html.js';

export const EXPERIENCE_LABELS = { nenhuma: 'Nunca fiz montanha', trilhos: 'Trilhos e caminhadas', glaciar: 'Já fiz glaciar', alta: 'Já subi acima de 4000 m' };

export const personFields = (i) => `<fieldset class="pessoa" data-pessoa="${i}">
  <legend>Participante ${i + 1}</legend>
  <div class="campo"><label for="p${i}-name">Nome completo</label><input id="p${i}-name" name="people[${i}].name" autocomplete="${i === 0 ? 'name' : 'off'}" required maxlength="80"><span class="campo__e" data-error="people[${i}].name"></span></div>
  <div class="campo"><label for="p${i}-birth">Data de nascimento</label><input id="p${i}-birth" name="people[${i}].birth" type="date" required><span class="campo__e" data-error="people[${i}].birth"></span></div>
  <div class="campo"><label for="p${i}-exp">Experiência</label><select id="p${i}-exp" name="people[${i}].experience" required>${Object.entries(EXPERIENCE_LABELS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select><span class="campo__e" data-error="people[${i}].experience"></span></div>
  <div class="campo"><label for="p${i}-sos">Contacto de emergência</label><input id="p${i}-sos" name="people[${i}].emergency" type="tel" autocomplete="off" required maxlength="18" placeholder="+351 9…"><span class="campo__e" data-error="people[${i}].emergency"></span></div>
</fieldset>`;

export function bookingBody({ d }) {
  const e = expeditionBySlug(d.slug);
  const max = Math.min(4, d.free);
  return `<section class="res">
  <aside class="res__lado">
    <div class="res__f">${photo(e.photos[0], { sizes: '(max-width: 1000px) 100vw, 36vw', eager: true })}</div>
    <p class="mono">${esc(e.region)}</p>
    <h1>${esc(e.name)}</h1>
    <dl class="factos factos--res">
      <div><dt class="mono">Partida</dt><dd>${esc(dayLong(d.start))}</dd></div>
      <div><dt class="mono">Regresso</dt><dd>${esc(dayLong(d.end))}</dd></div>
      <div><dt class="mono">Nível</dt><dd>${levelDots(e.level)} ${esc(d.levelLabel)}</dd></div>
      <div><dt class="mono">Guia</dt><dd>${esc(d.guide?.name ?? 'A confirmar')}</dd></div>
      <div><dt class="mono">Lugares</dt><dd>${seats(d)}</dd></div>
    </dl>
    ${d.condition !== 'ok' ? `<p class="aviso">${esc(d.conditionLabel)}${d.conditionNote ? `: ${esc(d.conditionNote)}` : ''}</p>` : ''}
  </aside>
  <div class="res__main">
    <nav class="migalhas" aria-label="Caminho"><a href="/">Início</a><span aria-hidden="true">/</span><a href="/expedicoes/${e.slug}">${esc(e.name)}</a><span aria-hidden="true">/</span><span aria-current="page">Reservar</span></nav>
    ${!d.bookable ? `<p class="aviso">Esta saída já não aceita reservas. <a class="lk" href="/expedicoes/${e.slug}#datas">Ver outras datas</a></p>` : ''}
    <form class="form" data-reserva novalidate${d.bookable ? '' : ' hidden'}>
      <h2 class="res__h"><span class="mono">1</span> Quantas pessoas?</h2>
      <div class="quantos" role="radiogroup" aria-label="Número de participantes">${Array.from({ length: max }, (_, i) => `<label><input type="radio" name="count" value="${i + 1}"${i === 0 ? ' checked' : ''}><span>${i + 1}</span></label>`).join('')}</div>
      <p class="nota">Até ${max} ${max === 1 ? 'pessoa' : 'pessoas'} nesta reserva. ${e.level >= 3 ? 'Idade mínima: 18 anos.' : 'Idade mínima: 14 anos, acompanhado.'}</p>

      <h2 class="res__h"><span class="mono">2</span> Quem vai</h2>
      <div data-pessoas>${personFields(0)}</div>

      <h2 class="res__h"><span class="mono">3</span> Extras</h2>
      <div class="extras">
        <div class="campo"><label for="x-rental">Aluguer de material técnico (${euros(SITE.rentalPrice)} por pessoa)</label><select id="x-rental" name="rental"><option value="0">Não preciso</option></select></div>
        ${e.level >= 2 ? `<div class="campo"><label for="x-single">Quarto individual no hotel (${euros(SITE.singleRoom)} por pessoa)</label><select id="x-single" name="singleRoom"><option value="0">Não, partilho</option></select></div>` : '<input type="hidden" name="singleRoom" value="0">'}
      </div>

      <div class="resumo">
        <dl><div><dt>Expedição</dt><dd data-r-base>${euros(e.price)}</dd></div><div><dt>Extras</dt><dd data-r-extras>0 €</dd></div><div class="resumo__t"><dt>Total</dt><dd data-r-total>${euros(e.price)}</dd></div><div><dt>Sinal agora (${SITE.depositPct}%)</dt><dd data-r-sinal>${euros(Math.round((e.price * SITE.depositPct) / 100))}</dd></div></dl>
        <label class="aceito"><input type="checkbox" name="policy" required> Li a <a class="lk" href="/preparacao#faq">política de cancelamento</a> e sei que preciso de seguro de montanha.</label>
        <p class="form__erro" data-form-error tabindex="-1" hidden></p>
        <button class="bt bt--cheio" type="submit" data-confirmar>Confirmar reserva</button>
      </div>
    </form>
    <div class="feito" data-feito hidden tabindex="-1"></div>
  </div>
</section>`;
}
