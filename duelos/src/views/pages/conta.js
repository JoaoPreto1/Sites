import { CATEGORIAS, REGRAS, TIPOS } from '../../config/site.js';
import { FOTOS } from '../../config/fotos.js';
import { esc, foto } from '../html.js';

const field = ({ id, name, label, type = 'text', auto, extra = '', hint = '' }) =>
  `<div class="campo"><label for="${id}">${label}</label><input id="${id}" name="${name}" type="${type}"${auto ? ` autocomplete="${auto}"` : ''}${hint ? ` aria-describedby="${id}-h"` : ''} ${extra}>${hint ? `<span class="campo__h" id="${id}-h">${hint}</span>` : ''}<span class="campo__e" data-error="${name}"></span></div>`;

const porta = (titulo, lead, form, lado) => `<section class="porta">
  <div class="porta__c">
    <h1 class="topo__t">${titulo}</h1>
    <p class="topo__l">${lead}</p>
    ${form}
  </div>
  <div class="porta__f" aria-hidden="true">${foto(lado[0], { sizes: '25vw', alt: '' })}${foto(lado[1], { sizes: '25vw', alt: '' })}<span>VS</span></div>
</section>`;

export const loginBody = () =>
  porta(
    'Entrar',
    'Para comprar super-votos e ver o que já gastou. Para votar de graça não precisa de conta.',
    `<form class="form" data-login novalidate>
      <p class="form__erro" data-form-error tabindex="-1" hidden></p>
      ${field({ id: 'l-email', name: 'email', label: 'Email', type: 'email', auto: 'username', extra: 'required maxlength="120"' })}
      ${field({ id: 'l-pass', name: 'password', label: 'Palavra-passe', type: 'password', auto: 'current-password', extra: 'required maxlength="128"' })}
      <button class="bt bt--cheio" type="submit">Entrar</button>
    </form>
    <p class="porta__alt">Ainda não tem conta? <a class="lk" href="/criar-conta" data-keep-next>Criar conta</a></p>
    <details class="demo"><summary>Contas de demonstração</summary><p>Cliente: <code>cliente@duelos.exemplo</code> · <code>duelos-cliente-2026</code><br>Equipa: <code>equipa@duelos.exemplo</code> · <code>duelos-equipa-2026</code></p></details>`,
    ['messi', 'ronaldo'],
  );

export const registerBody = () =>
  porta(
    'Criar conta',
    `A conta serve para os super-votos, por isso é só para maiores de ${REGRAS.idadeMinima} anos.`,
    `<form class="form" data-registo novalidate>
      <p class="form__erro" data-form-error tabindex="-1" hidden></p>
      ${field({ id: 'r-name', name: 'name', label: 'Nome', auto: 'name', extra: 'required maxlength="80"' })}
      ${field({ id: 'r-email', name: 'email', label: 'Email', type: 'email', auto: 'email', extra: 'required maxlength="120"' })}
      ${field({ id: 'r-nasc', name: 'nascimento', label: 'Data de nascimento', type: 'date', auto: 'bday', extra: 'required min="1900-01-01"', hint: `Só para confirmar que tem ${REGRAS.idadeMinima} anos ou mais.` })}
      ${field({ id: 'r-pass', name: 'password', label: 'Palavra-passe', type: 'password', auto: 'new-password', extra: 'required minlength="10" maxlength="128"', hint: 'Pelo menos 10 caracteres.' })}
      <div class="check"><input id="r-aceito" name="aceito" type="checkbox" value="true" required><label for="r-aceito">Li e aceito os <a class="lk" href="/termos" target="_blank">termos</a> e a <a class="lk" href="/privacidade" target="_blank">política de privacidade</a>.</label><span class="campo__e" data-error="aceito"></span></div>
      <div class="hp" aria-hidden="true"><label for="r-website">Não preencher</label><input id="r-website" name="website" tabindex="-1" autocomplete="off"></div>
      <button class="bt bt--cheio" type="submit">Criar conta</button>
    </form>
    <p class="porta__alt">Já tem conta? <a class="lk" href="/entrar" data-keep-next>Entrar</a></p>`,
    ['nata', 'berlim'],
  );

