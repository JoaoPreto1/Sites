// Torneio, classificação, jogador, partidas, aulas e mesas
import { PRECO_NOITE } from '../../config/site.js';
import { diaMes, diaNome } from '../../utils/tempo.js';
import { esc, initialData } from '../html.js';
import { hora, linhaElo, mesa, palco, pontos, sinal } from '../partes.js';
import { cartaoPartida } from './inicio.js';

const VALOR = { '1-0': ['1', '0'], '0-1': ['0', '1'], '½-½': ['½', '½'], folga: ['1', ''] };

export function torneio(t, outros) {
  const rondas = Array.from({ length: t.rondas }, (_, i) => i + 1);
  const lugar = new Map(t.tabela.map((x) => [x.id, x.lugar]));
  const celula = (x, r) => {
    const j = x.jogos.find((y) => y.ronda === r);
    if (!j) return '<td><span class="cz cz--vazia" aria-hidden="true"></span></td>';
    if (!j.contra) return '<td><span class="cz cz--folga" title="Folga">1</span></td>';
    const v = j.resultado ? VALOR[j.resultado][j.cor === 'b' ? 0 : 1] : '';
    const cor = j.cor === 'b' ? 'brancas' : 'pretas';
    return `<td><span class="cz cz--${j.cor}"><span aria-hidden="true">${v || '·'}</span><span class="sr">${v || 'por acabar'} de ${cor} contra o ${lugar.get(j.contra)}.º</span></span><small aria-hidden="true">${lugar.get(j.contra)}</small></td>`;
  };
  const passadas = rondas.filter((r) => r < t.ronda || t.estado === 'terminado').reverse();
  return `<section class="preto pag">
  <h1 class="titulo">${esc(t.nome)}</h1>
  <p class="intro">${t.estado === 'inscricoes' ? `As inscrições estão abertas. Já há ${t.inscritos.length} pessoas.` : `Sistema suíço em ${t.rondas} rondas, ${t.ritmo} para cada lado. Joga-se às sextas.`}</p>
  <ol class="calendario">${rondas.map((r) => `<li data-estado="${r < t.ronda || t.estado === 'terminado' ? 'feita' : r === t.ronda ? 'agora' : 'depois'}"><strong>${r}</strong><span>${t.datas[r - 1] ? diaMes(t.datas[r - 1]) : 'Por marcar'}</span></li>`).join('')}</ol>
</section>
${t.rondaAtual.length ? `<section class="ronda ronda--so"><header><h2 class="grande">Ronda ${t.ronda}</h2><p>${t.estado === 'terminado' ? 'A última ronda do torneio.' : 'As partidas por acabar mostram a posição em que ficaram suspensas. A negrito, quem tem de jogar.'}</p></header>${t.rondaAtual.map(mesa).join('')}</section>` : ''}
<section class="pag">
  <h2 class="grande">${t.ronda ? 'Quadro do torneio' : 'Inscritos'}</h2>
  ${t.ronda ? `<p class="intro">Quadrado branco: jogou de brancas. Quadrado preto: jogou de pretas. O número pequeno é o lugar do adversário.</p>
  <div class="rolar" tabindex="0" role="region" aria-label="Quadro do torneio"><table class="quadro"><thead><tr><th scope="col">Lugar</th><th scope="col">Jogador</th>${rondas.map((r) => `<th scope="col"><abbr title="Ronda ${r}">R${r}</abbr></th>`).join('')}<th scope="col">Pontos</th><th scope="col">Buchholz</th><th scope="col">Elo</th><th scope="col">Variação</th></tr></thead><tbody>
  ${t.tabela.map((x) => `<tr><td>${x.lugar}</td><th scope="row"><a href="/jogadores/${x.id}">${esc(x.nome)}</a></th>${rondas.map((r) => celula(x, r)).join('')}<td><strong>${pontos(x.pontos)}</strong></td><td>${pontos(x.buchholz)}</td><td>${x.elo}</td><td>${sinal(x.variacao)}</td></tr>`).join('\n  ')}
  </tbody></table></div>` : `<ul class="nomes">${t.nomes.map((x) => `<li><a href="/jogadores/${x.id}">${esc(x.nome)}</a></li>`).join('')}</ul><p><a class="bt" href="/conta">Inscrever-me</a></p>`}
  ${passadas.length ? `<div class="passadas">${passadas.map((r) => `<div><h3>Ronda ${r}, ${diaMes(t.datas[r - 1])}</h3><ul>${t.jogos.filter((j) => j.ronda === r).map((j) => `<li><span>${esc(j.brancas.nome)}</span><strong>${j.resultado === 'folga' ? 'folga' : j.resultado}</strong><span>${j.pretas ? esc(j.pretas.nome) : ''}</span></li>`).join('')}</ul></div>`).join('')}</div>` : ''}
</section>
<section class="claro pag regras">
  <h2 class="grande">Como se faz o emparelhamento</h2>
  <dl>
    <div><dt>Pontos parecidos</dt><dd>Em cada ronda joga-se contra quem tem os mesmos pontos, ou quase. Ninguém é eliminado.</dd></div>
    <div><dt>Sem repetir adversário</dt><dd>Duas pessoas só se encontram uma vez em cada torneio.</dd></div>
    <div><dt>Cores equilibradas</dt><dd>As brancas e as pretas vão alternando. Ninguém joga três vezes seguidas com a mesma cor, se houver outra solução.</dd></div>
    <div><dt>Número ímpar</dt><dd>Folga quem tem menos pontos e ainda não folgou. A folga vale um ponto.</dd></div>
    <div><dt>Empates na tabela</dt><dd>Conta primeiro o Buchholz, que é a soma dos pontos dos adversários. Depois as vitórias e o Elo.</dd></div>
    <div><dt>Resultados</dt><dd>Um jogador escreve o resultado e o outro confirma. Com o último resultado, a ronda seguinte aparece.</dd></div>
  </dl>
</section>
${outros.map((o) => `<section class="azul pag seguinte"><h2 class="medio">${esc(o.nome)}</h2><p>${o.rondas} rondas, ${esc(o.ritmo)}. ${o.estado === 'inscricoes' ? `${o.inscritos.length} pessoas inscritas até agora.` : ''}</p><a class="bt bt--branco" href="/torneio/${o.id}">${o.estado === 'inscricoes' ? 'Ver e inscrever-me' : 'Ver o torneio'}</a></section>`).join('')}`;
}

