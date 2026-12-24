import { AVISOS, PERIODOS, PRECO, SITE, TESTE_DIAS, TIPOS } from '../../config/site.js';
import { CADEIRAS, EXEMPLOS, FILA, PERGUNTAS } from '../../data/historia.js';
import { esc, initialData } from '../html.js';

const estados = ['A responder, até às 08:53', 'A seguir', 'Não cabe nesta hora'];
const foto = (nome, alt, w = 480, h = 400, extra = 'loading="lazy"') => `<img src="/img/${nome}-480.webp" srcset="/img/${nome}-480.webp 480w, /img/${nome}-800.webp 800w" sizes="(max-width: 700px) 46vw, 300px" width="${w}" height="${h}" alt="${alt}" ${extra}>`;

const balao = (t, eu) => `<p class="balao${eu ? ' balao--eu' : ''}">${t}</p>`;
const mini = (linha) => `<div class="mini"><p><b>10:30</b> Simão<span>corte e barba</span></p>${linha}<p><b>12:00</b> Jaime<span>corte</span></p></div>`;
const MOMENTOS = [
  ['08:42',
    balao('Hoje não consigo ir, desculpem. Podem desmarcar?', 1) + balao('Está desmarcado, Hugo. Queres que te avisemos quando houver outra hora?') + balao('Sim, à tarde', 1),
    mini('<p class="mini__livre"><b>11:30</b> livre<span>30 min</span></p>'), ''],
  ['08:43', '',
    '<div class="nota"><h4>Quem cabe nesta meia hora</h4><p>Miguel, quer vir antes de sexta<b>1.º</b></p><p>Tomás, a 6 minutos<b>2.º</b></p><p>Rafael, precisa de 45 min<b>não cabe</b></p></div>',
    balao('Olá Miguel, abriu uma hora <b>hoje às 11:30</b> com o Duarte. Queres trocar a de sexta? Guardamos-te o lugar até às 08:53.')],
  ['08:47', '', mini('<p class="mini__nova"><b>11:30</b> Miguel<span>corte</span></p>'), balao('Boa, vou já hoje!', 1) + balao('Combinado. Até já, às 11:30. A de sexta fica para outra pessoa.')],
  ['08:48', '<div class="nota"><h4>O Hugo passa para a fila</h4><p>Corte, 30 minutos, só à tarde. É avisado quando abrir uma hora.</p></div>',
    '<div class="nota"><h4>E a sexta às 17:00, que era do Miguel?</h4><p>Ficou livre e já foi oferecida ao Zeca, que só tinha hora na terça.</p></div>', ''],
];

