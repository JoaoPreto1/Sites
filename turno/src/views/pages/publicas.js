import { DIAS_CURTOS, PLANOS, SITE, TESTE_DIAS } from '../../config/site.js';
import { diasDaSemana, hojeIso, inicioSemana, somarDias } from '../../utils/tempo.js';
import { esc } from '../html.js';

const SETA = '<svg class="seta" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 6h8M4.5 2.5 8 6l-3.5 3.5"/></svg>';

// Semana de exemplo da janela da página inicial: [nome, iniciais, turnos por dia (null = folga)]
const EXEMPLO = [
  ['Marta', 'MR', [null, ['11–16', 'sala'], ['18–24', 'sala'], ['18–24', 'sala'], ['18–24', 'troca'], ['12–24', 'sala'], null]],
  ['João', 'JP', [null, ['9–17', 'cozinha'], ['9–17', 'cozinha'], ['9–17', 'cozinha'], null, ['16–24', 'cozinha'], ['11–19', 'cozinha']]],
  ['Rui', 'RS', [null, ['17–01', 'bar'], ['17–01', 'bar'], ['17–01', 'bar'], null, ['18–24', 'bar'], null]],
  ['Inês', 'IN', [null, ['18–24', 'sala'], ['18–24', 'sala'], null, ['11–16', 'sala'], null, ['12–19', 'sala']]],
  ['Ana', 'AC', [null, ['16–24', 'cozinha'], ['16–24', 'cozinha'], ['16–24', 'cozinha'], ['16–24', 'cozinha'], ['12–20', 'cozinha'], null]],
];
const NOME_EQUIPA = { sala: 'Sala', cozinha: 'Cozinha', bar: 'Bar', troca: 'Troca com o Tiago' };

function janelaEscala() {
  const segunda = somarDias(inicioSemana(hojeIso()), 7);
  const dias = diasDaSemana(segunda);
  const cab = dias.map((d, i) => `<span${i === 4 ? ' class="sel"' : ''}>${DIAS_CURTOS[i]} ${Number(d.slice(8))}</span>`).join('');
  const linhas = EXEMPLO.map(
    ([nome, ini, turnos]) => `<div class="jg__linha"><span class="jg__pessoa"><i>${ini}</i>${nome}</span>${turnos
      .map((t) => (t ? `<span class="tc tc--${t[1]}"><b>${t[0]}</b><small>${NOME_EQUIPA[t[1]]}</small></span>` : '<span class="tc tc--folga">Folga</span>'))
      .join('')}</div>`,
  ).join('');
  return `<div class="janela" aria-hidden="true">
  <div class="janela__barra"><span class="janela__pontos"><i></i><i></i><i></i></span><span>turno.exemplo/escala</span></div>
  <div class="janela__corpo">
    <div class="jg">
      <div class="jg__topo"><b>Tasca do Largo</b><span class="chip chip--on">Semana de ${Number(segunda.slice(8))}</span><span class="chip">Sala</span><span class="chip">Cozinha</span><span class="chip">Bar</span><span class="jg__total">9 pessoas · 266 h · 2 551 €</span></div>
      <div class="jg__cab"><span></span>${cab}</div>
      ${linhas}
    </div>
    <aside class="jp">
      <p class="jp__t">Pedidos de troca</p>
      <div class="jp__card"><p><b>Marta</b> pede ao <b>Tiago</b> para ficar com sexta, 18:00–24:00.</p><p class="jp__ok">O Tiago fica com 18 h de descanso. Cumpre.</p><div class="jp__bts"><span class="mini mini--on">Aprovar</span><span class="mini">Recusar</span></div></div>
      <div class="jp__card"><p><b>Inês</b> pede à <b>Marta</b> o domingo ao almoço.</p><p class="jp__av">A Marta passa das 40 h do contrato.</p><div class="jp__bts"><span class="mini">À espera da Marta</span></div></div>
      <div class="jp__custo"><span>Custo da semana</span><b>2 551 €</b><div class="barras"><i style="width:39%"></i><i style="width:42%"></i><i style="width:19%"></i></div><small>Sala 103 h · Cozinha 112 h · Bar 51 h</small></div>
    </aside>
  </div>
</div>`;
}