export const superBody = ({ duelo, lado }) => `<nav class="migalhas" aria-label="Caminho"><a href="/">Início</a><span aria-hidden="true">/</span><a href="/duelos/${duelo.slug}">${esc(duelo.a.nome)} vs ${esc(duelo.b.nome)}</a><span aria-hidden="true">/</span><span aria-current="page">Super-voto</span></nav>
<section class="compra" data-compra data-slug="${esc(duelo.slug)}">
  <header class="compra__cab"><p class="topo__k">Super-voto · ${esc(duelo.pergunta)}</p><h1 class="topo__t">Dê força ao seu lado</h1>
  <p class="topo__l">Cada super-voto custa ${REGRAS.precoSuperVoto} € e vale <strong>${REGRAS.pontosSuperVoto} votos</strong>. <span data-hd-txt></span></p></header>
  <form class="form compra__f" data-form-compra novalidate>
    <p class="form__erro" data-form-error tabindex="-1" hidden></p>
    <fieldset class="lados"><legend>1. Escolha o lado</legend>
      ${['a', 'b']
        .map(
          (k) => `<label class="lado lado--${k}"><input type="radio" name="lado" value="${k}"${k === lado ? ' checked' : ''}>${foto(duelo[k].foto, { sizes: '160px', alt: '' })}<span><b>${esc(duelo[k].nome)}</b><small data-lado-pct="${k}">${String(duelo[k].pct).replace('.', ',')}% dos pontos</small></span></label>`,
        )
        .join('')}
      <span class="campo__e" data-error="lado"></span>
    </fieldset>
    <fieldset class="pacotes"><legend>2. Quantos super-votos</legend>
      ${REGRAS.pacotes.map((n, i) => `<label class="pacote"><input type="radio" name="pacote" value="${n}"${i === 1 ? ' checked' : ''}><span><b>${n}</b> ${n === 1 ? 'super-voto' : 'super-votos'}<small>${n * REGRAS.precoSuperVoto} €</small></span></label>`).join('')}
      <span class="campo__e" data-error="qtd"></span>
    </fieldset>
    <fieldset class="pagar"><legend>3. Como pagar <span class="teste">modo de teste: não é cobrado nada</span></legend>
      <div class="metodos">
        <label class="metodo"><input type="radio" name="metodo" value="mbway" checked><span>MB WAY</span></label>
        <label class="metodo"><input type="radio" name="metodo" value="cartao"><span>Cartão</span></label>
      </div>
      <div class="campo" data-tel><label for="c-tel">Telemóvel MB WAY</label><input id="c-tel" name="telefone" type="tel" inputmode="tel" autocomplete="tel" maxlength="16" placeholder="912 345 678"><span class="campo__e" data-error="telefone"></span></div>
      <p class="campo__h" data-cartao hidden>No modo de teste não se pedem dados do cartão: o pagamento é aceite logo.</p>
      <span class="campo__e" data-error="metodo"></span>
    </fieldset>
    <div class="checks">
      <div class="check"><input id="c-18" name="maior18" type="checkbox" value="true"><label for="c-18">Tenho ${REGRAS.idadeMinima} anos ou mais.</label><span class="campo__e" data-error="maior18"></span></div>
      <div class="check"><input id="c-prem" name="semPremio" type="checkbox" value="true"><label for="c-prem">Percebi que o super-voto não é uma aposta, não dá prémio e entra no duelo logo, sem devolução.</label><span class="campo__e" data-error="semPremio"></span></div>
    </div>
    <div class="resumo" aria-live="polite">
      <p>Vai somar <b data-r-pontos>50</b> pontos a <b data-r-lado>${esc(duelo[lado].nome)}</b></p>
      <p class="resumo__g" data-r-gasto>Hoje já gastou 0 € de 20 €.</p>
      <button class="bt bt--super bt--grande" type="submit" data-pagar>Pagar <span data-r-total>5</span> €</button>
    </div>
  </form>
  <div class="feito" data-feito hidden tabindex="-1"></div>
  <p class="compra__calma"><span class="s18">18+</span> Gaste com calma. Pode baixar o limite diário ou pôr a conta em pausa na <a class="lk" href="/conta">sua conta</a>.</p>
</section>`;

export const clientBody = () => `<section class="area">
  <header class="area__cab"><p class="topo__k">A minha conta</p><h1 class="topo__t" data-ola>Os seus super-votos</h1><button class="bt bt--linha" type="button" data-sair>Sair</button></header>
  <div class="area__g">
    <section class="painel" aria-labelledby="t-hoje"><h2 id="t-hoje">Hoje</h2><div class="gasto" data-gasto aria-busy="true"><p class="vazio">A carregar…</p></div></section>
    <section class="painel" aria-labelledby="t-lim"><h2 id="t-lim">Limite diário</h2>
      <form class="form" data-limite novalidate><fieldset class="opcoes"><legend class="sr">Limite por dia</legend>${REGRAS.limitesDiarios.map((n) => `<label><input type="radio" name="limiteDiario" value="${n}"> ${n} €</label>`).join('')}</fieldset><p class="form__erro" data-form-error tabindex="-1" hidden></p><button class="bt bt--linha" type="submit">Guardar limite</button></form>
    </section>
    <section class="painel" aria-labelledby="t-pausa"><h2 id="t-pausa">Fazer uma pausa</h2><p>Durante ${REGRAS.diasPausa} dias não pode comprar super-votos nem subir o limite. Os votos grátis continuam.</p>
      <form class="form" data-pausa novalidate><div class="check"><input id="p-ok" name="confirmo" type="checkbox" value="true"><label for="p-ok">Quero pôr a conta em pausa durante ${REGRAS.diasPausa} dias.</label></div><p class="form__erro" data-form-error tabindex="-1" hidden></p><button class="bt bt--linha" type="submit">Pôr em pausa</button></form>
    </section>
  </div>
  <section class="painel painel--largo" aria-labelledby="t-hist"><h2 id="t-hist">Histórico</h2><div data-compras aria-busy="true"><p class="vazio">A carregar…</p></div></section>
  <form class="form painel area__pass" data-pass novalidate>
    <h2>Palavra-passe</h2>
    <p class="form__erro" data-form-error tabindex="-1" hidden></p>
    ${field({ id: 'p-cur', name: 'currentPassword', label: 'Atual', type: 'password', auto: 'current-password', extra: 'required maxlength="128"' })}
    ${field({ id: 'p-new', name: 'newPassword', label: 'Nova', type: 'password', auto: 'new-password', extra: 'required minlength="10" maxlength="128"' })}
    <button class="bt bt--linha" type="submit">Mudar</button>
  </form>
</section>`;