export const inicio = () => `<section class="hero" aria-labelledby="titulo">
  <div class="hero__texto">
    <h1 id="titulo">Alguém desmarcou. A cadeira não fica vazia.</h1>
    <p>Quando abre uma hora, mandamos mensagem a quem está à espera e cabe nela. Uma pessoa de cada vez, até alguém dizer que sim.</p>
  </div>
  <div class="palco">
  <div class="sala" id="sala">
    <picture>
      <source media="(max-width: 759px)" srcset="/img/fila-tel-412.webp 412w, /img/fila-tel-640.webp 640w, /img/fila-tel-824.webp 824w" sizes="100vw" width="412" height="392">
      <img src="/img/fila-1440.webp" srcset="/img/fila-1080.webp 1080w, /img/fila-1440.webp 1440w, /img/fila-2160.webp 2160w" sizes="100vw" width="1440" height="620" alt="Sete cadeiras de barbeiro em fila. Seis têm uma pessoa sentada e a das 11:30 está vazia." fetchpriority="high">
    </picture>
    <canvas id="tela" aria-hidden="true"></canvas>
  </div>
  <ul class="horas" id="horas" aria-label="As horas desta manhã">
    ${CADEIRAS.map(([hora, nome], i) => `<li style="--i:${i}"><button type="button" data-lugar="${i}"${nome ? '' : ' class="livre" disabled'}><b>${hora}</b> <span>${nome ?? 'livre'}</span><i class="so-leitor">${nome ? ', desmarcar' : ''}</i></button></li>`).join('\n    ')}
  </ul>
  </div>
  <div class="fila">
    <div class="fila__hora" id="vaga"><h2>11:30 ficou livre</h2><p>Corte, 30 minutos, com o Duarte. O Hugo desmarcou às 08:42.</p></div>
    <ol class="fila__gente" id="fila" aria-label="Lista de espera">${FILA.map((p, i) => `<li class="${i === 0 ? 'responde' : i === 2 ? 'nao' : ''}"><h3>${p.nome}</h3><p>${p.nota}</p><p class="estado">${estados[i]}</p></li>`).join('')}</ol>
    <div class="fila__cadeia" id="elo"><h3>Se o Miguel aceitar</h3><p>A hora dele, sexta às 17:00, é oferecida a seguir.</p><p class="estado">A vaga em cadeia</p></div>
  </div>
  <p class="hero__dica"><span id="dica">Carrega numa pessoa para lhe desmarcar a hora e ver quem vem no lugar dela.</span></p>
  ${initialData({ cadeiras: CADEIRAS, fila: FILA })}
</section>

<section class="conversa" id="conversa" aria-labelledby="conversa-h">
  <div class="cab"><h2 id="conversa-h">Seis minutos, vistos de três lados</h2>
    <div class="tempo"><label for="tempo">Andar no tempo</label><input type="range" id="tempo" min="0" max="3" step="1" value="3" aria-valuetext="08:48"><output for="tempo">08:48</output></div></div>
  <div class="lados" id="lados">
    <div class="lados__nomes" aria-hidden="true"><p>Hugo<span>tinha hora às 11:30</span></p><p>Barbearia<span>quinta, cadeira do Duarte</span></p><p>Miguel<span>tinha hora só na sexta</span></p></div>
    ${MOMENTOS.map(([h, ...tres]) => `<div class="momento"><h3 class="momento__h">${h}</h3>${tres.map((c, i) => `<div class="lado lado--${i}${c ? '' : ' lado--vazio'}">${c ? `<p class="lado__quem">${['Hugo', 'Barbearia', 'Miguel'][i]}</p>${c}` : ''}</div>`).join('')}</div>`).join('\n    ')}
  </div>
</section>

<section class="cadeia" id="cadeia" aria-labelledby="cadeia-h">
  <div class="cab"><h2 id="cadeia-h">Uma desmarcação, três pessoas mais cedo</h2><p>Quem aceita vir antes deixa livre a hora que tinha. Essa também é oferecida, e a seguinte também. O buraco vai andando para a frente, até haver dias de sobra para o preencher.</p></div>
  <ol class="elos">
    <li><p class="elos__dia">Hoje</p><p class="elos__hora">11:30</p><p>Sai o <s>Hugo</s></p><p>Entra o <b>Miguel</b></p></li>
    <li><p class="elos__dia">Sexta</p><p class="elos__hora">17:00</p><p>Sai o <s>Miguel</s></p><p>Entra o <b>Zeca</b></p></li>
    <li><p class="elos__dia">Terça</p><p class="elos__hora">10:00</p><p>Sai o <s>Zeca</s></p><p>Entra a <b>Rita</b></p></li>
    <li class="elos__fim"><p class="elos__dia">Quinta que vem</p><p class="elos__hora">12:00</p><p>Era da <s>Rita</s></p><p>Falta uma semana inteira para a dar a alguém.</p></li>
  </ol>
</section>

<section class="cabe" aria-labelledby="cabe-h">
  <div class="cab"><h2 id="cabe-h">Só recebe mensagem quem cabe</h2><p>Escolhe uma hora livre e vê quem é avisado, por que ordem, e porque é que os outros não são.</p></div>
  <div class="cabe__jogo">
    ${EXEMPLOS.map((e, i) => `<input type="radio" name="hora" id="hora-${i}"${i ? '' : ' checked'}><label for="hora-${i}"><b>${e.titulo}</b>${e.tempo}</label>`).join('\n    ')}
    ${EXEMPLOS.map((e, i) => `<ul class="cabe__lista cabe__lista--${i}" aria-label="${e.titulo}">${e.pessoas.map((p) => `<li class="${p.motivo ? 'nao' : 'sim'}"><b>${p.nome}</b><span>${p.quer}</span><em>${p.motivo ?? (p.vez === 1 ? 'Recebe primeiro' : `Recebe em ${p.vez}.º lugar`)}</em></li>`).join('')}</ul>`).join('\n    ')}
  </div>
</section>

<section class="painel" aria-labelledby="painel-h">
  <div class="cab"><h2 id="painel-h">Desmarcar é um toque. O resto acontece sozinho.</h2><p>No painel vês o dia de cada cadeira, a quem a hora está a ser oferecida e quanto tempo falta para responder. Se a pessoa telefonar em vez de escrever, respondes por ela.</p></div>
  <div class="painel__fotos">
    <img class="painel__pc" src="/img/painel-960.webp" srcset="/img/painel-960.webp 960w, /img/painel-1600.webp 1600w" sizes="(max-width: 900px) 94vw, 70vw" width="1440" height="900" alt="A agenda da Barbearia do Duarte, com três cadeiras lado a lado e uma hora a ser oferecida ao Miguel" loading="lazy">
    <img class="painel__tel" src="/img/mensagem-400.webp" srcset="/img/mensagem-400.webp 400w, /img/mensagem-780.webp 780w" sizes="(max-width: 900px) 44vw, 20vw" width="390" height="780" alt="A página que o Miguel abre no telemóvel, com os botões para aceitar a hora ou ficar com a hora que já tem" loading="lazy">
  </div>
  <p class="painel__ver"><a class="bt" href="/entrar?demo">Abrir o painel de exemplo</a><a class="lk" href="/lista/barbearia-do-duarte">Entrar numa lista de espera</a></p>
</section>

<section class="oficios" id="oficios" aria-labelledby="oficios-h">
  <div class="cab"><h2 id="oficios-h">Para quem vive de hora marcada</h2></div>
  <ul>
    <li>${foto('barbeiro', 'Cadeira de barbeiro cor de laranja')}<h3>Barbeiros</h3><p>Cortes de meia hora que se enchem no próprio dia, com quem está perto.</p></li>
    <li>${foto('dentista', 'Cadeira de dentista com candeeiro e tabuleiro')}<h3>Dentistas</h3><p>Limpezas e consultas marcadas a semanas de distância, que podem vir para amanhã.</p></li>
    <li>${foto('cabeleireiro', 'Cadeirão amarelo com secador de pé')}<h3>Cabeleireiros</h3><p>Uma cor de hora e meia dá lugar a dois brushings, se for isso que cabe.</p></li>
    <li>${foto('estetica', 'Marquesa de estética com toalhas')}<h3>Estética</h3><p>Quem só pode ao sábado só ouve falar dos sábados.</p></li>
  </ul>
</section>

<section class="preco" id="preco" aria-labelledby="preco-h">
  <div class="preco__in"><h2 id="preco-h">${PRECO} € por mês, por cadeira</h2><p>Com tudo incluído e sem contrato. Os primeiros ${TESTE_DIAS} dias são grátis e não pedimos cartão. É um preço de exemplo, porque o projeto é fictício.</p><a class="bt bt--branco" href="/experimentar">Criar a minha conta</a></div>
</section>

<section class="perguntas" id="perguntas" aria-labelledby="perguntas-h">
  <h2 id="perguntas-h">Perguntas que nos fariam</h2>
  <div>${PERGUNTAS.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
</section>`;