export function classificacao(lista) {
  return `<section class="pag">
  <h1 class="titulo">Classificação</h1>
  <p class="intro">O Elo de todos os sócios. Sobe quando se ganha a alguém mais forte e quase não mexe quando se ganha a alguém mais fraco.</p>
  <table class="tab tab--elo"><thead><tr><th scope="col">Lugar</th><th scope="col">Jogador</th><th scope="col" class="so-pc">Último ano</th><th scope="col">Elo</th><th scope="col">Num ano</th></tr></thead><tbody>
  ${lista.map((x) => `<tr><td>${x.lugar}</td><th scope="row"><a href="/jogadores/${x.id}">${esc(x.nome)}</a></th><td class="so-pc">${linhaElo(x.historico, x.elo)}</td><td><strong>${x.elo}</strong></td><td>${x.historico.length ? sinal(x.elo - x.historico[0].elo) : 'novo'}</td></tr>`).join('\n  ')}
  </tbody></table>
</section>
<section class="azul pag conta-elo" data-calc>
  <h2 class="grande">E se eu ganhar?</h2>
  <p class="intro">Escolhe duas pessoas e vê quantos pontos de Elo estão em jogo.</p>
  <div class="conta-elo__g">
    <label>Tu<select data-a>${lista.map((x, i) => `<option value="${x.elo}"${i === 9 ? ' selected' : ''}>${esc(x.nome)}, ${x.elo}</option>`).join('')}</select></label>
    <label>Adversário<select data-b>${lista.map((x, i) => `<option value="${x.elo}"${i === 1 ? ' selected' : ''}>${esc(x.nome)}, ${x.elo}</option>`).join('')}</select></label>
  </div>
  <dl class="conta-elo__r" aria-live="polite"><div><dt>Se ganhares</dt><dd data-g></dd></div><div><dt>Se empatares</dt><dd data-e></dd></div><div><dt>Se perderes</dt><dd data-p></dd></div></dl>
</section>`;
}

