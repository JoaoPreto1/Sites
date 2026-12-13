// Páginas da app: o servidor desenha a estrutura e o módulo de cada página preenche-a com os dados da conta
const carregar = '<div class="carrega" data-carrega><span></span><span></span><span></span></div>';

const topo = (titulo, extra = '') => `<div class="app__topo"><h1>${titulo}</h1>${extra}</div>`;

export const escala = () => `${topo('Escala', `<div class="semana-nav" data-semana-nav>
  <button class="bt bt--fio bt--peq" type="button" data-ir="-7" aria-label="Semana anterior">‹</button>
  <span class="semana-nav__txt" data-semana-txt>Semana</span>
  <button class="bt bt--fio bt--peq" type="button" data-ir="7" aria-label="Semana seguinte">›</button>
  <button class="bt bt--fio bt--peq" type="button" data-ir="0">Hoje</button>
</div>`)}
<div class="escala">
  <div class="escala__grelha" data-grelha>${carregar}</div>
  <aside class="escala__lado">
    <div class="painel" data-estado></div>
    <div class="painel"><h2>Custo da semana</h2><div data-custo></div></div>
    <div class="painel"><h2>Legenda</h2><ul class="legenda"><li><i class="tc--sala"></i>Sala</li><li><i class="tc--cozinha"></i>Cozinha</li><li><i class="tc--bar"></i>Bar</li><li><i class="leg-rasc"></i>Por publicar</li><li><i class="leg-erro"></i>Não cumpre uma regra</li></ul></div>
  </aside>
</div>
<dialog class="dialogo" data-dialogo aria-labelledby="dlg-h">
  <form class="form" method="dialog" data-form-turno novalidate>
    <h2 id="dlg-h" data-dlg-titulo>Novo turno</h2>
    <div class="form__erro" role="alert" hidden></div>
    <div class="campo"><label for="t-pessoa">Pessoa</label><select id="t-pessoa" name="pessoaId" required></select><p class="campo__erro" data-error="pessoaId"></p></div>
    <div class="campo"><label for="t-dia">Dia</label><input id="t-dia" name="dia" type="date" required><p class="campo__erro" data-error="dia"></p></div>
    <div class="campos2">
      <div class="campo"><label for="t-ini">Começa</label><input id="t-ini" name="horaInicio" type="time" step="900" required><p class="campo__erro" data-error="horaInicio"></p></div>
      <div class="campo"><label for="t-fim">Acaba</label><input id="t-fim" name="horaFim" type="time" step="900" required><p class="campo__erro" data-error="horaFim"></p></div>
    </div>
    <fieldset class="campo"><legend>Equipa</legend><div class="opcoes" data-equipas></div><p class="campo__erro" data-error="equipa"></p></fieldset>
    <p class="dialogo__nota" data-dlg-nota></p>
    <div class="dialogo__bts">
      <button class="bt bt--perigo bt--peq" type="button" data-apagar hidden>Apagar turno</button>
      <span></span>
      <button class="bt bt--fio" type="button" data-fechar>Cancelar</button>
      <button class="bt bt--escuro" type="submit">Guardar</button>
    </div>
  </form>
</dialog>`;

export const trocasGerente = () => `${topo('Trocas de turno')}
<p class="app__lead">O colega já aceitou estes pedidos. As regras são confirmadas outra vez quando aprova, porque a escala pode ter mudado.</p>
<div class="lista-trocas" data-trocas>${carregar}</div>`;

export const trocasEquipa = () => `${topo('Trocas de turno')}
<div class="duas-col">
  <section class="painel" aria-labelledby="pedir-h">
    <h2 id="pedir-h">Pedir uma troca</h2>
    <form class="form" data-form-troca novalidate>
      <div class="form__erro" role="alert" hidden></div>
      <div class="campo"><label for="x-turno">O seu turno</label><select id="x-turno" name="turnoId" required></select><p class="campo__erro" data-error="turnoId"></p></div>
      <fieldset class="campo"><legend>Com quem?</legend><div class="candidatos" data-candidatos><p class="vazio">Escolha primeiro o turno.</p></div><p class="campo__erro" data-error="paraId"></p></fieldset>
      <div class="campo"><label for="x-nota">Nota para o colega <span class="opc">(opcional)</span></label><input id="x-nota" name="nota" maxlength="200"><p class="campo__erro" data-error="nota"></p></div>
      <button class="bt bt--escuro bt--largo" type="submit">Enviar pedido</button>
    </form>
  </section>
  <section aria-labelledby="pedidos-h">
    <h2 id="pedidos-h" class="app__h2">Os seus pedidos</h2>
    <div class="lista-trocas" data-trocas>${carregar}</div>
  </section>
</div>`;

