import { CONDITIONS, EXPEDITIONS, GUIDES } from '../../config/site.js';
import { esc } from '../html.js';

const field = ({ id, name, label, type = 'text', auto, extra = '', hint = '' }) =>
  `<div class="campo"><label for="${id}">${label}</label><input id="${id}" name="${name}" type="${type}"${auto ? ` autocomplete="${auto}"` : ''} ${extra}>${hint ? `<span class="campo__h" id="${id}-h">${hint}</span>` : ''}<span class="campo__e" data-error="${name}"></span></div>`;

const side = (ph) => `<div class="porta__f" aria-hidden="true"><img src="/img/fotos/${ph}-800.webp" srcset="/img/fotos/${ph}-480.webp 480w, /img/fotos/${ph}-800.webp 800w, /img/fotos/${ph}-1200.webp 1200w" sizes="50vw" width="1200" height="800" alt="" decoding="async"></div>`;

export const loginBody = () => `<section class="porta">
  <div class="porta__c">
    <p class="mono">Conta</p>
    <h1>Entrar.</h1>
    <p class="porta__lead">Para ver as tuas reservas ou, se és da equipa, abrir o painel das saídas.</p>
    <form class="form" data-login novalidate>
      <p class="form__erro" data-form-error tabindex="-1" hidden></p>
      ${field({ id: 'l-email', name: 'email', label: 'Email', type: 'email', auto: 'username', extra: 'required maxlength="120"' })}
      ${field({ id: 'l-pass', name: 'password', label: 'Palavra-passe', type: 'password', auto: 'current-password', extra: 'required maxlength="128"' })}
      <button class="bt bt--cheio" type="submit">Entrar</button>
    </form>
    <p class="porta__alt">Primeira vez? <a class="lk" href="/criar-conta" data-keep-next>Criar conta</a></p>
    <details class="demo"><summary>Contas de demonstração</summary><p>Cliente: <code>cliente@cume.exemplo</code> · <code>cume-cliente-2026</code><br>Equipa: <code>equipa@cume.exemplo</code> · <code>cume-equipa-2026</code></p></details>
  </div>
  ${side('tenda')}
</section>`;

export const registerBody = () => `<section class="porta">
  <div class="porta__c">
    <p class="mono">Conta nova</p>
    <h1>Criar conta.</h1>
    <p class="porta__lead">Serve para guardar as reservas, os participantes e a lista do que falta antes de partir.</p>
    <form class="form" data-registo novalidate>
      <p class="form__erro" data-form-error tabindex="-1" hidden></p>
      ${field({ id: 'r-name', name: 'name', label: 'Nome', auto: 'name', extra: 'required maxlength="80"' })}
      ${field({ id: 'r-email', name: 'email', label: 'Email', type: 'email', auto: 'email', extra: 'required maxlength="120"' })}
      ${field({ id: 'r-phone', name: 'phone', label: 'Telefone <span class="opc">(opcional)</span>', type: 'tel', auto: 'tel', extra: 'maxlength="18"' })}
      ${field({ id: 'r-pass', name: 'password', label: 'Palavra-passe', type: 'password', auto: 'new-password', extra: 'required minlength="10" maxlength="128" aria-describedby="r-pass-h"', hint: 'Pelo menos 10 caracteres.' })}
      <div class="hp" aria-hidden="true"><label for="r-website">Não preencher</label><input id="r-website" name="website" tabindex="-1" autocomplete="off"></div>
      <button class="bt bt--cheio" type="submit">Criar conta</button>
    </form>
    <p class="porta__alt">Já tens conta? <a class="lk" href="/entrar" data-keep-next>Entrar</a></p>
  </div>
  ${side('bivaque')}
</section>`;

export const clientBody = () => `<section class="area">
  <div class="area__cab"><p class="mono">A minha conta</p><h1 data-ola>As tuas expedições.</h1><p class="area__ac"><a class="bt" href="/calendario">Reservar outra</a><button class="bt bt--linha" type="button" data-sair>Sair</button></p></div>
  <div class="area__lista" data-reservas aria-busy="true"><p class="vazio">A carregar…</p></div>
  <form class="form area__pass" data-pass novalidate>
    <h2 class="mono">Palavra-passe</h2>
    <p class="form__erro" data-form-error tabindex="-1" hidden></p>
    ${field({ id: 'p-cur', name: 'currentPassword', label: 'Atual', type: 'password', auto: 'current-password', extra: 'required maxlength="128"' })}
    ${field({ id: 'p-new', name: 'newPassword', label: 'Nova', type: 'password', auto: 'new-password', extra: 'required minlength="10" maxlength="128"' })}
    <button class="bt bt--linha" type="submit">Mudar</button>
  </form>
</section>`;

export const staffBody = () => `<section class="area area--eq">
  <div class="area__cab"><p class="mono">Painel da equipa</p><h1>Saídas.</h1><p class="area__ac"><span class="pend" data-pend></span><button class="bt bt--linha" type="button" data-sair>Sair</button></p></div>
  <div class="eq">
    <div class="eq__lista"><h2 class="mono">Próximas saídas</h2><ol class="eq-saidas" data-saidas aria-busy="true"></ol>
      <form class="form eq__nova" data-nova novalidate>
        <h2 class="mono">Nova saída</h2>
        <p class="form__erro" data-form-error tabindex="-1" hidden></p>
        <div class="campo"><label for="n-slug">Expedição</label><select id="n-slug" name="slug">${EXPEDITIONS.map((e) => `<option value="${e.slug}">${esc(e.name)}</option>`).join('')}</select><span class="campo__e" data-error="slug"></span></div>
        <div class="campo"><label for="n-start">Partida</label><input id="n-start" name="start" type="date" required><span class="campo__e" data-error="start"></span></div>
        <div class="campo"><label for="n-guide">Guia</label><select id="n-guide" name="guideId">${GUIDES.map((g) => `<option value="${g.id}">${esc(g.name)}</option>`).join('')}</select><span class="campo__e" data-error="guideId"></span></div>
        <button class="bt bt--cheio" type="submit">Criar saída</button>
      </form>
    </div>
    <div class="eq__det" data-detalhe><p class="vazio">Escolhe uma saída para ver os participantes.</p></div>
  </div>
</section>
<template id="t-cond"><form class="form eq-cond" data-cond novalidate><h3 class="mono">Condições</h3><fieldset class="opcoes"><legend class="sr">Estado</legend>${Object.entries(CONDITIONS).map(([k, v]) => `<label><input type="radio" name="condition" value="${k}"> ${esc(v.label)}</label>`).join('')}</fieldset><div class="campo"><label for="c-note">Nota para os participantes</label><input id="c-note" name="note" maxlength="240"></div><p class="form__erro" data-form-error tabindex="-1" hidden></p><button class="bt" type="submit">Publicar</button></form></template>`;
