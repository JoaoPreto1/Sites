import { CATEGORIAS, REGRAS, TIPOS } from '../../config/site.js';
import { FOTOS } from '../../config/fotos.js';
import { esc, foto, initialData, retrato } from '../html.js';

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

export const superBody = ({ duelo, lado }) => `${initialData({ a: duelo.a.pontos, b: duelo.b.pontos, pctA: duelo.a.pct, pctB: duelo.b.pct })}<nav class="migalhas" aria-label="Caminho"><a href="/">Início</a><span aria-hidden="true">/</span><a href="/duelos/${duelo.slug}">${esc(duelo.a.nome)} vs ${esc(duelo.b.nome)}</a><span aria-hidden="true">/</span><span aria-current="page">Super-voto</span></nav>
<section class="compra" data-compra data-slug="${esc(duelo.slug)}">
  <header class="compra__cab"><p class="topo__k">Super-voto · ${esc(duelo.pergunta)}</p><h1 class="topo__t">Dê força ao seu lado</h1>
  <p class="topo__l">Cada super-voto custa ${REGRAS.precoSuperVoto} € e vale <strong>${REGRAS.pontosSuperVoto} votos</strong>. <span data-hd-txt></span></p></header>
  <form class="form compra__f" data-form-compra novalidate>
    <p class="form__erro" data-form-error tabindex="-1" hidden></p>
    <fieldset class="lados"><legend>1. Escolha o lado</legend>
      ${['a', 'b']
        .map(
          (k) => `<label class="lado lado--${k}"><input type="radio" name="lado" value="${k}"${k === lado ? ' checked' : ''}>${retrato(duelo[k], k, { sizes: '160px', alt: '' })}<span><b>${esc(duelo[k].nome)}</b><small data-lado-pct="${k}">${String(duelo[k].pct).replace('.', ',')}% dos pontos</small></span></label>`,
        )
        .join('')}
      <span class="campo__e" data-error="lado"></span>
    </fieldset>
    <fieldset class="pacotes"><legend>2. Quantos super-votos</legend>
      ${REGRAS.pacotes.map((n, i) => `<label class="pacote"><input type="radio" name="pacote" value="${n}"${i === 1 ? ' checked' : ''}><span><b>${n}</b> ${n === 1 ? 'super-voto' : 'super-votos'}<small>${n * REGRAS.precoSuperVoto} €</small></span></label>`).join('')}
      <label class="pacote pacote--outro"><input type="radio" name="pacote" value="outro"><span><b>…</b> outro número<small>1 a ${REGRAS.maxPorCompra}</small></span></label>
      <div class="campo pacote__n" data-outro hidden><label for="c-qtd">Quantos super-votos?</label><input id="c-qtd" type="number" inputmode="numeric" min="1" max="${REGRAS.maxPorCompra}" value="3"></div>
      <span class="campo__e" data-error="qtd"></span>
    </fieldset>
    <div class="prev" aria-hidden="true" data-prev>
      <div class="prev__tubo"><i class="prev__antes" data-prev-antes></i><i class="prev__depois" data-prev-depois></i></div>
      <p class="prev__tx"><span data-prev-nome>${esc(duelo[lado].nome)}</span><b><span data-prev-de>${String(duelo[lado].pct).replace('.', ',')}%</span> → <span data-prev-para></span></b><small>dos pontos depois do seu apoio</small></p>
    </div>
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

// Separadores acessíveis (setas do teclado mudam de separador)
const separadores = (id, lista) => `<div class="seps" role="tablist" aria-label="Secções" data-seps="${id}">
  ${lista.map(([k, nome], i) => `<button class="sep" type="button" role="tab" id="sep-${k}" aria-controls="pan-${k}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}>${nome}<span class="sep__n" data-n="${k}"></span></button>`).join('')}
