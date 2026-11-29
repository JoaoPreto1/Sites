import { ASSUNTOS, CATEGORIAS, REGRAS } from '../../config/site.js';
import { arena, barra, cabSec, cartoes, categoriasGrelha, esc, estatisticas, grafico, ha, num, retrato, vazio } from '../html.js';
import { dataCurta } from '../../utils/dates.js';

const lista = (duelos, texto) => (duelos.length ? cartoes(duelos) : vazio(texto));

// ---------- Peças partilhadas ----------

const passos = ({ titulo = true } = {}) => `<section class="sec passos" aria-labelledby="t-passos">
  ${titulo ? cabSec('t-passos', 'As regras em 30 segundos', 'Como se ganha um duelo') : '<h2 class="sr" id="t-passos">Como se ganha um duelo</h2>'}
  <ol class="passos__l">
    <li><span class="passos__i" aria-hidden="true"><i class="mini-tubo"><i style="height:35%"></i></i></span><b>Vote de graça</b><span>Um voto por pessoa em cada duelo. Vale ${REGRAS.pontosGratis} ponto e enche o tubo do seu lado.</span></li>
    <li><span class="passos__i" aria-hidden="true"><i class="mini-tubo"><i style="height:35%"></i><i class="mini-tubo__p" style="height:30%"></i></i></span><b>Dê força com super-votos</b><span>Cada super-voto custa ${REGRAS.precoSuperVoto} € e vale ${REGRAS.pontosSuperVoto} pontos. Aparece às riscas, à parte dos votos grátis.</span></li>
    <li><span class="passos__i passos__i--dobro" aria-hidden="true">2×</span><b>Apanhe a hora dupla</b><span>Todos os dias das ${REGRAS.horaDupla.inicio}h às ${REGRAS.horaDupla.fim}h (e em horas especiais) os super-votos valem a dobrar.</span></li>
    <li><span class="passos__i" aria-hidden="true">🏆</span><b>O tubo mais cheio ganha</b><span>Quando o relógio chega a zero, o lado com mais pontos fica no arquivo como vencedor.</span></li>
  </ol>
  <p class="passos__calma"><span class="s18">18+</span> Os super-votos são só para maiores de 18, têm um limite por dia e não dão prémio nenhum. <a href="/como-funciona#calma">Gaste com calma</a>.</p>
</section>`;

// Lista "ao vivo": o JavaScript vai buscar os novos de poucos em poucos segundos
export function aoVivo(atividade, { titulo = 'Ao vivo', id = 't-vivo', mostrarDuelo = true } = {}) {
  return `<section class="vivo" aria-labelledby="${id}">
  <h2 class="vivo__t" id="${id}"><span class="vivo__ponto" aria-hidden="true"></span>${titulo}</h2>
  <ol class="vivo__l" data-vivo data-vivo-duelo="${mostrarDuelo ? '' : 'nao'}">
    ${atividade.length ? atividade.map((a) => linhaVivo(a, mostrarDuelo)).join('') : '<li class="vivo__vazio">Ainda não há votos.</li>'}
  </ol>
</section>`;
}

const linhaVivo = (a, mostrarDuelo) =>
  `<li class="vivo__i vivo__i--${a.tipo} vivo__i--${a.lado}"><span class="vivo__q">${a.tipo === 'super' ? `+${num(a.qtd)} super` : `+${num(a.qtd)}`}</span><span class="vivo__tx">${a.tipo === 'super' ? `${a.qtd === 1 ? 'Um super-voto' : `${num(a.qtd)} super-votos`}` : a.qtd === 1 ? 'Um voto' : `${num(a.qtd)} votos`} para <b>${esc(a.nome)}</b>${mostrarDuelo ? ` <a href="/duelos/${a.slug}">ver duelo</a>` : ''}</span><time datetime="${a.createdAt}" data-ha>${ha(a.createdAt)}</time></li>`;

// ---------- Início ----------

