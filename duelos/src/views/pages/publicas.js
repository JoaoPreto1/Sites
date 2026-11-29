import { CATEGORIAS, REGRAS } from '../../config/site.js';
import { arena, cartao, esc, vazio } from '../html.js';

const lista = (duelos, texto) => (duelos.length ? `<ul class="cards">${duelos.map(cartao).join('')}</ul>` : vazio(texto));

const passos = () => `<section class="sec passos" aria-labelledby="t-passos">
  <h2 class="sec__t" id="t-passos">Como se ganha um duelo</h2>
  <ol class="passos__l">
    <li><b>Vote de graça</b><span>Um voto por pessoa em cada duelo. Vale ${REGRAS.pontosGratis} ponto e enche o tubo do seu lado.</span></li>
    <li><b>Dê força com super-votos</b><span>Cada super-voto custa ${REGRAS.precoSuperVoto} € e vale ${REGRAS.pontosSuperVoto} pontos. Aparece no tubo às riscas, à parte dos votos grátis.</span></li>
    <li><b>Apanhe a hora dupla</b><span>Todos os dias das ${REGRAS.horaDupla.inicio}h às ${REGRAS.horaDupla.fim}h (e em horas especiais) os super-votos valem a dobrar.</span></li>
    <li><b>O tubo mais cheio ganha</b><span>Quando o relógio chega a zero, o lado com mais pontos fica no arquivo como vencedor.</span></li>
  </ol>
  <p class="passos__calma"><span class="s18">18+</span> Os super-votos são só para maiores de 18, têm um limite por dia e não dão prémio nenhum. <a href="/como-funciona#calma">Gaste com calma</a>.</p>
</section>`;

export function homeBody({ destaque, abertos, agendados, fechados, horaDupla }) {
  return `${destaque ? arena(destaque, { eager: true, horaDupla }) : `<section class="sec">${vazio('Não há nenhum duelo aberto neste momento. O próximo está quase.')}</section>`}
<section class="sec" aria-labelledby="t-abertos">
  <h2 class="sec__t" id="t-abertos">Também a decorrer</h2>
  ${lista(abertos, 'Só o duelo da semana está aberto agora.')}
</section>
${agendados.length ? `<section class="sec" aria-labelledby="t-prox"><h2 class="sec__t" id="t-prox">Próximos duelos</h2>${lista(agendados, '')}</section>` : ''}
${passos()}
<section class="sec" aria-labelledby="t-arq">
  <div class="sec__cab"><h2 class="sec__t" id="t-arq">Duelos anteriores</h2><a class="lk" href="/arquivo">Ver o arquivo</a></div>
  ${lista(fechados.slice(0, 3), 'Ainda não fechou nenhum duelo.')}
</section>`;
}

export function dueloBody({ duelo, outros, horaDupla }) {
  return `<nav class="migalhas" aria-label="Caminho"><a href="/">Início</a><span aria-hidden="true">/</span><a href="/duelos">Duelos</a><span aria-hidden="true">/</span><span aria-current="page">${esc(duelo.a.nome)} vs ${esc(duelo.b.nome)}</span></nav>
${arena(duelo, { eager: true, horaDupla })}
<section class="sec partilhar" aria-labelledby="t-part">
  <h2 class="sec__t" id="t-part">Chame reforços</h2>
  <p>Mande o duelo a quem está do seu lado. Cada voto grátis conta.</p>
  <div class="partilhar__bts">
    <button class="bt bt--linha" type="button" data-copiar>Copiar ligação</button>
    <a class="bt bt--linha" href="https://wa.me/?text=${encodeURIComponent(`${duelo.a.nome} ou ${duelo.b.nome}? Vota em `)}" data-whatsapp rel="noopener" target="_blank">WhatsApp</a>
  </div>
</section>
<section class="sec" aria-labelledby="t-outros">
  <h2 class="sec__t" id="t-outros">Outros duelos</h2>
  ${lista(outros, 'Não há outros duelos de momento.')}
</section>`;
}

