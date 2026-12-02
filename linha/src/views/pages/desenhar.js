import { FABRICS, GARMENTS, OPTIONS, SITE, tierOf } from '../../config/site.js';
import { esc, euros, swatch } from '../html.js';

// Lê a escolha a partir do endereço (?peca=fato&tecido=...&lapela=pico), com valores por omissão
export function stateFrom(query = {}) {
  const pick = (v, list, fallback) => (typeof v === 'string' && list.includes(v) ? v : fallback);
  const garment = pick(query.peca, GARMENTS.map((g) => g.slug), 'fato');
  const fabric = pick(query.tecido, FABRICS.map((f) => f.slug), 'la-fria-marinho');
  const options = Object.fromEntries(Object.entries(OPTIONS).map(([k, o]) => [k, pick(query[k], Object.keys(o.values), Object.keys(o.values)[0])]));
  return { garment, fabric, options };
}

const radio = (name, value, checked, inner, extra = '') => `<label class="escolha${extra}"><input type="radio" name="${name}" value="${value}"${checked ? ' checked' : ''}>${inner}</label>`;

export function designBody({ state, quote, fabrics }) {
  const g = GARMENTS.find((x) => x.slug === state.garment);
  return `<section class="des">
  <div class="des__palco" data-palco>
    <div class="des__fig" data-figura aria-hidden="true">${swatch(fabrics.find((f) => f.slug === state.fabric), 'des__pano')}</div>
    <p class="des__leg" data-legenda>${esc(g.name)} em ${esc(fabrics.find((f) => f.slug === state.fabric).name.replace(/^./, (c) => c.toLowerCase()))}</p>
    <p class="des__dica" aria-hidden="true">Passa o rato pela peça para a ver de lado</p>
  </div>
  <div class="des__form papel">
    <nav class="migalhas" aria-label="Caminho"><a href="/">Início</a><span aria-hidden="true">/</span><span aria-current="page">Desenhar</span></nav>
    <h1>Desenha <br><i>a tua peça.</i></h1>
    <p class="des__lead">Escolhe a peça, o tecido e os pormenores. O preço muda à medida que escolhes. As medidas tiramos no atelier, na primeira consulta.</p>
    <form class="form" data-desenho novalidate>
      <div class="form__erro" data-form-error tabindex="-1" hidden></div>
      <fieldset class="passo"><legend><span>01</span>A peça</legend>
        <div class="escolhas">${GARMENTS.map((x) => radio('garment', x.slug, x.slug === state.garment, `<b>${esc(x.name)}</b><small>desde ${euros(x.price)} · ${x.metres.toLocaleString('pt-PT')} m</small>`)).join('')}</div>
      </fieldset>
      <fieldset class="passo"><legend><span>02</span>O tecido</legend>
        <div class="escolhas escolhas--tec">${fabrics.map((f) => {
          const short = f.metres < g.metres;
          return radio('fabric', f.slug, f.slug === state.fabric, `${swatch(f, 'escolha__p')}<b>${esc(f.name)}</b><small data-metros="${f.metres}">${short ? 'Sem metros para esta peça' : `${esc(tierOf(f.tier).label)}${f.extra ? ` · +${euros(f.extra)}` : ''}`}</small>`, short ? ' escolha--off' : '');
        }).join('')}</div>
      </fieldset>
      ${Object.entries(OPTIONS).map(([key, o], i) => `<fieldset class="passo" data-opcao="${key}"${g.options.includes(key) ? '' : ' hidden'}><legend><span>0${i + 3}</span>${esc(o.label)}</legend>
        <div class="escolhas">${Object.entries(o.values).map(([v, [label, extra]]) => radio(key, v, state.options[key] === v, `<b>${esc(label)}</b><small>${extra ? `+${euros(extra)}` : 'Incluído'}</small>`)).join('')}</div>
      </fieldset>`).join('')}
      <fieldset class="passo"><legend><span>07</span>Alguma coisa a dizer?</legend>
        <div class="campo"><label for="notes">Notas para o alfaiate <span class="opc">(opcional)</span></label><textarea id="notes" name="notes" rows="3" maxlength="300" placeholder="Por exemplo: é para um casamento a 14 de junho."></textarea><span class="campo__e" data-error="notes"></span></div>
      </fieldset>
      <div class="conta" data-orcamento aria-live="polite">${quoteHtml(quote)}</div>
      <button class="bt bt--cheio" type="submit" data-encomendar>Encomendar e marcar consulta</button>
      <p class="nota">O sinal de ${SITE.depositPct} % paga-se no atelier, na primeira consulta. Até lá podes desistir sem pagar nada.</p>
    </form>
    <div class="feito" data-feito hidden tabindex="-1"></div>
  </div>
</section>`;
}

export function quoteHtml(q) {
  return `<h2 class="mono">A tua conta</h2>
  <ul>${q.lines.map((l) => `<li><span>${esc(l.label)}</span><span>${euros(l.value)}</span></li>`).join('')}</ul>
  <p class="conta__t"><span>Total</span><b>${euros(q.total)}</b></p>
  <p class="conta__s">Sinal de ${euros(q.deposit)} · ${q.metres.toLocaleString('pt-PT')} m de tecido · pronto em ${q.weeks} semanas</p>`;
}