export function homeBody({ destaque, abertos, agendados, fechados, horaDupla, atividade, contagem, sugestoes }) {
  return `${destaque ? arena(destaque, { eager: true, horaDupla }) : `<section class="sec">${vazio('Não há nenhum duelo aberto neste momento. O próximo está quase.')}</section>`}
<div class="sec sec--duas">
  <section aria-labelledby="t-abertos">
    ${cabSec('t-abertos', 'Agora', 'Também a decorrer', ['/duelos', 'Todos os duelos'])}
    ${lista(abertos, 'Só o duelo da semana está aberto agora.')}
  </section>
  ${aoVivo(atividade)}
</div>
<section class="sec" aria-labelledby="t-cats">
  ${cabSec('t-cats', 'Escolha o seu terreno', 'Categorias')}
  ${categoriasGrelha(contagem)}
</section>
${agendados.length ? `<section class="sec" aria-labelledby="t-prox">${cabSec('t-prox', 'Marque na agenda', 'Próximos duelos')}${lista(agendados, '')}</section>` : ''}
${passos()}
<section class="sec" aria-labelledby="t-arq">
  ${cabSec('t-arq', 'Já se decidiu', 'Duelos anteriores', ['/arquivo', 'Ver o arquivo'])}
  ${lista(fechados.slice(0, 3), 'Ainda não fechou nenhum duelo.')}
</section>
<section class="sec pedir" aria-labelledby="t-pedir">
  <div class="pedir__tx">
    <p class="sec__k">A próxima discussão é sua</p>
    <h2 class="sec__t" id="t-pedir">Que duelo falta aqui?</h2>
    <p>Sugira dois lados e uma pergunta. As sugestões mais pedidas passam a duelo.</p>
    <a class="bt bt--cheio" href="/sugerir">Sugerir um duelo</a>
  </div>
  ${sugestoes.length ? `<ol class="pedir__l">${sugestoes.map((s) => `<li><b>${esc(s.aNome)} <span>vs</span> ${esc(s.bNome)}</b><small>${num(s.votos)} pedidos</small></li>`).join('')}</ol>` : ''}
</section>`;
}

// ---------- Página de um duelo ----------

const argCard = (a) => `<li class="arg arg--${a.lado}" data-arg="${esc(a.id)}">
  <p class="arg__tx">${esc(a.texto)}</p>
  <p class="arg__pe"><span class="arg__autor">${esc(a.autor)} · ${ha(a.createdAt)}</span>
  <button class="arg__apoio" type="button" data-apoiar="${esc(a.id)}" aria-pressed="false" aria-label="Apoiar este argumento (${num(a.apoios)} apoios)"><span aria-hidden="true">▲</span> <b>${num(a.apoios)}</b></button></p>
</li>`;

export function argumentosSec(duelo, args) {
  const coluna = (k) => `<div class="args__c args__c--${k}">
      <h3 class="args__t"><span>Porquê</span> ${esc(duelo[k].nome)}?</h3>
      <ol class="args__l" data-args="${k}">${args[k].length ? args[k].map(argCard).join('') : `<li class="args__vazio">Ainda ninguém defendeu ${esc(duelo[k].nome)}.</li>`}</ol>
    </div>`;
  return `<section class="sec args" aria-labelledby="t-args" data-argumentos="${esc(duelo.slug)}">
  ${cabSec('t-args', 'A discussão', 'Argumentos de cada lado')}
  ${duelo.estado === 'aberto' ? `<form class="args__f" data-form-arg novalidate hidden>
    <fieldset class="args__lado"><legend class="sr">Lado que defende</legend>
      <label class="args__op args__op--a"><input type="radio" name="lado" value="a" checked> Defendo ${esc(duelo.a.nome)}</label>
      <label class="args__op args__op--b"><input type="radio" name="lado" value="b"> Defendo ${esc(duelo.b.nome)}</label>
    </fieldset>
    <div class="campo"><label for="arg-tx">O seu argumento <span class="opc">(10 a 160 caracteres)</span></label><textarea id="arg-tx" name="texto" rows="2" maxlength="160" required></textarea><span class="campo__h" data-conta-letras>0 / 160</span><span class="campo__e" data-error="texto"></span></div>
    <p class="form__erro" data-form-error tabindex="-1" hidden></p>
    <button class="bt bt--cheio" type="submit">Publicar argumento</button>
  </form>
  <p class="args__entrar" data-arg-entrar><a class="lk" href="/entrar?next=/duelos/${esc(duelo.slug)}%23t-args">Entre na sua conta</a> para deixar um argumento. Apoiar os dos outros não precisa de conta.</p>` : ''}
  <div class="args__cols">${coluna('a')}${coluna('b')}</div>
  <p class="args__regras">Sem insultos, sem mentiras sobre pessoas e sem publicidade. Os argumentos com várias denúncias ficam escondidos até a equipa os ver.</p>
</section>`;
}

