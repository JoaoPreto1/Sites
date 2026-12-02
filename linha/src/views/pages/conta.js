import { MEASURES, STAGES } from '../../config/site.js';
import { photo } from '../html.js';

const field = ({ id, name, label, type = 'text', auto, extra = '', hint = '' }) =>
  `<div class="campo"><label for="${id}">${label}</label><input id="${id}" name="${name}" type="${type}"${auto ? ` autocomplete="${auto}"` : ''} ${extra}${hint ? ` aria-describedby="${id}-h"` : ''}>${hint ? `<span class="campo__h" id="${id}-h">${hint}</span>` : ''}<span class="campo__e" data-error="${name}"></span></div>`;

const side = (name) => `<div class="porta__f" aria-hidden="true">${photo(name, { sizes: '(max-width: 900px) 1px, 50vw', alt: '' })}</div>`;

export const loginBody = () => `<section class="porta">
  <div class="porta__c papel">
    <p class="mono ouro">Conta</p>
    <h1>Entrar.</h1>
    <p class="porta__lead">Para ver as encomendas, as provas marcadas e as tuas medidas. Se és do atelier, abre o painel.</p>
    <form class="form" data-login novalidate>
      <p class="form__erro" data-form-error tabindex="-1" hidden></p>
      ${field({ id: 'l-email', name: 'email', label: 'Email', type: 'email', auto: 'username', extra: 'required maxlength="120"' })}
      ${field({ id: 'l-pass', name: 'password', label: 'Palavra-passe', type: 'password', auto: 'current-password', extra: 'required maxlength="128"' })}
      <button class="bt bt--cheio" type="submit">Entrar</button>
    </form>
    <p class="porta__alt">Primeira vez? <a class="lk" href="/criar-conta" data-keep-next>Criar conta</a></p>
    <details class="demo"><summary>Contas de demonstração</summary><p>Cliente: <code>cliente@linha.exemplo</code> · <code>linha-cliente-2026</code><br>Atelier: <code>atelier@linha.exemplo</code> · <code>linha-atelier-2026</code></p></details>
  </div>
  ${side('mesa')}
</section>`;

export const registerBody = () => `<section class="porta">
  <div class="porta__c papel">
    <p class="mono ouro">Conta nova</p>
    <h1>Criar conta.</h1>
    <p class="porta__lead">Serve para guardar as encomendas, marcar provas e ter as medidas à mão para a próxima peça.</p>
    <form class="form" data-registo novalidate>
      <p class="form__erro" data-form-error tabindex="-1" hidden></p>
      ${field({ id: 'r-name', name: 'name', label: 'Nome', auto: 'name', extra: 'required maxlength="80"' })}
      ${field({ id: 'r-email', name: 'email', label: 'Email', type: 'email', auto: 'email', extra: 'required maxlength="120"' })}
      ${field({ id: 'r-phone', name: 'phone', label: 'Telefone <span class="opc">(opcional)</span>', type: 'tel', auto: 'tel', extra: 'maxlength="18"' })}
      ${field({ id: 'r-pass', name: 'password', label: 'Palavra-passe', type: 'password', auto: 'new-password', extra: 'required minlength="10" maxlength="128"', hint: 'Pelo menos 10 caracteres.' })}
      <div class="hp" aria-hidden="true"><label for="r-website">Não preencher</label><input id="r-website" name="website" tabindex="-1" autocomplete="off"></div>
      <button class="bt bt--cheio" type="submit">Criar conta</button>
    </form>
    <p class="porta__alt">Já tens conta? <a class="lk" href="/entrar" data-keep-next>Entrar</a></p>
  </div>
  ${side('sobretudo')}
</section>`;

// Figura com as linhas das medidas: a que está a ser editada acende
const FIGURE = `<svg class="corpo" viewBox="0 0 240 420" aria-hidden="true">
  <path class="corpo__s" d="M120 18c14 0 22 10 22 24s-8 26-22 26-22-12-22-26 8-24 22-24zM98 70l-44 12c-10 4-14 10-16 22l-14 110 16 2 18-96 6 88-6 200h40l8-150 8 150h40l-6-200 6-88 18 96 16-2-14-110c-2-12-6-18-16-22l-44-12z"/>
  <g class="corpo__m">
    <path data-m="pescoco" d="M104 66 Q120 74 136 66"/>
    <path data-m="ombro" d="M58 86 L182 86"/>
    <path data-m="peito" d="M66 120 Q120 132 174 120"/>
    <path data-m="cintura" d="M72 176 Q120 186 168 176"/>
    <path data-m="anca" d="M70 214 Q120 226 170 214"/>
    <path data-m="manga" d="M190 90 L208 214"/>
    <path data-m="casaco" d="M44 70 L44 250"/>
    <path data-m="entrepernas" d="M124 236 L124 410"/>
  </g>
</svg>`;

export const clientBody = () => `<section class="area">
  <header class="area__cab">
    <p class="mono ouro">A minha conta</p>
    <h1 data-ola>Olá.</h1>
    <p class="area__ac"><a class="bt" href="/desenhar">Desenhar uma peça</a><a class="bt bt--linha" href="/marcar">Marcar prova</a><button class="lk lk--bt" type="button" data-sair>Sair</button></p>
  </header>
  <section class="area__sec" aria-labelledby="enc-t">
    <h2 id="enc-t">Encomendas</h2>
    <div data-encomendas><p class="vazio">A carregar…</p></div>
  </section>
  <section class="area__sec" aria-labelledby="mar-t">
    <h2 id="mar-t">Marcações</h2>
    <div data-marcacoes><p class="vazio">A carregar…</p></div>
  </section>
  <section class="area__sec area__med papel" aria-labelledby="med-t">
    <div>
      <h2 id="med-t">As tuas medidas</h2>
      <p class="nota">Em centímetros. Tiramo-las na primeira consulta; se mudares de peso, corrige aqui e avisamos o alfaiate.</p>
      ${FIGURE}
    </div>
    <form class="form medidas" data-medidas novalidate>
      <p class="form__erro" data-form-error tabindex="-1" hidden></p>
      <div class="medidas__g">
        ${MEASURES.map(([key, label, min, max]) => `<div class="campo"><label for="m-${key}">${label}</label><input id="m-${key}" name="${key}" type="number" inputmode="decimal" step="0.5" min="${min}" max="${max}" data-medida="${key}"><span class="campo__e" data-error="${key}"></span></div>`).join('')}
      </div>
      <button class="bt" type="submit">Guardar medidas</button>
    </form>
  </section>
</section>`;

export const staffBody = () => `<section class="area area--atelier">
  <header class="area__cab">
    <p class="mono ouro">Painel do atelier</p>
    <h1>A mesa <i>de hoje.</i></h1>
    <p class="area__ac"><button class="lk lk--bt" type="button" data-sair>Sair</button></p>
  </header>
  <div class="aviso" data-falta hidden></div>
  <section class="area__sec" aria-labelledby="ag-t">
    <h2 id="ag-t">Agenda</h2>
    <div class="dias dias--escuro" data-dias role="tablist" aria-label="Dia da agenda"></div>
    <div class="agenda" data-agenda></div>
  </section>
  <section class="area__sec" aria-labelledby="qd-t">
    <h2 id="qd-t">Encomendas em curso</h2>
    <div class="quadro" data-quadro>${STAGES.map((s) => `<div class="quadro__col"><h3>${s.label}</h3></div>`).join('')}</div>
  </section>
  <section class="area__sec" aria-labelledby="st-t">
    <h2 id="st-t">Tecidos em armazém</h2>
    <div data-stock></div>
  </section>
</section>`;