export function jogador(j) {
  const cor = (g) => (g.branca ? 0 : 1);
  return `<section class="pag">
  <h1 class="titulo titulo--nome">${esc(j.nome)}</h1>
  <p class="intro">${j.quota === 'jovem' ? 'Sócio jovem' : 'No clube'} desde ${new Intl.DateTimeFormat('pt-PT', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(j.desde))}.</p>
  <div class="ficha"><p class="preco">${j.elo} <small>de Elo</small></p>${linhaElo(j.historico, j.elo, { w: 900, h: 220, classe: 'linha linha--grande' })}
  ${j.historico.length > 1 ? `<p class="ficha__d"><span>${diaMes(j.historico[0].dia)} de ${j.historico[0].dia.slice(0, 4)}: ${j.historico[0].elo}</span><span>${diaMes(j.historico.at(-1).dia)} de ${j.historico.at(-1).dia.slice(0, 4)}: ${j.historico.at(-1).elo}</span></p>` : ''}</div>
</section>
<section class="claro pag"><h2 class="medio">Partidas em torneios</h2>
  ${j.jogos.length ? `<table class="tab"><thead><tr><th scope="col">Ronda</th><th scope="col">Adversário</th><th scope="col">Cor</th><th scope="col">Resultado</th><th scope="col">Elo</th></tr></thead><tbody>${j.jogos.map((g) => `<tr><td>${g.ronda}</td><th scope="row"><a href="/jogadores/${g.adversario.id}">${esc(g.adversario.nome)}</a></th><td>${g.cor}</td><td>${g.resultado ? { 1: 'ganhou', 0: 'perdeu', '½': 'empatou' }[VALOR[g.resultado][cor(g)]] : 'por acabar'}</td><td>${g.variacao === null ? '' : sinal(g.variacao)}</td></tr>`).join('')}</tbody></table>` : '<p>Ainda não jogou nenhum torneio este ano.</p>'}
</section>`;
}

export function partidas(lista) {
  const doClube = lista.filter((p) => !p.classica);
  return `<section class="estante estante--pag">
  <header><h1 class="titulo">Partidas</h1><p class="intro">Abre uma partida e revê-a lance a lance num tabuleiro 3D. Os lances estão em notação portuguesa: R rei, D dama, T torre, B bispo, C cavalo.</p></header>
  <h2 class="medio">Da biblioteca</h2>
  <div class="estante__g">${lista.filter((p) => p.classica).map(cartaoPartida).join('')}</div>
  <h2 class="medio">Dos sócios</h2>
  <div class="estante__g">${doClube.map(cartaoPartida).join('')}<a class="cartao cartao--nova" href="/conta/partida"><strong>Guardar uma partida tua</strong><span>Joga-a no tabuleiro ou cola os lances. A direção publica-a aqui.</span></a></div>
</section>`;
}

export function partida(p, outras) {
  return `${palco(p, { comCartaz: p.classica, h1Folha: true, titulo: `<p class="palco__t">${esc(p.titulo)}</p>` })}
<section class="pag detalhe">
  <div><h2 class="medio">${esc(p.titulo)}</h2><p class="intro">${esc(p.resumo)}</p>
  <dl class="factos"><div><dt>Resultado</dt><dd>${p.resultado}</dd></div>${p.abertura ? `<div><dt>Abertura</dt><dd>${esc(p.abertura)}</dd></div>` : ''}<div><dt>Lances</dt><dd>${Math.ceil(p.lances.length / 2)}</dd></div></dl></div>
  <div><h2 class="medio">Todos os lances</h2><p class="corrido">${p.lances.map((l, i) => `${i % 2 ? '' : `<b>${i / 2 + 1}.</b> `}${esc(l.san)}`).join(' ')}</p></div>
</section>
<section class="estante claro"><header><h2 class="grande">Outras partidas</h2></header><div class="estante__g">${outras.map(cartaoPartida).join('')}</div></section>`;
}

const DIA = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];

