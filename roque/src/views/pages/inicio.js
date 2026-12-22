import { diagrama } from '../../../public/js/shared/diagrama.js';
import { posicao } from '../../../public/js/shared/xadrez.js';
import { PRECO_NOITE, QUOTAS } from '../../config/site.js';
import { diaCompleto, hojeIso, somarDias } from '../../utils/tempo.js';
import { esc } from '../html.js';
import { hora, mesa, palco, pontos, sinal } from '../partes.js';

const DIA = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const POR_EXTENSO = ['zero', 'uma', 'duas', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze'];

export function quandoAbre({ dia, abre }) {
  if (dia === hojeIso()) return `Hoje a sala abre às ${hora(abre)}`;
  if (dia === somarDias(hojeIso(), 1)) return `Amanhã a sala abre às ${hora(abre)}`;
  return `A sala abre ${diaCompleto(dia)}, às ${hora(abre)}`;
}

export function inicio({ destaque, torneio, noite, aulas, partidas }) {
  const livres = noite.mesas.filter((m) => m.estado === 'livre').length;
  const procura = noite.mesas.filter((m) => m.estado === 'procura').length;
  const n = torneio.rondaAtual.length;
  const feitas = torneio.ronda - (torneio.estado === 'terminado' ? 0 : 1);
  const cartao = `<aside class="hoje"><h2>${quandoAbre(noite)}</h2><p>Traz a tua partida e revemos o lance onde a perdeste. Não é preciso ser sócio.</p><a class="bt bt--branco" href="/mesas">Guardar mesa</a></aside>`;
  return `${palco(destaque, { titulo: '<h1>Clube de xadrez em Braga</h1>', cartao })}
<section class="ronda" id="ronda">
  <header><h2 class="grande">Ronda ${torneio.ronda}, ${POR_EXTENSO[n] ?? n} mesas</h2><p>O emparelhamento sai sozinho assim que entra o último resultado da ronda anterior. Quando a sala fecha, as partidas ficam suspensas e continuam na noite seguinte. Cada mesa mostra a posição em que parou.</p><a class="bt bt--branco" href="/torneio">Ver o torneio</a></header>
  ${torneio.rondaAtual.map(mesa).join('\n  ')}
</section>
<section class="base">
  <div>
    <h2 class="medio">Classificação depois de ${POR_EXTENSO[feitas]} rondas</h2>
    <table class="tab"><thead><tr><th scope="col">Lugar</th><th scope="col">Jogador</th><th scope="col">Pontos</th><th scope="col">Elo</th><th scope="col">Variação</th></tr></thead><tbody>
    ${torneio.tabela.slice(0, 8).map((x) => `<tr><td>${x.lugar}</td><th scope="row"><a href="/jogadores/${x.id}">${esc(x.nome)}</a></th><td>${pontos(x.pontos)}</td><td>${x.elo}</td><td>${sinal(x.variacao)}</td></tr>`).join('')}
    </tbody></table>
    <a class="lk" href="/classificacao">Ver o Elo de todos os sócios</a>
  </div>
  <div class="azul">
    <h2 class="medio">Aprender no clube</h2>
    <dl class="semana">${aulas.map((a) => `<dt>${DIA[a.dia]}</dt><dd><a href="/aulas#${a.id}">${esc(a.nome)}</a><span>${esc(a.para)}, ${hora(a.hora)}</span></dd>`).join('')}</dl>
    <a class="bt bt--branco" href="/aulas">Ver as aulas</a>
  </div>
</section>
<section class="estante">
  <header><h2 class="grande">Partidas para rever</h2><p>As que ensinamos nas aulas e as que os sócios guardam. Abre uma e avança lance a lance no tabuleiro.</p></header>
  <div class="estante__g">${partidas.map(cartaoPartida).join('')}</div>
  <a class="lk" href="/partidas">Ver todas as partidas</a>
</section>
<section class="sala">
  <div class="sala__txt">
    <h2 class="medio">${livres} das ${noite.mesas.length} mesas ainda livres</h2>
    <p>${quandoAbre(noite)}. ${procura ? `Há ${procura === 1 ? 'uma mesa com alguém' : `${procura} mesas com gente`} à espera de adversário.` : 'Podes vir sem par: há sempre quem jogue.'}</p>
    <a class="bt" href="/mesas">Escolher mesa</a>
  </div>
  <a class="planta" href="/mesas" aria-label="Planta da sala: ${livres} mesas livres. Escolher mesa">${noite.mesas.map((m) => `<span class="planta__m" data-estado="${m.estado}">${m.mesa}</span>`).join('')}</a>
</section>
<section class="quotas">
  <h2 class="grande">Jogar aqui</h2>
  <div class="quotas__g">
    <article><h3>Vir uma noite</h3><p class="preco">${PRECO_NOITE} €</p><p>Mesa, relógio e café. Pagas à entrada.</p><a class="lk" href="/mesas">Guardar mesa</a></article>
    ${Object.entries(QUOTAS).map(([id, q]) => `<article><h3>${q.nome}</h3><p class="preco">${q.preco} € <small>por mês</small></p><p>${q.texto}</p><a class="lk" href="/socio?quota=${id}">Fazer-me ${id === 'jovem' ? 'sócio jovem' : 'sócio'}</a></article>`).join('')}
  </div>
</section>`;
}

export function cartaoPartida(p) {
  const ucis = p.lances.map((l) => l.uci);
  return `<a class="cartao" href="/partidas/${p.id}">${diagrama(posicao(ucis).casas, { ultimo: ucis.at(-1), titulo: `Posição final de ${esc(p.titulo)}` })}<strong>${esc(p.titulo)}</strong><span>${esc(p.brancas)} contra ${esc(p.pretas)}</span><span>${p.local}, ${p.ano}, ${Math.ceil(p.lances.length / 2)} lances</span></a>`;
}