export function dueloBody({ duelo, outros, horaDupla, pontos, atividade, args }) {
  return `<nav class="migalhas" aria-label="Caminho"><a href="/">Início</a><span aria-hidden="true">/</span><a href="/duelos">Duelos</a><span aria-hidden="true">/</span><a href="/duelos?categoria=${duelo.categoria}">${esc(duelo.categoriaNome)}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(duelo.a.nome)} vs ${esc(duelo.b.nome)}</span></nav>
${arena(duelo, { eager: true, horaDupla })}
<div class="sec${duelo.estado === 'aberto' ? ' sec--duas' : ''}">
  <section aria-labelledby="t-evol">
    ${cabSec('t-evol', duelo.estado === 'fechado' ? 'Do início ao fim' : 'Desde que abriu', 'Evolução do duelo')}
    ${grafico(duelo, pontos)}
    <h3 class="sec__sub">Os números</h3>
    ${estatisticas(duelo)}
  </section>
  ${duelo.estado === 'aberto' ? aoVivo(atividade, { titulo: 'Ao vivo neste duelo', id: 't-vivo-d', mostrarDuelo: false }) : ''}
</div>
${duelo.estado === 'agendado' ? '' : argumentosSec(duelo, args)}
<section class="sec partilhar" aria-labelledby="t-part">
  ${cabSec('t-part', 'Cada voto conta', 'Chame reforços')}
  <p>Mande o duelo a quem está do seu lado${duelo.estado === 'aberto' ? ', ou crie uma imagem com o seu voto para as redes' : ''}.</p>
  <div class="partilhar__bts">
    <button class="bt bt--linha" type="button" data-copiar>Copiar ligação</button>
    <a class="bt bt--linha" href="https://wa.me/?text=${encodeURIComponent(`${duelo.a.nome} ou ${duelo.b.nome}? Vota em `)}" data-whatsapp rel="noopener" target="_blank">WhatsApp</a>
    <button class="bt bt--linha" type="button" data-partilhar hidden>Partilhar…</button>
    ${duelo.estado === 'aberto' ? '<button class="bt bt--linha" type="button" data-imagem>Criar imagem</button>' : ''}
  </div>
</section>
<section class="sec" aria-labelledby="t-outros">
  ${cabSec('t-outros', 'Não fique por aqui', 'Outros duelos', ['/duelos', 'Ver todos'])}
  ${lista(outros, 'Não há outros duelos de momento.')}
</section>`;
}

// ---------- Listas ----------