const PERGUNTAS = [
  ['A equipa tem de instalar alguma coisa?', 'Não. O Turno abre no navegador do telemóvel, com o email e a palavra-passe provisória que a gerência cria para cada pessoa.'],
  ['Posso repetir a escala da semana passada?', 'Sim. Numa semana vazia, "Copiar semana anterior" traz os turnos todos e salta os que já não cumprem o descanso, para os resolver à mão.'],
  ['Que regras confirma o Turno?', 'Onze horas de descanso entre turnos, turnos de 12 horas no máximo, seis dias seguidos no máximo e só quem está habilitado na sala, na cozinha ou no bar. Avisa também quem passa das horas do contrato.'],
  ['Quem vê o quê?', 'Cada pessoa vê os seus turnos, quem está de serviço no mesmo dia e os seus pedidos de troca. Custos, horas e a equipa inteira só a gerência vê.'],
  ['Funciona com o meu programa de salários?', 'O Turno exporta as horas do mês num ficheiro CSV com ponto e vírgula, que o Excel abre direto: horas na escala, feitas, noturnas e a diferença de cada pessoa.'],
  [`O que acontece no fim dos ${TESTE_DIAS} dias?`, 'Escolhe um plano ou a conta fica só de leitura. Não pedimos cartão para experimentar.'],
];
export const perguntas = PERGUNTAS;