</div>`;
const painelSep = (k, corpo, primeiro = false) => `<div class="pan" role="tabpanel" id="pan-${k}" aria-labelledby="sep-${k}" tabindex="0"${primeiro ? '' : ' hidden'}>${corpo}</div>`;

export const clientBody = () => `<section class="area">
  <header class="area__cab"><p class="topo__k">A minha conta</p><h1 class="topo__t" data-ola>A sua conta</h1><p class="area__ac"><a class="bt bt--linha" href="/criador">Painel do criador</a><button class="bt bt--linha" type="button" data-sair>Sair</button></p></header>
  ${separadores('conta', [['resumo', 'Resumo'], ['votos', 'Os meus votos'], ['limites', 'Limites e pausa'], ['perfil', 'Perfil e dados']])}
  ${painelSep(
    'resumo',
    `<div class="area__g">
      <section class="painel" aria-labelledby="t-hoje"><h2 id="t-hoje">Hoje</h2><div class="gasto" data-gasto aria-busy="true"><p class="vazio">A carregar…</p></div></section>
      <section class="painel" aria-labelledby="t-tot"><h2 id="t-tot">Desde sempre</h2><div class="totais" data-totais></div></section>
      <section class="painel" aria-labelledby="t-aberto"><h2 id="t-aberto">A decorrer</h2><div data-abertos><p class="vazio">A carregar…</p></div></section>
    </div>
    <section class="painel painel--largo" aria-labelledby="t-hist"><h2 id="t-hist">Super-votos</h2><div data-compras aria-busy="true"><p class="vazio">A carregar…</p></div></section>`,
    true,
  )}
  ${painelSep(
    'votos',
    `<section class="painel painel--largo" aria-labelledby="t-gratis"><h2 id="t-gratis">Votos grátis</h2><p>Os votos que deu com a sessão aberta, em qualquer aparelho. Os votos dados sem sessão ficam só nesse browser.</p><div data-votos><p class="vazio">A carregar…</p></div></section>`,
  )}
  ${painelSep(
    'limites',
    `<div class="area__g area__g--2">
      <section class="painel" aria-labelledby="t-lim"><h2 id="t-lim">Limite diário</h2><p>Baixar vale logo. Ninguém passa dos ${REGRAS.limiteDiarioMax} € por dia.</p>
        <form class="form" data-limite novalidate><fieldset class="opcoes"><legend class="sr">Limite por dia</legend>${REGRAS.limitesDiarios.map((n) => `<label><input type="radio" name="limiteDiario" value="${n}"> ${n} €</label>`).join('')}</fieldset><p class="form__erro" data-form-error tabindex="-1" hidden></p><button class="bt bt--linha" type="submit">Guardar limite</button></form>
      </section>
      <section class="painel" aria-labelledby="t-pausa"><h2 id="t-pausa">Fazer uma pausa</h2><p>Durante ${REGRAS.diasPausa} dias não pode comprar super-votos nem subir o limite. Os votos grátis e os argumentos continuam.</p>
        <form class="form" data-pausa novalidate><div class="check"><input id="p-ok" name="confirmo" type="checkbox" value="true"><label for="p-ok">Quero pôr a conta em pausa durante ${REGRAS.diasPausa} dias.</label></div><p class="form__erro" data-form-error tabindex="-1" hidden></p><button class="bt bt--linha" type="submit">Pôr em pausa</button></form>
      </section>
    </div>
    <p class="calma-nota"><span class="s18">18+</span> Se sente que está a gastar demais, fale com alguém de confiança ou ligue para o SNS 24 (808 24 24 24). <a class="lk" href="/como-funciona#calma">Gastar com calma</a></p>`,
  )}
  ${painelSep(
    'perfil',
    `<div class="area__g area__g--2">
      <form class="form painel" data-perfil novalidate>
        <h2>Perfil</h2>
        <p class="form__erro" data-form-error tabindex="-1" hidden></p>
        ${field({ id: 'pf-nome', name: 'name', label: 'Nome', auto: 'name', extra: 'required maxlength="80"', hint: 'O primeiro nome aparece nos seus argumentos.' })}
        <p class="campo__h" data-email></p>
        <button class="bt bt--linha" type="submit">Guardar nome</button>
      </form>
      <form class="form painel" data-pass novalidate>
        <h2>Palavra-passe</h2>
        <p class="form__erro" data-form-error tabindex="-1" hidden></p>
        ${field({ id: 'p-cur', name: 'currentPassword', label: 'Atual', type: 'password', auto: 'current-password', extra: 'required maxlength="128"' })}
        ${field({ id: 'p-new', name: 'newPassword', label: 'Nova', type: 'password', auto: 'new-password', extra: 'required minlength="10" maxlength="128"' })}
        <button class="bt bt--linha" type="submit">Mudar</button>
      </form>
      <section class="painel" aria-labelledby="t-dados"><h2 id="t-dados">Os seus dados</h2><p>Descarregue tudo o que guardamos sobre si: conta, votos, super-votos e argumentos.</p><button class="bt bt--linha" type="button" data-dados>Descarregar (JSON)</button></section>
      <form class="form painel painel--perigo" data-apagar novalidate>
        <h2>Apagar a conta</h2>
        <p>A conta e os argumentos desaparecem. As faturas ficam guardadas (a lei obriga), mas sem ligação a si. Não há volta atrás.</p>
        <p class="form__erro" data-form-error tabindex="-1" hidden></p>
        ${field({ id: 'ap-pass', name: 'password', label: 'Palavra-passe, para confirmar', type: 'password', auto: 'current-password', extra: 'required maxlength="128"' })}
        <button class="bt bt--perigo" type="submit">Apagar a minha conta</button>
      </form>
    </div>`,
  )}