export function duelosBody({ duelos, categoria, contagem }) {
  const chip = (slug, nome, n) => `<a class="chip" href="/duelos${slug ? `?categoria=${slug}` : ''}"${(categoria ?? '') === slug ? ' aria-current="page"' : ''}>${nome}<span>${n}</span></a>`;
  const total = Object.values(contagem).reduce((s, c) => s + c.total, 0);
  const por = (estado) => duelos.filter((d) => d.estado === estado);
  const nome = categoria ? CATEGORIAS.find((c) => c.slug === categoria).nome : null;
  return `<header class="topo"><p class="topo__k">${nome ? `Categoria · ${esc(nome)}` : 'Todos os duelos'}</p><h1 class="topo__t">${nome ? `Duelos de ${esc(nome.toLowerCase())}` : 'Escolha o seu lado'}</h1><p class="topo__l">Um duelo por semana, um por dia e o arquivo de todos os que já fecharam.</p></header>
<nav class="chips" aria-label="Categorias">${chip('', 'Todas', total)}${CATEGORIAS.map((c) => chip(c.slug, c.nome, contagem[c.slug]?.total ?? 0)).join('')}</nav>
<section class="sec" aria-labelledby="t-ab">${cabSec('t-ab', 'Pode votar já', 'Abertos')}${lista(por('aberto'), 'Nenhum duelo aberto nesta categoria.')}</section>
<section class="sec" aria-labelledby="t-ag">${cabSec('t-ag', 'Marque na agenda', 'Em breve')}${lista(por('agendado'), 'Nada marcado nesta categoria. <a class="lk" href="/sugerir">Sugira um duelo</a>.')}</section>
<section class="sec" aria-labelledby="t-fe">${cabSec('t-fe', 'Já se decidiu', 'Fechados')}${lista(por('fechado'), 'Ainda não fechou nenhum duelo nesta categoria.')}</section>`;
}

export function arquivoBody({ fechados, categoria }) {
  const chip = (slug, nome) => `<a class="chip" href="/arquivo${slug ? `?categoria=${slug}` : ''}"${(categoria ?? '') === slug ? ' aria-current="page"' : ''}>${nome}</a>`;
  const linha = (d) => {
    const v = d.vencedor && d.vencedor !== 'empate' ? d.vencedor : null;
    const lado = (k) => `<span class="arq__lado arq__lado--${k}${v === k ? ' arq__lado--v' : v ? ' arq__lado--p' : ''}">${retrato(d[k], k, { sizes: '72px', alt: '' })}<span><b>${esc(d[k].nome)}</b><small>${num(d[k].pontos)} pontos</small></span>${v === k ? '<span class="arq__coroa" aria-label="vencedor">🏆</span>' : ''}</span>`;
    return `<li class="arq"><a href="/duelos/${d.slug}">
      <span class="arq__cab"><small>${esc(d.categoriaNome)} · fechou ${esc(dataCurta(d.fim))}</small><b>${esc(d.pergunta)}</b></span>
      <span class="arq__lados">${lado('a')}<span class="arq__vs" aria-hidden="true">VS</span>${lado('b')}</span>
      <span class="arq__bar">${barra(d)}</span>
      <span class="arq__v">${v ? `Venceu ${esc(d[v].nome)} por ${num(Math.abs(d.a.pontos - d.b.pontos))} pontos` : d.vencedor === 'empate' ? 'Empate' : 'Sem votos'} · ${num(d.a.gratis + d.b.gratis)} votos grátis e ${num(d.a.super + d.b.super)} super-votos</span>
    </a></li>`;
  };
  return `<header class="topo"><p class="topo__k">Arquivo</p><h1 class="topo__t">Quem já ganhou</h1><p class="topo__l">Os resultados ficam guardados com os votos grátis e os super-votos de cada lado.</p></header>
<nav class="chips" aria-label="Categorias">${chip('', 'Todas')}${CATEGORIAS.map((c) => chip(c.slug, c.nome)).join('')}</nav>
<section class="sec" aria-label="Resultados">${fechados.length ? `<ol class="arquivo">${fechados.map(linha).join('')}</ol>` : vazio('Ainda não fechou nenhum duelo nesta categoria.')}</section>`;
}

// ---------- Como funciona ----------

