import { ROOF_WEATHER, SHOWS } from '../../config/site.js';
import { esc } from '../html.js';

const field = ({ id, name, label, type = 'text', auto, extra = '', hint = '' }) =>
  `<div class="campo"><label for="${id}">${label}</label><input id="${id}" name="${name}" type="${type}"${auto ? ` autocomplete="${auto}"` : ''} ${extra}>${hint ? `<span class="campo__h" id="${id}-h">${hint}</span>` : ''}<span class="campo__e" data-error="${name}"></span></div>`;

const doorAside = `<div class="porta__lado" aria-hidden="true"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" class="porta__o"/><circle cx="100" cy="100" r="62" class="porta__l"/><path d="M100 38A62 62 0 0 1 100 162A34 62 0 0 0 100 38Z" class="porta__s"/></svg></div>`;

export const loginBody = () => `<section class="porta">
  <div class="porta__f">
    <p class="num v">Conta</p>
    <h1>Entrar.</h1>
    <p class="porta__lead">Para ver os teus bilhetes ou, se fazes parte da equipa, abrir o painel.</p>
    <form class="form" data-login novalidate>
      <p class="form__erro" data-form-error tabindex="-1" hidden></p>
      ${field({ id: 'l-email', name: 'email', label: 'Email', type: 'email', auto: 'username', extra: 'required maxlength="120"' })}
      ${field({ id: 'l-pass', name: 'password', label: 'Palavra-passe', type: 'password', auto: 'current-password', extra: 'required maxlength="128"' })}
      <button class="bt bt--cheio" type="submit">Entrar</button>
    </form>
    <p class="porta__alt">Ainda não tens conta? <a class="lk" href="/criar-conta" data-keep-next>Criar conta</a></p>
    <details class="demo"><summary>Contas de demonstração</summary><p>Visitante: <code>visitante@zenite.exemplo</code> · <code>zenite-visita-2026</code><br>Equipa: <code>equipa@zenite.exemplo</code> · <code>zenite-equipa-2026</code></p></details>
  </div>
  ${doorAside}
</section>`;

export const registerBody = () => `<section class="porta">
  <div class="porta__f">
    <p class="num v">Conta nova</p>
    <h1>Criar conta.</h1>
    <p class="porta__lead">Serve para guardar os bilhetes e cancelá-los se precisares. Não enviamos publicidade.</p>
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
  ${doorAside}
</section>`;

export const visitorBody = () => `<section class="area">
  <div class="area__cab">
    <p class="num v">A minha conta</p>
    <h1 data-ola>Os teus bilhetes.</h1>
    <p class="area__acoes"><a class="bt" href="/sessoes">Reservar outra sessão</a><button class="bt bt--linha" type="button" data-sair>Sair</button></p>
  </div>
  <div class="area__g">
    <div>
      <h2 class="num">Próximas</h2>
      <ol class="bilhetes" data-proximos aria-busy="true"><li class="bilhetes__vazio">A carregar…</li></ol>
      <h2 class="num">Anteriores e canceladas</h2>
      <ol class="bilhetes bilhetes--velhos" data-anteriores></ol>
    </div>
    <aside class="area__lado">
      <h2 class="num">Palavra-passe</h2>
      <form class="form" data-pass novalidate>
        <p class="form__erro" data-form-error tabindex="-1" hidden></p>
        ${field({ id: 'p-cur', name: 'currentPassword', label: 'Atual', type: 'password', auto: 'current-password', extra: 'required maxlength="128"' })}
        ${field({ id: 'p-new', name: 'newPassword', label: 'Nova', type: 'password', auto: 'new-password', extra: 'required minlength="10" maxlength="128"' })}
        <button class="bt bt--linha" type="submit">Mudar</button>
      </form>
    </aside>
  </div>
</section>`;