</section>`;

const opcoesFotos = (sel) => `<option value="">Sem fotografia (cartaz com as iniciais)</option>${Object.keys(FOTOS).map((f) => `<option value="${f}"${f === sel ? ' selected' : ''}>${f}</option>`).join('')}`;

export const staffBody = () => `<section class="area area--eq">
  <header class="area__cab"><p class="topo__k">Painel da equipa</p><h1 class="topo__t">Bastidores</h1><button class="bt bt--linha" type="button" data-sair>Sair</button></header>
  ${separadores('equipa', [['resumo', 'Resumo'], ['duelos', 'Duelos'], ['revisao', 'Revisão'], ['criadores', 'Criadores'], ['levantamentos', 'Levantamentos'], ['sugestoes', 'Sugestões'], ['argumentos', 'Argumentos'], ['mensagens', 'Mensagens'], ['horas', 'Horas duplas']])}
  ${painelSep(
    'resumo',
    `<div class="numeros" data-numeros aria-busy="true"></div>
    <section class="painel painel--largo" aria-labelledby="t-rec"><h2 id="t-rec">Receita dos últimos 14 dias</h2><div class="barras" data-barras></div></section>`,
    true,
  )}
  ${painelSep(
    'duelos',
    `<section class="painel painel--largo" aria-labelledby="t-eq-d"><h2 id="t-eq-d">Todos os duelos</h2><div class="tabela-wrap"><table class="tab"><thead><tr><th scope="col">Duelo</th><th scope="col">Estado</th><th scope="col">Pontos</th><th scope="col">Super-votos</th><th scope="col"><span class="sr">Ações</span></th></tr></thead><tbody data-duelos></tbody></table></div></section>
    <form class="form painel" data-novo novalidate id="novo-duelo">
      <h2>Novo duelo</h2>
      <p class="form__erro" data-form-error tabindex="-1" hidden></p>
      ${field({ id: 'n-perg', name: 'pergunta', label: 'Pergunta', extra: 'required maxlength="90" placeholder="Qual é o melhor…?"' })}
      <div class="linha2">
        <div class="campo"><label for="n-cat">Categoria</label><select id="n-cat" name="categoria">${CATEGORIAS.map((c) => `<option value="${c.slug}">${esc(c.nome)}</option>`).join('')}</select><span class="campo__e" data-error="categoria"></span></div>
        <div class="campo"><label for="n-tipo">Tipo</label><select id="n-tipo" name="tipo">${Object.entries(TIPOS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select><span class="campo__e" data-error="tipo"></span></div>
      </div>
      ${field({ id: 'n-ini', name: 'inicio', label: 'Começa', type: 'datetime-local', extra: 'required' })}
      <div class="linha2">
        <div class="lado-f"><img class="lado-f__img" data-foto-prev="aFoto" src="/img/fotos/messi-320.webp" width="320" height="400" alt="">${field({ id: 'n-an', name: 'aNome', label: 'Lado A', extra: 'required maxlength="40"' })}${field({ id: 'n-as', name: 'aSub', label: 'Subtítulo A <span class="opc">(opcional)</span>', extra: 'maxlength="40"' })}
          <div class="campo"><label for="n-af">Fotografia A</label><select id="n-af" name="aFoto">${opcoesFotos('messi')}</select><span class="campo__e" data-error="aFoto"></span></div></div>
        <div class="lado-f"><img class="lado-f__img" data-foto-prev="bFoto" src="/img/fotos/ronaldo-320.webp" width="320" height="400" alt="">${field({ id: 'n-bn', name: 'bNome', label: 'Lado B', extra: 'required maxlength="40"' })}${field({ id: 'n-bs', name: 'bSub', label: 'Subtítulo B <span class="opc">(opcional)</span>', extra: 'maxlength="40"' })}
          <div class="campo"><label for="n-bf">Fotografia B</label><select id="n-bf" name="bFoto">${opcoesFotos('ronaldo')}</select><span class="campo__e" data-error="bFoto"></span></div></div>
      </div>
      ${field({ id: 'n-slug', name: 'slug', label: 'Endereço', extra: 'required maxlength="60" placeholder="nata-vs-berlim"', hint: 'Fica em duelos.io/duelos/…' })}
      <button class="bt bt--cheio" type="submit">Criar duelo</button>
    </form>
    <dialog class="dlg" data-editar aria-labelledby="t-editar">
      <form class="form" data-form-editar novalidate>
        <h2 id="t-editar">Editar duelo</h2>
        <p class="form__erro" data-form-error tabindex="-1" hidden></p>
        <input type="hidden" name="id">
        ${field({ id: 'e-perg', name: 'pergunta', label: 'Pergunta', extra: 'required maxlength="90"' })}
        ${field({ id: 'e-fim', name: 'fim', label: 'Fecha', type: 'datetime-local', extra: 'required' })}
        <div class="dlg__bts"><button class="bt bt--linha" type="button" data-fechar-dlg>Cancelar</button><button class="bt bt--cheio" type="submit">Guardar</button></div>
      </form>
    </dialog>`,
  )}
  ${painelSep('revisao', `<section class="painel painel--largo" aria-labelledby="t-eq-r"><h2 id="t-eq-r">Duelos da comunidade por rever</h2><p>Os duelos de criadores sem certificação só abrem depois de aprovados. Ao aprovar, o duelo começa nesse momento.</p><ol class="eq-lista" data-revisao></ol></section>`)}
  ${painelSep('criadores', `<section class="painel painel--largo" aria-labelledby="t-eq-c"><h2 id="t-eq-c">Criadores</h2><p>Pedidos de certificação primeiro. A certificação dá ${Math.round(REGRAS.comissaoCertificado * 100)} % de comissão (em vez de ${Math.round(REGRAS.comissaoCriador * 100)} %) e publicação sem revisão.</p><ol class="eq-lista" data-criadores></ol></section>`)}
  ${painelSep('levantamentos', `<section class="painel painel--largo" aria-labelledby="t-eq-l"><h2 id="t-eq-l">Levantamentos dos criadores</h2><p>Na demonstração, "Marcar como pago" só regista o pagamento. A sério, o dinheiro sai pelo prestador de pagamentos, depois de confirmada a identidade.</p><ol class="eq-lista" data-levantamentos></ol></section>`)}
  ${painelSep('sugestoes', `<section class="painel painel--largo" aria-labelledby="t-eq-s"><h2 id="t-eq-s">Sugestões dos visitantes</h2><p>"Usar" preenche o formulário de novo duelo com a sugestão e marca-a como aceite.</p><ol class="eq-lista" data-sugestoes></ol></section>`)}
  ${painelSep('argumentos', `<section class="painel painel--largo" aria-labelledby="t-eq-a"><h2 id="t-eq-a">Argumentos</h2><p>Os mais denunciados primeiro. Com 5 denúncias escondem-se sozinhos até alguém da equipa decidir.</p><ol class="eq-lista" data-eq-args></ol></section>`)}
  ${painelSep('mensagens', `<section class="painel painel--largo" aria-labelledby="t-eq-m"><h2 id="t-eq-m">Mensagens do contacto</h2><ol class="eq-lista" data-mensagens></ol></section>`)}
  ${painelSep(
    'horas',
    `<div class="area__g area__g--2">
      <form class="form painel" data-evento novalidate>
        <h2>Hora dupla especial</h2>
        <p>Além da de todos os dias (${REGRAS.horaDupla.inicio}h às ${REGRAS.horaDupla.fim}h). Os super-votos valem ${REGRAS.multiplicadorHoraDupla}×.</p>
        <p class="form__erro" data-form-error tabindex="-1" hidden></p>
        ${field({ id: 'ev-ini', name: 'inicio', label: 'Começa', type: 'datetime-local', extra: 'required' })}
        <div class="campo"><label for="ev-h">Duração</label><select id="ev-h" name="horas">${[1, 2, 3, 4, 5, 6].map((h) => `<option value="${h}">${h} ${h === 1 ? 'hora' : 'horas'}</option>`).join('')}</select></div>
        ${field({ id: 'ev-nota', name: 'nota', label: 'Nota <span class="opc">(opcional)</span>', extra: 'maxlength="60" placeholder="Noite do clássico"' })}
        <button class="bt bt--cheio" type="submit">Marcar hora dupla</button>
      </form>
      <section class="painel" aria-labelledby="t-marcadas"><h2 id="t-marcadas">Marcadas</h2><ul class="eventos" data-eventos></ul></section>
    </div>`,
  )}
</section>`;