export const FAQ = [
  ['Votar custa dinheiro?', `Não. Cada pessoa tem um voto grátis em cada duelo, sem precisar de conta. Os super-votos são opcionais.`],
  ['Quanto vale um super-voto?', `Custa ${REGRAS.precoSuperVoto} € e vale ${REGRAS.pontosSuperVoto} pontos, ou seja, o mesmo que ${REGRAS.pontosSuperVoto} votos grátis. Na hora dupla vale ${REGRAS.pontosSuperVoto * REGRAS.multiplicadorHoraDupla} pontos.`],
  ['O que é a hora dupla?', `Todos os dias das ${REGRAS.horaDupla.inicio}h às ${REGRAS.horaDupla.fim}h (hora de Lisboa) os super-votos valem a dobrar. A equipa também marca horas duplas especiais, anunciadas no topo de todas as páginas.`],
  ['Isto é uma aposta?', 'Não. Ninguém ganha dinheiro nem prémios com o resultado. O super-voto é só uma forma de apoiar o seu lado e ajudar o site a existir.'],
  ['O dinheiro vai para os jogadores ou para os restaurantes?', 'Não. O site não tem ligação às pessoas, clubes ou marcas dos duelos. O dinheiro dos super-votos é a receita do site.'],
  ['Quem pode comprar super-votos?', `Só maiores de ${REGRAS.idadeMinima} anos, com conta. A data de nascimento é pedida ao criar a conta.`],
  ['Há limite?', `Sim. Ninguém gasta mais de ${REGRAS.limiteDiarioMax} € por dia, e cada pessoa pode baixar o seu limite para ${REGRAS.limitesDiarios.slice(0, -1).join(', ')} € ou pôr a conta em pausa durante ${REGRAS.diasPausa} dias.`],
  ['Posso pedir o dinheiro de volta?', 'O super-voto entra no duelo no momento da compra, por isso, ao confirmar, aceita que o serviço é prestado logo. Se houve um erro (por exemplo, um pagamento a dobrar), escreva-nos e devolvemos.'],
  ['Como se escolhem os duelos?', 'A equipa escolhe a partir das sugestões mais pedidas. Qualquer pessoa pode sugerir um duelo e pedir os dos outros.'],
  ['Posso criar duelos e ganhar dinheiro?', `Sim. Com conta (só maiores de ${REGRAS.idadeMinima}) ative a conta de criador na Comunidade. Recebe ${Math.round(REGRAS.comissaoCriador * 100)} % dos super-votos dados aos seus duelos, ou ${Math.round(REGRAS.comissaoCertificado * 100)} % se for certificado, e pode levantar a partir de ${REGRAS.levantamentoMinimo} €.`],
  ['O que é um criador certificado?', `Um criador que a equipa confirmou. Tem o selo ✓, recebe mais por cada super-voto, pode ter até ${REGRAS.maxDuelosCertificado} duelos ativos e os duelos abrem sem esperar pela revisão.`],
  ['Posso apagar a minha conta?', 'Sim, na página da conta. Também pode descarregar tudo o que guardamos sobre si.'],
];

export function comoBody() {
  return `<header class="topo"><p class="topo__k">Como funciona</p><h1 class="topo__t">Votos, super-votos e hora dupla</h1><p class="topo__l">Tudo o que precisa de saber antes de escolher um lado.</p></header>
${passos({ titulo: false })}
<section class="sec calc" aria-labelledby="t-calc">
  ${cabSec('t-calc', 'Faça as contas', 'Quanto vale o seu apoio')}
  <form class="calc__f" data-calc>
    <div class="campo"><label for="calc-n">Super-votos</label><input id="calc-n" name="n" type="range" min="1" max="${REGRAS.maxPorCompra}" value="5"></div>
    <label class="check"><input type="checkbox" name="dobro"> <span>É hora dupla</span></label>
  </form>
  <p class="calc__r" aria-live="polite" data-calc-r><b>5 super-votos</b> custam <b>5 €</b> e valem <b>50 pontos</b>, o mesmo que 50 votos grátis.</p>
</section>
<section class="sec faq" aria-labelledby="t-faq">${cabSec('t-faq', 'Dúvidas', 'Perguntas frequentes')}
  ${FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
</section>
<section class="sec calma" id="calma" aria-labelledby="t-calma">
  <h2 class="sec__t" id="t-calma">Gaste com calma</h2>
  <p>Os duelos são para discutir com os amigos, não para gastar o que faz falta. Por isso:</p>
  <ul>
    <li>nunca se gasta mais de ${REGRAS.limiteDiarioMax} € por dia, e pode baixar o seu limite na conta;</li>
    <li>pode pôr a conta em pausa durante ${REGRAS.diasPausa} dias, sem volta atrás antes do fim;</li>
    <li>cada compra mostra quanto já gastou hoje;</li>
    <li>se sente que está a gastar demais, fale com alguém de confiança ou ligue para o SNS 24 (808 24 24 24), que o encaminha para ajuda.</li>
  </ul>
</section>`;
}