export const staffBody = () => `<section class="area area--eq">
  <div class="area__cab">
    <p class="num v">Painel da equipa</p>
    <h1 data-ola>Hoje no Zénite.</h1>
    <p class="area__acoes"><input class="eq-dia" type="date" data-dia aria-label="Dia"><button class="bt bt--linha" type="button" data-sair>Sair</button></p>
  </div>
  <div class="tabs" role="tablist" aria-label="Secções do painel">
    <button role="tab" id="t-dia" aria-controls="p-dia" aria-selected="true" data-tab="dia">Dia</button>
    <button role="tab" id="t-prog" aria-controls="p-prog" aria-selected="false" tabindex="-1" data-tab="prog">Programa</button>
    <button role="tab" id="t-esc" aria-controls="p-esc" aria-selected="false" tabindex="-1" data-tab="esc">Escolas <span class="tabs__n" data-esc-n></span></button>
    <button role="tab" id="t-ceu" aria-controls="p-ceu" aria-selected="false" tabindex="-1" data-tab="ceu">Céu</button>
  </div>

  <div class="painel" role="tabpanel" id="p-dia" aria-labelledby="t-dia">
    <div class="eq-g">
      <div>
        <h2 class="num">Sessões do dia</h2>
        <ol class="eq-sess" data-sessoes aria-busy="true"></ol>
      </div>
      <form class="form eq-entrada" data-entrada novalidate>
        <h2 class="num">Entrada</h2>
        <p class="form__erro" data-form-error tabindex="-1" hidden></p>
        <div class="campo"><label for="c-code">Código do bilhete</label><input id="c-code" name="code" placeholder="ZN-XXXX" autocomplete="off" autocapitalize="characters" maxlength="7" required><span class="campo__e" data-error="code"></span></div>
        <button class="bt bt--cheio" type="submit">Dar entrada</button>
        <div class="eq-ok" data-entrada-ok role="status" hidden></div>
      </form>
    </div>
  </div>

  <div class="painel" role="tabpanel" id="p-prog" aria-labelledby="t-prog" hidden>
    <div class="eq-g">
      <div>
        <h2 class="num">Próximos 14 dias</h2>
        <ol class="eq-prog" data-programa aria-busy="true"></ol>
      </div>
      <form class="form" data-nova novalidate>
        <h2 class="num">Nova sessão</h2>
        <p class="form__erro" data-form-error tabindex="-1" hidden></p>
        <div class="campo"><label for="n-show">Espetáculo</label><select id="n-show" name="show" required>${SHOWS.map((s) => `<option value="${s.slug}">${esc(s.title)}</option>`).join('')}</select><span class="campo__e" data-error="show"></span></div>
        <div class="campo"><label for="n-date">Dia</label><input id="n-date" name="date" type="date" required><span class="campo__e" data-error="date"></span></div>
        <div class="campo"><label for="n-time">Hora</label><input id="n-time" name="time" type="time" min="09:00" max="23:30" required><span class="campo__e" data-error="time"></span></div>
        <button class="bt bt--cheio" type="submit">Criar sessão</button>
      </form>
    </div>
  </div>

  <div class="painel" role="tabpanel" id="p-esc" aria-labelledby="t-esc" hidden>
    <h2 class="num">Pedidos de visita</h2>
    <ol class="eq-esc" data-escolas aria-busy="true"></ol>
  </div>

  <div class="painel" role="tabpanel" id="p-ceu" aria-labelledby="t-ceu" hidden>
    <form class="form eq-ceu" data-ceu novalidate>
      <h2 class="num">Céu no telhado, para o site</h2>
      <p class="form__erro" data-form-error tabindex="-1" hidden></p>
      <fieldset class="opcoes"><legend>Estado</legend>${Object.entries(ROOF_WEATHER).map(([k, v]) => `<label><input type="radio" name="state" value="${k}"> ${esc(v.label)}</label>`).join('')}</fieldset>
      <div class="campo"><label for="ceu-note">Nota para os visitantes</label><textarea id="ceu-note" name="note" rows="3" maxlength="200"></textarea><span class="campo__e" data-error="note"></span></div>
      <button class="bt bt--cheio" type="submit">Publicar</button>
    </form>
  </div>
</section>
<dialog class="dlg" data-cancelar aria-labelledby="dlg-t">
  <form class="form" method="dialog" data-cancelar-form novalidate>
    <h2 id="dlg-t">Cancelar sessão</h2>
    <p data-cancelar-info></p>
    <p class="form__erro" data-form-error tabindex="-1" hidden></p>
    <div class="campo"><label for="x-reason">Motivo (aparece aos visitantes)</label><input id="x-reason" name="reason" maxlength="140" required placeholder="Céu tapado"><span class="campo__e" data-error="reason"></span></div>
    <p class="dlg__ac"><button class="bt bt--linha" type="button" data-fechar>Voltar</button><button class="bt bt--cheio" type="submit">Cancelar sessão</button></p>
  </form>
</dialog>`;