const erro = (campo) => `<span class="erro" id="erro-${campo}" data-error="${campo}"></span>`;
const campo = (nome, rotulo, attrs = '') => `<label class="campo"><span>${rotulo}</span><input name="${nome}" aria-describedby="erro-${nome}" ${attrs}>${erro(nome)}</label>`;
export const DIAS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

export const entrar = () => `<div class="porta">
  <section class="folha" aria-labelledby="t"><h1 id="t">Entrar</h1>
    <form id="form-entrar" novalidate><p class="form__erro" role="alert" hidden></p>
      ${campo('email', 'Email', 'type="email" autocomplete="username" required')}
      ${campo('password', 'Palavra-passe', 'type="password" autocomplete="current-password" required')}
      <button class="bt" type="submit">Entrar</button></form>
    <p>Ainda não tem conta? <a href="/experimentar">Experimente ${TESTE_DIAS} dias</a></p></section>
  <section class="folha folha--demo" aria-labelledby="d"><h2 id="d">Só quer ver como é?</h2><p>Entre num dos negócios de exemplo. Pode desmarcar, aceitar e recusar à vontade: tudo volta ao início quando o servidor reinicia.</p>
    <button class="demo" type="button" data-demo="duarte@cadeira.exemplo"><b>Barbearia do Duarte</b>três cadeiras, sete pessoas à espera</button>
    <button class="demo" type="button" data-demo="ines@cadeira.exemplo"><b>Clínica da Praça</b>dois dentistas, quatro pessoas à espera</button></section>
</div>`;