export function duelosBody({ duelos, categoria }) {
  const chip = (slug, nome) => `<a class="chip" href="/duelos${slug ? `?categoria=${slug}` : ''}"${(categoria ?? '') === slug ? ' aria-current="page"' : ''}>${nome}</a>`;
  const por = (estado) => duelos.filter((d) => d.estado === estado);
  return `<header class="topo"><p class="topo__k">Todos os duelos</p><h1 class="topo__t">Escolha o seu lado</h1><p class="topo__l">Um duelo por semana, um por dia e o arquivo de todos os que já fecharam.</p></header>
<nav class="chips" aria-label="Categorias">${chip('', 'Todas')}${CATEGORIAS.map((c) => chip(c.slug, c.nome)).join('')}</nav>
<section class="sec" aria-labelledby="t-ab"><h2 class="sec__t" id="t-ab">Abertos</h2>${lista(por('aberto'), 'Nenhum duelo aberto nesta categoria.')}</section>
<section class="sec" aria-labelledby="t-ag"><h2 class="sec__t" id="t-ag">Em breve</h2>${lista(por('agendado'), 'Nada marcado nesta categoria.')}</section>
<section class="sec" aria-labelledby="t-fe"><h2 class="sec__t" id="t-fe">Fechados</h2>${lista(por('fechado'), 'Ainda não fechou nenhum duelo nesta categoria.')}</section>`;
}

export function arquivoBody({ fechados }) {
  return `<header class="topo"><p class="topo__k">Arquivo</p><h1 class="topo__t">Quem já ganhou</h1><p class="topo__l">Os resultados ficam guardados com os votos grátis e os super-votos de cada lado.</p></header>
<section class="sec">${fechados.length ? `<ol class="arquivo">${fechados
    .map(
      (d) => `<li class="arq">
      <a href="/duelos/${d.slug}"><span class="arq__t"><small>${esc(d.categoriaNome)}</small>${esc(d.pergunta)}</span>
      <span class="arq__bar" role="img" aria-label="${esc(d.a.nome)} ${d.a.pct}%, ${esc(d.b.nome)} ${d.b.pct}%"><i class="arq__a" style="width:${d.a.pct}%">${esc(d.a.nome)} ${String(d.a.pct).replace('.', ',')}%</i><i class="arq__b">${esc(d.b.nome)} ${String(d.b.pct).replace('.', ',')}%</i></span>
      <span class="arq__v">${d.vencedor === 'empate' ? 'Empate' : `Venceu ${esc(d[d.vencedor].nome)}`}</span></a>
    </li>`,
    )
    .join('')}</ol>` : vazio('Ainda não fechou nenhum duelo.')}</section>`;
}

export const FAQ = [
  ['Votar custa dinheiro?', `Não. Cada pessoa tem um voto grátis em cada duelo, sem precisar de conta. Os super-votos são opcionais.`],
  ['Quanto vale um super-voto?', `Custa ${REGRAS.precoSuperVoto} € e vale ${REGRAS.pontosSuperVoto} pontos, ou seja, o mesmo que ${REGRAS.pontosSuperVoto} votos grátis. Na hora dupla vale ${REGRAS.pontosSuperVoto * REGRAS.multiplicadorHoraDupla} pontos.`],
  ['O que é a hora dupla?', `Todos os dias das ${REGRAS.horaDupla.inicio}h às ${REGRAS.horaDupla.fim}h (hora de Lisboa) os super-votos valem a dobrar. A equipa também marca horas duplas especiais, anunciadas no topo do duelo.`],
  ['Isto é uma aposta?', 'Não. Ninguém ganha dinheiro nem prémios com o resultado. O super-voto é só uma forma de apoiar o seu lado e ajudar o site a existir.'],
  ['O dinheiro vai para os jogadores ou para os restaurantes?', 'Não. O site não tem ligação às pessoas, clubes ou marcas dos duelos. O dinheiro dos super-votos é a receita do site.'],
  ['Quem pode comprar super-votos?', `Só maiores de ${REGRAS.idadeMinima} anos, com conta. A data de nascimento é pedida ao criar a conta.`],
  ['Há limite?', `Sim. Ninguém gasta mais de ${REGRAS.limiteDiarioMax} € por dia, e cada pessoa pode baixar o seu limite para ${REGRAS.limitesDiarios.slice(0, -1).join(', ')} € ou pôr a conta em pausa durante ${REGRAS.diasPausa} dias.`],
  ['Posso pedir o dinheiro de volta?', 'O super-voto entra no duelo no momento da compra, por isso, ao confirmar, aceita que o serviço é prestado logo. Se houve um erro (por exemplo, um pagamento a dobrar), escreva-nos e devolvemos.'],
];