// ---------- Sugerir e contacto ----------

const campo = ({ id, name, label, type = 'text', extra = '', hint = '' }) =>
  `<div class="campo"><label for="${id}">${label}</label><input id="${id}" name="${name}" type="${type}"${hint ? ` aria-describedby="${id}-h"` : ''} ${extra}>${hint ? `<span class="campo__h" id="${id}-h">${hint}</span>` : ''}<span class="campo__e" data-error="${name}"></span></div>`;

const sugLinha = (s) => `<li class="sug" data-sug="${esc(s.id)}"><span class="sug__tx"><small>${esc(CATEGORIAS.find((c) => c.slug === s.categoria)?.nome ?? '')}</small><b>${esc(s.aNome)} <span>vs</span> ${esc(s.bNome)}</b><span>${esc(s.pergunta)}</span></span>
  <button class="bt bt--peq bt--linha sug__bt" type="button" data-pedir="${esc(s.id)}" aria-label="Também quero o duelo ${esc(s.aNome)} contra ${esc(s.bNome)} (${num(s.votos)} pedidos)">＋ <b>${num(s.votos)}</b></button></li>`;

export function sugerirBody({ sugestoes }) {
  return `<header class="topo"><p class="topo__k">Sugerir</p><h1 class="topo__t">Que duelo falta aqui?</h1><p class="topo__l">Escolha dois lados e uma pergunta. Carregue no ＋ das sugestões dos outros para as pedir também: as mais pedidas passam a duelo.</p></header>
<div class="sec sec--duas sec--form">
  <form class="form painel" data-sugerir novalidate>
    <h2>Nova sugestão</h2>
    <p class="form__erro" data-form-error tabindex="-1" hidden></p>
    ${campo({ id: 's-perg', name: 'pergunta', label: 'Pergunta', extra: 'required maxlength="90" placeholder="Qual é o melhor petisco?"' })}
    <div class="linha2">
      ${campo({ id: 's-a', name: 'aNome', label: 'Lado A', extra: 'required maxlength="40" placeholder="Tremoços"' })}
      ${campo({ id: 's-b', name: 'bNome', label: 'Lado B', extra: 'required maxlength="40" placeholder="Amendoins"' })}
    </div>
    <div class="campo"><label for="s-cat">Categoria</label><select id="s-cat" name="categoria">${CATEGORIAS.map((c) => `<option value="${c.slug}">${esc(c.nome)}</option>`).join('')}</select><span class="campo__e" data-error="categoria"></span></div>
    ${campo({ id: 's-autor', name: 'autor', label: 'O seu nome <span class="opc">(opcional)</span>', extra: 'maxlength="40" autocomplete="given-name"' })}
    <div class="hp" aria-hidden="true"><label for="s-website">Não preencher</label><input id="s-website" name="website" tabindex="-1" autocomplete="off"></div>
    <button class="bt bt--cheio" type="submit">Enviar sugestão</button>
  </form>
  <section aria-labelledby="t-sugs">
    <h2 class="sec__t" id="t-sugs">As mais pedidas</h2>
    <ol class="sugs" data-sugs>${sugestoes.length ? sugestoes.map(sugLinha).join('') : '<li class="vazio">Ainda não há sugestões. Seja o primeiro.</li>'}</ol>
  </section>
</div>`;
}