export function aulas(lista, exercicios) {
  return `<section class="azul pag">
  <h1 class="titulo">Aulas</h1>
  <p class="intro">Quatro aulas por semana, todas com tabuleiro à frente. Estão incluídas na quota jovem. Os outros sócios pagam 2 € por aula.</p>
  <div class="aulas">${lista.map((a) => `<article id="${a.id}"><p class="aulas__d">${DIA[a.dia]}<span>${hora(a.hora)}</span></p><div><h2 class="medio">${esc(a.nome)}</h2><p><strong>${esc(a.para)}</strong>, com ${esc(a.professor)}</p><p>${esc(a.texto)}</p></div>
    <form class="aulas__f" data-aula="${a.id}" novalidate><p><strong data-livres>${a.livres === 0 ? 'Cheia' : a.livres === 1 ? 'Resta 1 lugar' : `${a.livres} lugares livres`}</strong></p><label for="p-${a.id}">Quem vem à aula</label><input id="p-${a.id}" name="participante" autocomplete="name" maxlength="80"${a.livres ? '' : ' disabled'}><p class="erro" data-error="participante"></p><p class="form__erro" hidden></p><button class="bt bt--branco" type="submit"${a.livres ? '' : ' disabled'}>Inscrever</button></form></article>`).join('')}</div>
</section>
<section class="pag exercicio" data-exercicio>
  <div class="exercicio__t"><h2 class="grande">Mate num lance</h2><p class="intro" data-pergunta>Carrega na peça e depois na casa para onde vai.</p><p class="exercicio__r" data-resposta role="status"></p><div class="botoes"><button class="bt" type="button" data-outro>Outro exercício</button><button class="bt bt--fio" type="button" data-pista>Dar uma pista</button></div></div>
  <div class="tabuleiro" data-tab></div>
  ${initialData(exercicios)}
</section>`;
}

export function mesas(noites) {
  return `<section class="pag mesas">
  <h1 class="titulo">Mesas</h1>
  <p class="intro">Há doze mesas na sala. Escolhe a noite e a mesa: ficam à tua espera durante meia hora. Quem não é sócio paga ${PRECO_NOITE} € à entrada.</p>
  <form class="mesas__g" data-reserva novalidate>
    <fieldset class="noites"><legend>Noite</legend>${noites.map((n, i) => `<label><input type="radio" name="dia" value="${n.dia}"${i ? '' : ' checked'}><span><strong>${diaNome(n.dia).replace('-feira', '')}</strong>${diaMes(n.dia)}, ${hora(n.abre)}</span></label>`).join('')}</fieldset>
    <fieldset class="escolha"><legend>Mesa</legend><div class="planta" data-planta>${noites[0].mesas.map((m) => `<label class="planta__m" data-estado="${m.estado}"><input type="radio" name="mesa" value="${m.mesa}"${m.estado === 'livre' ? '' : ' disabled'}><span>${m.mesa}</span><small>${{ livre: 'livre', ocupada: 'ocupada', procura: 'procura par' }[m.estado]}</small></label>`).join('')}</div>
      <p class="legenda">«Procura par» quer dizer que há alguém sentado à espera de adversário. Aparece e joga: não precisas de reservar.</p><p class="erro" data-error="mesa"></p></fieldset>
    <div class="dados">
      <label for="m-nome">Nome</label><input id="m-nome" name="nome" autocomplete="name" maxlength="80" required><p class="erro" data-error="nome"></p>
      <label for="m-email">Email</label><input id="m-email" name="email" type="email" autocomplete="email" maxlength="120" required><p class="erro" data-error="email"></p>
      <label class="caixa"><input type="checkbox" name="parceiro"><span>Vou sem par e aceito jogar com quem aparecer</span></label>
      <input class="sr" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
      <p class="form__erro" role="alert" hidden></p>
      <button class="bt" type="submit">Guardar mesa</button>
      <p class="feito" data-feito role="status" hidden></p>
    </div>
  </form>
  ${initialData({ noites })}
</section>
<section class="claro pag cancelar"><div><h2 class="medio">Já não podes vir?</h2><p>Cancela com o código que recebeste ao guardar a mesa.</p></div>
  <form data-cancelar novalidate><label for="c-codigo">Código</label><input id="c-codigo" name="codigo" autocomplete="off" maxlength="12"><p class="erro" data-error="codigo"></p><label for="c-email">Email</label><input id="c-email" name="email" type="email" autocomplete="email"><p class="erro" data-error="email"></p><p class="form__erro" role="alert" hidden></p><button class="bt bt--fio" type="submit">Cancelar a reserva</button><p class="feito" role="status" data-feito hidden></p></form>
</section>`;
}