export const horas = () => `${topo('Horas', `<div class="semana-nav">
  <button class="bt bt--fio bt--peq" type="button" data-mes="anterior" aria-label="Mês anterior">‹</button>
  <span class="semana-nav__txt" data-mes-txt>Mês</span>
  <button class="bt bt--fio bt--peq" type="button" data-mes="seguinte" aria-label="Mês seguinte">›</button>
  <button class="bt bt--latao bt--peq" type="button" data-csv>Descarregar CSV</button>
</div>`)}
<p class="app__lead">Horas da escala publicada comparadas com as marcações de entrada e saída. A diferença conta só os turnos que já acabaram.</p>
<div class="tabela-env" data-horas>${carregar}</div>`;

export const equipa = () => `${topo('Equipa')}
<div class="duas-col duas-col--larga">
  <section aria-labelledby="pessoas-h"><h2 id="pessoas-h" class="app__h2">Pessoas</h2><div class="pessoas" data-pessoas>${carregar}</div></section>
  <section class="painel" aria-labelledby="nova-h">
    <h2 id="nova-h">Juntar uma pessoa</h2>
    <form class="form" data-form-pessoa novalidate>
      <div class="form__erro" role="alert" hidden></div>
      <div class="campo"><label for="p-nome">Nome</label><input id="p-nome" name="name" autocomplete="off" required minlength="2" maxlength="80"><p class="campo__erro" data-error="name"></p></div>
      <div class="campo"><label for="p-email">Email</label><input id="p-email" name="email" type="email" autocomplete="off" required maxlength="120"><p class="campo__erro" data-error="email"></p></div>
      <fieldset class="campo"><legend>Equipas onde pode trabalhar</legend><div class="opcoes" data-equipas-p></div><p class="campo__erro" data-error="equipas"></p></fieldset>
      <div class="campos2">
        <div class="campo"><label for="p-horas">Horas de contrato por semana</label><input id="p-horas" name="horasContrato" type="number" min="4" max="48" value="40" required><p class="campo__erro" data-error="horasContrato"></p></div>
        <div class="campo"><label for="p-custo">Custo por hora (€)</label><input id="p-custo" name="custoHora" type="number" min="5" max="60" step="0.5" value="9.5" required><p class="campo__erro" data-error="custoHora"></p></div>
      </div>
      <button class="bt bt--escuro bt--largo" type="submit">Juntar à equipa</button>
    </form>
    <div class="provisoria" data-provisoria hidden></div>
  </section>
</div>`;

export const semana = () => `${topo('A minha semana', `<div class="semana-nav">
  <button class="bt bt--fio bt--peq" type="button" data-ir="-7" aria-label="Semana anterior">‹</button>
  <span class="semana-nav__txt" data-semana-txt>Semana</span>
  <button class="bt bt--fio bt--peq" type="button" data-ir="7" aria-label="Semana seguinte">›</button>
</div>`)}
<div class="duas-col duas-col--larga">
  <div class="dias" data-dias>${carregar}</div>
  <aside><h2 class="app__h2">Avisos</h2><ul class="avisos" data-avisos></ul></aside>
</div>`;

export const ponto = () => `${topo('Ponto')}
<div class="duas-col">
  <section class="painel painel--ponto" aria-labelledby="agora-h" data-ponto>
    <h2 id="agora-h">Agora</h2>${carregar}
  </section>
  <section aria-labelledby="ult-h"><h2 id="ult-h" class="app__h2">Últimas marcações</h2><ul class="marcacoes" data-marcacoes></ul></section>
</div>`;