export const staffBody = () => `<section class="area area--eq">
  <header class="area__cab"><p class="topo__k">Painel da equipa</p><h1 class="topo__t">Duelos e horas duplas</h1><button class="bt bt--linha" type="button" data-sair>Sair</button></header>
  <div class="numeros" data-numeros aria-busy="true"></div>
  <section class="painel painel--largo" aria-labelledby="t-eq-d"><h2 id="t-eq-d">Duelos</h2><div class="tabela-wrap"><table class="tab"><thead><tr><th scope="col">Duelo</th><th scope="col">Estado</th><th scope="col">Pontos</th><th scope="col">Super-votos</th><th scope="col"><span class="sr">Ações</span></th></tr></thead><tbody data-duelos></tbody></table></div></section>
  <div class="area__g area__g--2">
    <form class="form painel" data-novo novalidate>
      <h2>Novo duelo</h2>
      <p class="form__erro" data-form-error tabindex="-1" hidden></p>
      ${field({ id: 'n-perg', name: 'pergunta', label: 'Pergunta', extra: 'required maxlength="90" placeholder="Qual é o melhor…?"' })}
      <div class="linha2">
        <div class="campo"><label for="n-cat">Categoria</label><select id="n-cat" name="categoria">${CATEGORIAS.map((c) => `<option value="${c.slug}">${esc(c.nome)}</option>`).join('')}</select><span class="campo__e" data-error="categoria"></span></div>
        <div class="campo"><label for="n-tipo">Tipo</label><select id="n-tipo" name="tipo">${Object.entries(TIPOS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select><span class="campo__e" data-error="tipo"></span></div>
      </div>
      ${field({ id: 'n-ini', name: 'inicio', label: 'Começa', type: 'datetime-local', extra: 'required' })}
      <div class="linha2">
        <div>${field({ id: 'n-an', name: 'aNome', label: 'Lado A', extra: 'required maxlength="40"' })}${field({ id: 'n-as', name: 'aSub', label: 'Subtítulo A <span class="opc">(opcional)</span>', extra: 'maxlength="40"' })}
          <div class="campo"><label for="n-af">Fotografia A</label><select id="n-af" name="aFoto">${Object.keys(FOTOS).map((f) => `<option value="${f}">${f}</option>`).join('')}</select><span class="campo__e" data-error="aFoto"></span></div></div>
        <div>${field({ id: 'n-bn', name: 'bNome', label: 'Lado B', extra: 'required maxlength="40"' })}${field({ id: 'n-bs', name: 'bSub', label: 'Subtítulo B <span class="opc">(opcional)</span>', extra: 'maxlength="40"' })}
          <div class="campo"><label for="n-bf">Fotografia B</label><select id="n-bf" name="bFoto">${Object.keys(FOTOS).map((f, i) => `<option value="${f}"${i === 1 ? ' selected' : ''}>${f}</option>`).join('')}</select><span class="campo__e" data-error="bFoto"></span></div></div>
      </div>
      ${field({ id: 'n-slug', name: 'slug', label: 'Endereço', extra: 'required maxlength="60" placeholder="nata-vs-berlim"', hint: 'Fica em duelos.io/duelos/…' })}
      <button class="bt bt--cheio" type="submit">Criar duelo</button>
    </form>
    <div class="painel">
      <form class="form" data-evento novalidate>
        <h2>Hora dupla especial</h2>
        <p>Além da de todos os dias (${REGRAS.horaDupla.inicio}h às ${REGRAS.horaDupla.fim}h). Os super-votos valem ${REGRAS.multiplicadorHoraDupla}×.</p>
        <p class="form__erro" data-form-error tabindex="-1" hidden></p>
        ${field({ id: 'e-ini', name: 'inicio', label: 'Começa', type: 'datetime-local', extra: 'required' })}
        <div class="campo"><label for="e-h">Duração</label><select id="e-h" name="horas">${[1, 2, 3, 4, 5, 6].map((h) => `<option value="${h}">${h} ${h === 1 ? 'hora' : 'horas'}</option>`).join('')}</select></div>
        ${field({ id: 'e-nota', name: 'nota', label: 'Nota <span class="opc">(opcional)</span>', extra: 'maxlength="60" placeholder="Noite do clássico"' })}
        <button class="bt bt--cheio" type="submit">Marcar hora dupla</button>
      </form>
      <h3>Marcadas</h3>
      <ul class="eventos" data-eventos></ul>
    </div>
  </div>
</section>`;