export const experimentar = () => `<div class="porta porta--uma"><section class="folha" aria-labelledby="t"><h1 id="t">Experimentar ${TESTE_DIAS} dias</h1><p>Começa com os serviços habituais do seu ofício, e muda depois o que quiser.</p>
  <form id="form-registar" novalidate><p class="form__erro" role="alert" hidden></p>
    ${campo('negocio', 'Nome do negócio', 'autocomplete="organization" required')}
    <fieldset class="campo"><legend>O que é</legend><div class="opcoes">${Object.entries(TIPOS).map(([k, t], i) => `<label><input type="radio" name="tipo" value="${k}"${i ? '' : ' checked'}><span>${t.nome}</span></label>`).join('')}</div>${erro('tipo')}</fieldset>
    ${campo('name', 'O seu nome', 'autocomplete="name" required')}
    ${campo('email', 'Email', 'type="email" autocomplete="email" required')}
    ${campo('password', 'Palavra-passe (10 caracteres ou mais)', 'type="password" autocomplete="new-password" minlength="10" required')}
    <label class="mel" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
    <button class="bt" type="submit">Criar conta</button></form>
  <p>Já tem conta? <a href="/entrar">Entrar</a></p></section></div>`;

// O mesmo formulário serve a página pública e o painel
export const formEspera = (servicos, { publico = false } = {}) => `<form id="form-espera" novalidate><p class="form__erro" role="alert" hidden></p>
    ${campo('nome', publico ? 'O teu nome' : 'Nome', `autocomplete="${publico ? 'given-name' : 'off'}" required`)}
    ${campo('telemovel', 'Telemóvel', `type="tel" inputmode="numeric" autocomplete="${publico ? 'tel-national' : 'off'}" required`)}
    <label class="campo"><span>Serviço</span><select name="servicoId">${servicos.map((s) => `<option value="${esc(s.id)}">${esc(s.nome)}, ${s.duracao} min</option>`).join('')}</select>${erro('servicoId')}</label>
    <fieldset class="campo"><legend>${publico ? 'Quando podes vir' : 'Quando pode vir'}</legend><div class="opcoes">${Object.entries(PERIODOS).map(([k, t], i) => `<label><input type="radio" name="periodo" value="${k}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</div></fieldset>
    <fieldset class="campo"><legend>Dias</legend><div class="opcoes opcoes--dias">${DIAS.map((d, i) => `<label><input type="checkbox" name="dias" value="${i + 1}"${i < 6 ? ' checked' : ''}><span>${d}</span></label>`).join('')}</div>${erro('dias')}</fieldset>
    <label class="campo"><span>${publico ? 'Preciso de saber com' : 'Precisa de saber com'}</span><select name="avisoMin">${Object.entries(AVISOS).map(([k, t]) => `<option value="${k}"${k === '30' ? ' selected' : ''}>${t} de antecedência</option>`).join('')}</select></label>
    ${publico ? '<label class="mel" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>' : ''}
    <button class="bt" type="submit">${publico ? 'Pôr o meu nome na lista' : 'Juntar à lista'}</button></form>`;

export const lista = (n, servicos) => `<div class="porta porta--uma" data-slug="${esc(n.slug)}"><section class="folha" aria-labelledby="t"><h1 id="t">${esc(n.nome)}</h1><p>Não há hora para quando queres? Deixa o teu nome. Quando alguém desmarcar e couberes nessa hora, és avisado.</p>
  ${formEspera(servicos, { publico: true })}
  <p class="miudo">Guardamos só o que escreves aqui, para te avisar de uma hora. <a href="/privacidade">Privacidade</a></p></section></div>`;

export const convite = ({ oferta, antiga, vaga, prof, servico, negocio, textos }) => `<div class="convite" data-token="${esc(oferta.token)}" data-ate="${esc(oferta.expiraEm)}">
  <img src="/img/vaga-412.webp" srcset="/img/vaga-412.webp 412w, /img/vaga-824.webp 824w" sizes="(max-width: 520px) 100vw, 480px" width="412" height="300" alt="" fetchpriority="high">
  <section class="convite__folha" aria-labelledby="t">
    <h1 id="t" tabindex="-1">${esc(oferta.nome)}, queres vir ${esc(textos.vaga)}?</h1>
    <p data-texto>Abriu uma hora com ${esc(prof.nome)}, ${esc(negocio.nome)}. ${esc(servico.nome)}, ${servico.duracao} minutos.${antiga ? ` Se vieres, a tua de ${esc(textos.antiga)} passa para outra pessoa.` : ''}</p>
    <p class="convite__tempo" data-tempo>Guardamos-te o lugar durante mais uns minutos.</p>
    <div class="convite__bts" data-botoes><button class="bt" type="button" data-aceita="1">Quero, ${esc(textos.curto)}</button><button class="bt bt--claro" type="button" data-aceita="0">${antiga ? `Fico com a de ${esc(textos.antigaDia)}` : 'Desta vez não posso'}</button></div>
    <p class="form__erro" role="alert" hidden></p>
  </section></div>`;

export const conviteFechado = (titulo, texto) => `<div class="convite"><img src="/img/vaga-412.webp" srcset="/img/vaga-412.webp 412w, /img/vaga-824.webp 824w" sizes="(max-width: 520px) 100vw, 480px" width="412" height="300" alt=""><section class="convite__folha"><h1>${esc(titulo)}</h1><p>${esc(texto)}</p></section></div>`;

export const privacidade = () => `<article class="texto"><h1>Privacidade</h1>
  <h2>O que se guarda</h2><p>De quem está à espera: nome, telemóvel, serviço, dias e horas em que pode vir. De quem tem conta: nome, email e a palavra-passe cifrada. Nada disto vai para uma base de dados: fica na memória do servidor e desaparece quando ele reinicia.</p>
  <h2>Quem vê</h2><p>Só o negócio em cuja lista a pessoa se inscreveu. Os outros negócios não têm acesso.</p>
  <h2>Mensagens</h2><p>Nesta demonstração não é enviado nenhum SMS nem email. A mensagem aparece no painel, com o endereço que o cliente abriria no telemóvel.</p>
  <h2>Cookies</h2><p>Há um, só para manter a sessão de quem entra no painel. Não há publicidade nem estatísticas de visitas.</p>
  <p>A ${SITE.name} é um projeto fictício. Não escreva dados verdadeiros de outras pessoas.</p></article>`;

export const naoEncontrada = () => `<article class="texto"><h1>Esta cadeira não existe</h1><p>O endereço está errado ou a página mudou de sítio.</p><p><a class="bt" href="/">Voltar ao início</a></p></article>`;