export function contactoBody() {
  return `<header class="topo"><p class="topo__k">Contacto</p><h1 class="topo__t">Fale connosco</h1><p class="topo__l">Dúvidas sobre um pagamento, a conta ou uma ideia para o site. Respondemos por email em dias úteis.</p></header>
<div class="sec sec--duas sec--form">
  <form class="form painel" data-contacto novalidate>
    <p class="form__erro" data-form-error tabindex="-1" hidden></p>
    ${campo({ id: 'c-nome', name: 'nome', label: 'Nome', extra: 'required maxlength="80" autocomplete="name"' })}
    ${campo({ id: 'c-email', name: 'email', label: 'Email', type: 'email', extra: 'required maxlength="120" autocomplete="email"' })}
    <div class="campo"><label for="c-ass">Assunto</label><select id="c-ass" name="assunto">${Object.entries(ASSUNTOS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select><span class="campo__e" data-error="assunto"></span></div>
    <div class="campo"><label for="c-msg">Mensagem</label><textarea id="c-msg" name="mensagem" rows="6" maxlength="2000" required></textarea><span class="campo__e" data-error="mensagem"></span></div>
    <div class="hp" aria-hidden="true"><label for="c-website">Não preencher</label><input id="c-website" name="website" tabindex="-1" autocomplete="off"></div>
    <p class="campo__h">Usamos o seu email só para responder. Veja a <a class="lk" href="/privacidade">política de privacidade</a>.</p>
    <button class="bt bt--cheio" type="submit">Enviar mensagem</button>
  </form>
  <aside class="contacto__lado" aria-label="Antes de escrever">
    <h2>Antes de escrever</h2>
    <ul>
      <li><b>Pagamentos e faturas:</b> o número da fatura está no histórico da <a class="lk" href="/conta">sua conta</a>. Junte-o à mensagem.</li>
      <li><b>Limites e pausa:</b> muda-os sozinho na conta, sem esperar por nós.</li>
      <li><b>Um argumento ofensivo:</b> use o botão "Denunciar" junto dele.</li>
      <li><b>Ideias de duelos:</b> são mais rápidas na página <a class="lk" href="/sugerir">Sugerir</a>.</li>
    </ul>
  </aside>
</div>`;
}

// ---------- Textos legais ----------

const legal = (k, t, corpo) => `<header class="topo"><p class="topo__k">${k}</p><h1 class="topo__t">${t}</h1></header><section class="sec texto">${corpo}<p class="nota">Texto de exemplo para a demonstração. Antes de lançar o site a sério, deve ser revisto por um jurista.</p></section>`;

export const termosBody = () =>
  legal(
    'Termos',
    'Termos de utilização',
    `<h2>O serviço</h2><p>O Duelos organiza votações de opinião entre dois lados. O resultado não tem valor oficial nem dá prémios.</p>
<h2>Votos grátis</h2><p>Cada pessoa pode dar um voto grátis em cada duelo aberto. Votos feitos de forma automática ou com várias identidades podem ser anulados.</p>
<h2>Super-votos</h2><p>O super-voto é um serviço digital: custa ${REGRAS.precoSuperVoto} € e soma ${REGRAS.pontosSuperVoto} pontos ao lado escolhido (${REGRAS.pontosSuperVoto * REGRAS.multiplicadorHoraDupla} na hora dupla). É prestado no momento da compra; ao confirmar, aceita que fica sem o direito de desistência de 14 dias, que só existe antes de o serviço ser prestado. Cada compra tem fatura.</p>
<h2>Idade e limites</h2><p>Só maiores de ${REGRAS.idadeMinima} anos podem criar conta e comprar super-votos. Há um limite de ${REGRAS.limiteDiarioMax} € por dia e por pessoa.</p>
<h2>Argumentos e sugestões</h2><p>Quem escreve um argumento é responsável pelo que escreve. Não são aceites insultos, ameaças, mentiras sobre pessoas, dados pessoais de terceiros ou publicidade. A equipa pode esconder ou apagar qualquer argumento ou sugestão.</p>
<h2 id="criadores">Criadores</h2><p>Qualquer pessoa com conta (maior de ${REGRAS.idadeMinima} anos) pode ativar a conta de criador e criar duelos. O criador recebe ${Math.round(REGRAS.comissaoCriador * 100)} % do valor dos super-votos dados aos seus duelos (${Math.round(REGRAS.comissaoCertificado * 100)} % se for certificado); o resto fica para o Duelos. Os duelos não são apostas: nem quem vota nem quem cria pode prometer prémios. Não são aceites duelos sobre pessoas privadas, com insultos, mentiras, conteúdo sexual ou violência. A equipa revê os duelos de quem não está certificado antes de os abrir e pode retirar qualquer duelo ou certificação. Os levantamentos (mínimo ${REGRAS.levantamentoMinimo} €) são pagos depois de confirmada a identidade do criador; o criador é responsável por declarar estes rendimentos às Finanças.</p>
<h2>Pessoas e marcas</h2><p>Os duelos podem falar de pessoas públicas, clubes, pratos ou marcas. O Duelos não tem ligação a nenhum deles e eles não recebem dinheiro dos super-votos.</p>
<h2>Conduta</h2><p>Podemos encerrar contas que tentem enganar a contagem.</p>`,
  );

