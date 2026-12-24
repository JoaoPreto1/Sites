const dialogo = (id, titulo, corpo) => `<dialog id="${id}" aria-labelledby="${id}-t"><div class="dialogo__cab"><h2 id="${id}-t">${titulo}</h2><button type="button" class="fechar" data-fechar aria-label="Fechar">✕</button></div>${corpo}</dialog>`;
const erro = (c) => `<span class="erro" data-error="${c}"></span>`;
const campo = (nome, rotulo, attrs = '') => `<label class="campo"><span>${rotulo}</span><input name="${nome}" ${attrs}>${erro(nome)}</label>`;

export const agenda = () => `<div class="painel-cab">
    <h1 id="dia-titulo">Agenda</h1>
    <div class="dias"><button class="bt bt--claro" type="button" data-dia="-1" aria-label="Dia anterior">‹</button><button class="bt bt--claro" type="button" data-dia="0">Hoje</button><button class="bt bt--claro" type="button" data-dia="1" aria-label="Dia seguinte">›</button></div>
    <button class="bt" type="button" id="nova">Nova marcação</button>
  </div>
  <p class="aviso" id="mensagem" role="status" hidden></p>
  <div class="duas">
    <section class="agora" aria-labelledby="agora-t"><h2 id="agora-t">A oferecer agora</h2><div id="agora"><p class="vazio">A carregar…</p></div></section>
    <section class="grelha-cx" aria-label="Agenda do dia" tabindex="0"><div class="grelha" id="grelha"></div></section>
  </div>
  ${dialogo('ficha', 'Marcação', '<p id="ficha-texto"></p><div class="dialogo__bts"><button class="bt bt--couro" type="button" id="desmarcar">Desmarcar e oferecer a hora</button><button class="bt bt--claro" type="button" id="antecipar">Quer vir mais cedo</button></div><p class="form__erro" role="alert" hidden></p>')}
  ${dialogo('marcar', 'Nova marcação', `<form id="form-marcar" novalidate><p class="form__erro" role="alert" hidden></p>
    ${campo('nome', 'Nome', 'autocomplete="off" required')}${campo('telemovel', 'Telemóvel', 'type="tel" inputmode="numeric" autocomplete="off" required')}
    <label class="campo"><span>Serviço</span><select name="servicoId"></select></label><label class="campo"><span>Com quem</span><select name="profissionalId"></select></label>
    <div class="par">${campo('dia', 'Dia', 'type="date" required')}${campo('hora', 'Hora', 'type="time" step="300" required')}</div>
    <button class="bt" type="submit">Marcar</button></form>`)}`;

export const espera = () => `<div class="painel-cab"><h1>Quem está à espera</h1><a class="bt bt--claro" id="publica" href="/">Página para os clientes</a></div>
  <p class="aviso" id="mensagem" role="status" hidden></p>
  <div class="duas duas--espera"><section aria-label="Lista de espera"><ol class="pessoas" id="pessoas"><li class="vazio">A carregar…</li></ol></section>
  <section class="cartao" aria-labelledby="juntar-t"><h2 id="juntar-t">Juntar alguém</h2><div id="juntar"></div></section></div>`;

export const cadeias = () => `<div class="painel-cab"><h1>Cadeias</h1><p id="resumo"></p></div><div id="cadeias" class="cadeias"><p class="vazio">A carregar…</p></div>`;

export const definicoes = () => `<div class="painel-cab"><h1>Definições</h1></div>
  <p class="aviso" id="mensagem" role="status" hidden></p>
  <div class="tres">
  <section class="cartao" aria-labelledby="h1"><h2 id="h1">Horário e respostas</h2><form id="form-negocio" novalidate><p class="form__erro" role="alert" hidden></p>
    <label class="campo"><span>Cada pessoa tem para responder</span><select name="respostaMin">${[5, 10, 20, 30, 60, 120].map((n) => `<option value="${n}">${n} minutos</option>`).join('')}</select>${erro('respostaMin')}</label>
    <div class="par"><label class="campo"><span>Abre às</span><input type="time" name="abreH" required>${erro('abre')}</label><label class="campo"><span>Fecha às</span><input type="time" name="fechaH" required>${erro('fecha')}</label></div>
    <fieldset class="campo"><legend>Dias abertos</legend><div class="opcoes opcoes--dias">${['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map((d, i) => `<label><input type="checkbox" name="dias" value="${i + 1}"><span>${d}</span></label>`).join('')}</div>${erro('dias')}</fieldset>
    <button class="bt" type="submit">Guardar</button></form></section>
  <section class="cartao" aria-labelledby="h2"><h2 id="h2">Serviços</h2><ul class="linhas" id="servicos"></ul><form id="form-servico" novalidate><p class="form__erro" role="alert" hidden></p>${campo('nome', 'Novo serviço', 'autocomplete="off" required')}<div class="par">${campo('duracao', 'Minutos', 'type="number" min="10" max="240" step="5" required')}${campo('preco', 'Preço (€)', 'type="number" min="0" max="1000" step="0.5" required')}</div><button class="bt bt--claro" type="submit">Juntar serviço</button></form></section>
  <section class="cartao" aria-labelledby="h3"><h2 id="h3">Cadeiras</h2><ul class="linhas" id="profissionais"></ul><form id="form-profissional" novalidate><p class="form__erro" role="alert" hidden></p>${campo('nome', 'Nome de quem atende', 'autocomplete="off" required')}<button class="bt bt--claro" type="submit">Juntar cadeira</button></form></section></div>`;