export function inicio() {
  return `<section class="hero" aria-labelledby="hero-h">
  <div class="hero__txt">
    <p class="pilula"><span>Novo</span>Horas noturnas separadas na exportação</p>
    <h1 id="hero-h">Escalas para restaurantes, sem papel</h1>
    <p class="hero__lead">Faça a escala da semana em dez minutos. A equipa vê-a no telemóvel, pede trocas, e o Turno só deixa aprovar as que cumprem as 11 horas de descanso.</p>
    <div class="hero__bts"><a class="bt bt--escuro bt--grande" href="/experimentar">Experimentar ${TESTE_DIAS} dias${SETA}</a><a class="bt bt--claro bt--grande" href="/entrar?demo=1">Ver a escala de exemplo</a></div>
  </div>
  <div class="hero__janela">${janelaEscala()}</div>
</section>

<section class="sec" id="escalas" aria-labelledby="escalas-h">
  <div class="in">
    <div class="sec__cab"><h2 id="escalas-h">Da escala às horas pagas</h2><p>No computador do escritório e no telemóvel de cada um.</p></div>
    <div class="tres">
      <article class="cartao">
        <div class="cartao__vis cartao__vis--fone" aria-hidden="true"><div class="mfone"><div class="aviso"><b>Escala publicada</b>Semana de 21: 5 turnos, 35 horas.</div><div class="aviso"><b>O Rui aceitou a troca</b>Sexta 18–24 passa para si.</div></div></div>
        <h3>A equipa recebe a escala no telemóvel</h3><p>Sem grupos de mensagens nem fotografias da folha afixada na cozinha. Cada um vê os seus turnos e quem está de serviço.</p>
      </article>
      <article class="cartao">
        <div class="cartao__vis" aria-hidden="true"><div class="custo"><div><span>Sala</span><i style="--w:86%"></i><span>103 h</span></div><div><span>Cozinha</span><i class="acima" style="--w:100%"></i><span>112 h</span></div><div><span>Bar</span><i style="--w:43%"></i><span>51 h</span></div></div></div>
        <h3>Vê o custo antes de publicar</h3><p>Horas e euros por equipa, calculados com o custo por hora de cada pessoa, enquanto a semana ainda está em rascunho.</p>
      </article>
      <article class="cartao">
        <div class="cartao__vis" aria-hidden="true"><div class="relogio"><span>Inês · Sala</span><b>17:58</b><span class="mini mini--on">Marcar entrada</span></div></div>
        <h3>As horas saem certas para o salário</h3><p>Entrada e saída marcadas no telemóvel até uma hora antes do turno, somadas no fim do mês.</p>
      </article>
    </div>
    <ol class="passos">
      <li><b>Junte a equipa</b><span>Nome, email, equipas e horas de contrato. Cada pessoa recebe uma palavra-passe provisória.</span></li>
      <li><b>Faça a semana</b><span>Clique num dia para pôr um turno, ou copie a semana anterior. Os erros aparecem logo na grelha.</span></li>
      <li><b>Publique</b><span>A equipa é avisada na app. As alterações ficam por publicar até voltar a carregar no botão.</span></li>
    </ol>
  </div>
</section>

<section class="sec sec--escura" id="trocas" aria-labelledby="trocas-h">
  <div class="in dois">
    <div>
      <h2 id="trocas-h">Trocas de turno que respeitam a lei</h2>
      <p class="sec__lead">Quem quer trocar pede no telemóvel. O colega aceita, e o Turno confirma as regras antes de o pedido chegar a si para aprovar.</p>
      <ul class="regras">
        <li><b>11 horas de descanso</b><span>Entre o fim de um turno e o início do seguinte.</span></li>
        <li><b>12 horas por turno</b><span>Nenhum turno passa disso, nem depois de uma troca.</span></li>
        <li><b>Seis dias seguidos</b><span>Ao sétimo dia de trabalho, a troca não passa.</span></li>
        <li><b>Quem está habilitado</b><span>O bar só troca com quem já trabalha no bar.</span></li>
        <li><b>Horas do contrato</b><span>Quem passa das horas do contrato fica assinalado.</span></li>
      </ul>
    </div>
    <div class="fones" aria-hidden="true">
      <div class="fone"><div class="fone__ecra">
        <p class="fone__t">Pedir troca</p>
        <div class="fone__turno"><span>Sexta, 18 dez</span><b>18:00 – 24:00</b><small>Sala</small></div>
        <p class="fone__l">Com quem?</p>
        <div class="pessoa pessoa--on"><i>TL</i><span>Tiago<small>Cumpre o descanso e as horas</small></span><em>✓</em></div>
        <div class="pessoa"><i>IN</i><span>Inês<small>Só 2 h de descanso depois das 11–16</small></span><em class="nao">!</em></div>
        <div class="pessoa"><i>RS</i><span>Rui<small>Não trabalha na sala</small></span><em class="nao">!</em></div>
        <span class="fone__bt">Enviar pedido ao Tiago</span>
      </div></div>
      <div class="fone fone--baixo"><div class="fone__ecra">
        <p class="fone__t">Trocas</p>
        <div class="aviso"><b>A Marta quer trocar consigo</b>Sexta, 18:00 – 24:00, sala. Fica com 18 h de descanso.</div>
        <div class="duo"><span class="mini mini--on">Aceitar</span><span class="mini">Recusar</span></div>
        <div class="aviso aviso--ok"><b>Troca aprovada pela gerência</b>Quinta, 17:00 – 01:00 passa para si.</div>
        <div class="aviso"><b>Escala publicada</b>Semana de 21: 4 turnos, 24 horas.</div>
      </div></div>
    </div>
  </div>
</section>

<section class="sec" id="horas" aria-labelledby="horas-h">
  <div class="in dois dois--inv">
    <div class="folha" aria-hidden="true">
      <div class="folha__topo"><b>Horas de novembro</b><span class="mini">Descarregar CSV</span></div>
      <table>
        <thead><tr><th>Pessoa</th><th>Na escala</th><th>Feitas</th><th>Noturnas</th><th>Diferença</th></tr></thead>
        <tbody>
          <tr><td>Marta Reis</td><td>151</td><td>155,5</td><td>48</td><td class="extra">+4,5</td></tr>
          <tr><td>João Pires</td><td>160</td><td>160</td><td>14</td><td>0</td></tr>
          <tr><td>Rui Santos</td><td>120</td><td>126</td><td>71</td><td class="extra">+6</td></tr>
          <tr><td>Inês Nunes</td><td>96</td><td>94</td><td>22</td><td>−2</td></tr>
          <tr><td>Carla Dias</td><td>130</td><td>128,5</td><td>0</td><td>−1,5</td></tr>
          <tr><td>Tiago Lopes</td><td>72</td><td>75</td><td>26</td><td class="extra">+3</td></tr>
        </tbody>
        <tfoot><tr><td>Total</td><td>729</td><td>739</td><td>181</td><td>+10</td></tr></tfoot>
      </table>
    </div>
    <div>
      <h2 id="horas-h">As horas chegam certas ao salário</h2>
      <p class="sec__lead">Cada pessoa marca a entrada e a saída no telemóvel. No fim do mês, o Turno compara o que foi feito com a escala que publicou.</p>
      <ul class="regras regras--claras">
        <li><b>Horas noturnas à parte</b><span>Das 22h às 7h, contadas minuto a minuto.</span></li>
        <li><b>Diferença à vista</b><span>Mais ou menos horas do que a escala, pessoa a pessoa.</span></li>
        <li><b>Ficheiro para o gabinete</b><span>CSV que o Excel abre direto, pronto a enviar.</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="sec sec--cinza" id="para" aria-labelledby="para-h">
  <div class="in">
    <div class="sec__cab"><h2 id="para-h">Feito para a forma como cada casa trabalha</h2><p>Do balcão com cinco pessoas ao restaurante com três equipas.</p></div>
    <div class="tres">
      <article class="casa"><h3>Tasca ou café</h3><p>Até dez pessoas, uma escala, folgas rotativas e o dono a aprovar as trocas no telemóvel.</p><ul><li>Copiar a semana anterior</li><li>Trocas aprovadas num toque</li><li>Uma conta para cada pessoa</li></ul></article>
      <article class="casa"><h3>Restaurante com sala, cozinha e bar</h3><p>Cada pessoa habilitada nas equipas onde pode trabalhar, e o custo de cada equipa à vista.</p><ul><li>Turnos por equipa, com cores</li><li>Custo por equipa antes de publicar</li><li>Horas noturnas contadas à parte</li></ul></article>
      <article class="casa"><h3>Grupo com várias casas</h3><p>Para quem gere mais de um restaurante e quer as contas de cada um separadas.</p><ul><li>Uma escala por restaurante</li><li>Horas exportadas por casa</li><li>Plano Grupo, a combinar connosco</li></ul></article>
    </div>
  </div>
</section>

<section class="sec" id="precos" aria-labelledby="precos-h">
  <div class="in">
    <div class="sec__cab"><h2 id="precos-h">Preços por pessoa da equipa</h2><p>${TESTE_DIAS} dias grátis em qualquer plano. Sem fidelização e sem cartão.</p></div>
    <div class="tres planos">
      ${Object.entries(PLANOS)
        .map(
          ([id, p]) => `<article class="plano${id === 'horas' ? ' plano--destaque' : ''}"><h3>${p.nome}</h3><p class="plano__preco"><b>${p.preco} €</b> por pessoa, por mês</p><p>${p.texto}</p><ul>${p.itens.map((i) => `<li>${i}</li>`).join('')}</ul><a class="bt ${id === 'horas' ? 'bt--latao' : 'bt--fio'}" href="${id === 'grupo' ? `mailto:${SITE.email}?subject=Plano%20Grupo` : '/experimentar'}">${id === 'grupo' ? 'Falar connosco' : `Experimentar ${p.nome.toLowerCase()}`}</a></article>`,
        )
        .join('')}
    </div>
  </div>
</section>

<section class="sec" id="perguntas" aria-labelledby="perguntas-h">
  <div class="in dois dois--topo">
    <h2 id="perguntas-h">Perguntas frequentes</h2>
    <div class="faq">${PERGUNTAS.map(([q, a], i) => `<details${i < 2 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
  </div>
</section>

<section class="fecho" aria-labelledby="fecho-h">
  <div class="in">
    <h2 id="fecho-h">Experimente o Turno durante ${TESTE_DIAS} dias</h2>
    <p>Sem cartão. A primeira escala fica pronta no mesmo dia.</p>
    <a class="bt bt--escuro bt--enorme" href="/experimentar">Criar conta do restaurante${SETA}</a>
  </div>
</section>`;
}

const campo = (nome, label, { type = 'text', auto = '', extra = '', ajuda = '' } = {}) => `<div class="campo">
  <label for="f-${nome}">${label}</label>
  <input id="f-${nome}" name="${nome}" type="${type}"${auto ? ` autocomplete="${auto}"` : ''} required${extra}${ajuda ? ` aria-describedby="a-${nome}"` : ''}>
  ${ajuda ? `<p class="campo__ajuda" id="a-${nome}">${ajuda}</p>` : ''}
  <p class="campo__erro" data-error="${nome}"></p>
</div>`;

export function entrar() {
  return `<section class="porta" aria-labelledby="porta-h">
  <div class="porta__caixa">
    <h1 id="porta-h">Entrar no Turno</h1>
    <p class="porta__lead">Gerência e equipa entram aqui com o email da conta.</p>
    <form class="form" id="form-entrar" novalidate>
      <div class="form__erro" role="alert" hidden></div>
      ${campo('email', 'Email', { type: 'email', auto: 'username', extra: ' maxlength="120"' })}
      ${campo('password', 'Palavra-passe', { type: 'password', auto: 'current-password', extra: ' maxlength="128"' })}
      <button class="bt bt--escuro bt--largo" type="submit">Entrar</button>
    </form>
    <p class="porta__nota">Ainda não tem conta? <a href="/experimentar">Crie a do seu restaurante</a>.</p>
  </div>
  <aside class="porta__demo" aria-labelledby="demo-h">
    <h2 id="demo-h">Experimente com a Tasca do Largo</h2>
    <p>Um restaurante inventado, com nove pessoas e sete semanas de turnos. Palavra-passe de todas as contas: <code>turno-demo-2026</code></p>
    <div class="demo">
      <button class="demo__bt" type="button" data-demo="gerente@turno.exemplo"><b>Sofia, gerente</b><span>Faz a escala, aprova trocas e vê as horas</span></button>
      <button class="demo__bt" type="button" data-demo="marta@turno.exemplo"><b>Marta, sala</b><span>Tem um pedido de troca da Inês por responder</span></button>
      <button class="demo__bt" type="button" data-demo="tiago@turno.exemplo"><b>Tiago, sala e bar</b><span>Aceitou ficar com a sexta da Marta</span></button>
    </div>
  </aside>
</section>`;
}

export function experimentar() {
  return `<section class="porta" aria-labelledby="porta-h">
  <div class="porta__caixa">
    <h1 id="porta-h">Criar a conta do restaurante</h1>
    <p class="porta__lead">${TESTE_DIAS} dias para experimentar, sem cartão. Depois junta a equipa no separador Equipa.</p>
    <form class="form" id="form-registar" novalidate>
      <div class="form__erro" role="alert" hidden></div>
      ${campo('restaurante', 'Nome do restaurante', { auto: 'organization', extra: ' minlength="2" maxlength="80"' })}
      ${campo('name', 'O seu nome', { auto: 'name', extra: ' minlength="2" maxlength="80"' })}
      ${campo('email', 'Email', { type: 'email', auto: 'email', extra: ' maxlength="120"' })}
      ${campo('password', 'Palavra-passe', { type: 'password', auto: 'new-password', extra: ' minlength="10" maxlength="128"', ajuda: 'Pelo menos 10 caracteres.' })}
      <div class="mel" aria-hidden="true"><label for="f-website">Website</label><input id="f-website" name="website" type="text" tabindex="-1" autocomplete="off"></div>
      <button class="bt bt--escuro bt--largo" type="submit">Criar conta e começar</button>
    </form>
    <p class="porta__nota">Já tem conta? <a href="/entrar">Entre aqui</a>.</p>
  </div>
  <aside class="porta__demo" aria-labelledby="inclui-h">
    <h2 id="inclui-h">O que fica pronto hoje</h2>
    <ul class="lista-ok">
      <li>A equipa, com as equipas e as horas de contrato de cada pessoa</li>
      <li>A primeira semana, com as regras de descanso confirmadas em cada turno</li>
      <li>Acesso da equipa no telemóvel, com palavra-passe provisória</li>
      <li>Trocas e marcação de entrada e saída a funcionar no mesmo dia</li>
    </ul>
  </aside>
</section>`;
}

export function privacidade() {
  return `<section class="texto" aria-labelledby="priv-h">
  <h1 id="priv-h">Privacidade</h1>
  <p>O Turno é um projeto fictício de demonstração. Os dados que escrever aqui ficam só na memória do servidor e apagam-se quando ele reinicia.</p>
  <h2>O que guardamos</h2>
  <p>O nome e o email de cada conta, o nome do restaurante, os turnos, as trocas e as marcações de entrada e saída. A palavra-passe é guardada cifrada com bcrypt.</p>
  <h2>Cookies</h2>
  <p>Usamos um único cookie, necessário para manter a sessão iniciada. Não há cookies de publicidade nem de estatísticas.</p>
  <h2>Quem vê o quê</h2>
  <p>Cada pessoa da equipa vê os seus turnos, quem está de serviço no mesmo dia e os seus pedidos de troca. A gerência vê a escala completa, as horas e o custo.</p>
</section>`;
}

export const naoEncontrada = () => `<section class="texto texto--centro" aria-labelledby="nf-h">
  <h1 id="nf-h">Esta página não existe</h1>
  <p>O endereço pode ter mudado. Volte à página inicial ou entre na sua conta.</p>
  <p class="texto__bts"><a class="bt bt--escuro" href="/">Página inicial</a> <a class="bt bt--fio" href="/entrar">Entrar</a></p>
</section>`;