export const privacidadeBody = () =>
  legal(
    'Privacidade',
    'Política de privacidade',
    `<h2>O que guardamos</h2><ul><li><b>Sem conta:</b> um código anónimo numa cookie, para o voto grátis contar uma vez e para os apoios aos argumentos.</li><li><b>Com conta:</b> nome, email, data de nascimento (para confirmar a idade), os votos, o histórico de super-votos, os argumentos e o limite diário escolhido.</li><li><b>Pagamentos:</b> o número de telefone do MB WAY só é usado para o pedido de pagamento.</li><li><b>Contacto e sugestões:</b> o nome e o email que escrever, só para responder.</li></ul>
<h2>Para quê</h2><p>Para contar os votos, confirmar a idade, emitir faturas, cumprir os limites de gasto e responder às mensagens.</p>
<h2>Quanto tempo</h2><p>As faturas ficam o tempo que a lei obriga, sem ligação à pessoa depois de a conta ser apagada. O resto apaga-se com a conta.</p>
<h2>Os seus direitos</h2><p>Na página da conta pode descarregar os seus dados e apagar a conta. Para corrigir alguma coisa, escreva-nos pelo <a class="lk" href="/contacto">contacto</a>. Pode também queixar-se à CNPD.</p>`,
  );

export const cookiesBody = () =>
  legal(
    'Cookies',
    'Cookies',
    `<p>Usamos apenas cookies necessárias ao funcionamento. Por isso não pedimos consentimento, só avisamos.</p>
<table class="tab"><thead><tr><th scope="col">Nome</th><th scope="col">Para quê</th><th scope="col">Duração</th></tr></thead><tbody>
<tr><td><code>duelos_votante</code></td><td>Código anónimo para cada pessoa votar de graça só uma vez em cada duelo e apoiar argumentos uma vez</td><td>1 ano</td></tr>
<tr><td><code>duelos_refresh</code></td><td>Manter a sessão de quem entrou na conta (só é enviada para o endereço da sessão)</td><td>7 dias</td></tr>
</tbody></table>
<p>O browser também guarda, no próprio aparelho, se já fechou o aviso de cookies e a sessão aberta. Não há publicidade, estatísticas de terceiros nem botões de redes sociais que sigam o que faz.</p>`,
  );

// ---------- 404 ----------

export const erroBody = () => `<section class="erro">
  <div class="erro__tubos" aria-hidden="true"><span class="erro__t"></span><span class="erro__vs">VS</span><span class="erro__t"></span></div>
  <p class="topo__k">Erro 404</p>
  <h1 class="topo__t">Este duelo não existe</h1>
  <p class="topo__l">Os dois tubos estão vazios: a página pode ter mudado de endereço ou nunca ter existido.</p>
  <p class="erro__bts"><a class="bt bt--cheio" href="/">Ver o duelo da semana</a><a class="bt bt--linha" href="/duelos">Todos os duelos</a></p>
</section>`;