export function comoBody() {
  return `<header class="topo"><p class="topo__k">Como funciona</p><h1 class="topo__t">Votos, super-votos e hora dupla</h1><p class="topo__l">Tudo o que precisa de saber antes de escolher um lado.</p></header>
${passos()}
<section class="sec faq" aria-labelledby="t-faq"><h2 class="sec__t" id="t-faq">Perguntas frequentes</h2>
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

const legal = (k, t, corpo) => `<header class="topo"><p class="topo__k">${k}</p><h1 class="topo__t">${t}</h1></header><section class="sec texto">${corpo}<p class="nota">Texto de exemplo para a demonstração. Antes de lançar o site a sério, deve ser revisto por um jurista.</p></section>`;

export const termosBody = () =>
  legal(
    'Termos',
    'Termos de utilização',
    `<h2>O serviço</h2><p>O Duelos organiza votações de opinião entre dois lados. O resultado não tem valor oficial nem dá prémios.</p>
<h2>Votos grátis</h2><p>Cada pessoa pode dar um voto grátis em cada duelo aberto. Votos feitos de forma automática ou com várias identidades podem ser anulados.</p>
<h2>Super-votos</h2><p>O super-voto é um serviço digital: custa ${REGRAS.precoSuperVoto} € e soma ${REGRAS.pontosSuperVoto} pontos ao lado escolhido (${REGRAS.pontosSuperVoto * REGRAS.multiplicadorHoraDupla} na hora dupla). É prestado no momento da compra; ao confirmar, aceita que fica sem o direito de desistência de 14 dias, que só existe antes de o serviço ser prestado. Cada compra tem fatura.</p>
<h2>Idade e limites</h2><p>Só maiores de ${REGRAS.idadeMinima} anos podem criar conta e comprar super-votos. Há um limite de ${REGRAS.limiteDiarioMax} € por dia e por pessoa.</p>
<h2>Pessoas e marcas</h2><p>Os duelos podem falar de pessoas públicas, clubes, pratos ou marcas. O Duelos não tem ligação a nenhum deles e eles não recebem dinheiro dos super-votos.</p>
<h2>Conduta</h2><p>Podemos encerrar contas que tentem enganar a contagem.</p>`,
  );

export const privacidadeBody = () =>
  legal(
    'Privacidade',
    'Política de privacidade',
    `<h2>O que guardamos</h2><ul><li><b>Sem conta:</b> um código anónimo numa cookie, para o voto grátis contar uma vez.</li><li><b>Com conta:</b> nome, email, data de nascimento (para confirmar a idade), o histórico de super-votos e o limite diário escolhido.</li><li><b>Pagamentos:</b> o número de telefone do MB WAY só é usado para o pedido de pagamento.</li></ul>
<h2>Para quê</h2><p>Para contar os votos, confirmar a idade, emitir faturas e cumprir os limites de gasto.</p>
<h2>Quanto tempo</h2><p>As faturas ficam o tempo que a lei obriga. O resto apaga-se quando pedir para fechar a conta.</p>
<h2>Os seus direitos</h2><p>Pode pedir para ver, corrigir ou apagar os seus dados, escrevendo para o email do rodapé. Pode também queixar-se à CNPD.</p>`,
  );

export const cookiesBody = () =>
  legal(
    'Cookies',
    'Cookies',
    `<p>Usamos apenas cookies necessárias ao funcionamento. Por isso não pedimos consentimento, só avisamos.</p>
<table class="tab"><thead><tr><th scope="col">Nome</th><th scope="col">Para quê</th><th scope="col">Duração</th></tr></thead><tbody>
<tr><td><code>duelos_votante</code></td><td>Código anónimo para cada pessoa votar de graça só uma vez em cada duelo</td><td>1 ano</td></tr>
<tr><td><code>duelos_refresh</code></td><td>Manter a sessão de quem entrou na conta (só é enviada para o endereço da sessão)</td><td>7 dias</td></tr>
</tbody></table>
<p>O browser também guarda, no próprio aparelho, se já fechou o aviso de cookies e a sessão aberta. Não há publicidade, estatísticas de terceiros nem botões de redes sociais que sigam o que faz.</p>`,
  );
