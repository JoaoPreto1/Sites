import { api } from '../api.js';
import { logout, requireRole } from '../session.js';
import { $, anunciar, dia, esc, sinal } from '../ui.js';

const app = $('[data-app]');
const caixa = $('[data-conteudo]', app);
const RESULTADOS = [['1-0', 'Ganharam as brancas'], ['½-½', 'Empate'], ['0-1', 'Ganharam as pretas']];
let user;
let aviso = new URLSearchParams(location.search).has('guardada') ? 'Partida guardada. Aparece no site quando a direção a publicar.' : '';

function jogoAtual(j) {
  if (!j) return '<div class="cx cx--larga"><h2 class="medio">Sem partida marcada</h2><p>Quando houver um torneio a decorrer contigo, a tua mesa aparece aqui.</p></div>';
  const minha = j.proposta?.por === user.id;
  const texto = !j.proposta ? 'Quando acabarem, escreve o resultado. O adversário confirma na conta dele.' : minha ? `Escreveste ${j.proposta.resultado}. Falta ${esc(j.adversario.nome)} confirmar. Se te enganaste, escolhe outro.` : `${esc(j.adversario.nome)} escreveu ${j.proposta.resultado}. Se está certo, confirma.`;
  return `<div class="cx cx--larga cx--preta"><h2 class="medio">Ronda ${j.ronda}: jogas de ${j.cor} contra ${esc(j.adversario.nome)}</h2><p>${texto}</p>
    <div class="botoes">${RESULTADOS.map(([v, t]) => `<button class="bt ${j.proposta && !minha && j.proposta.resultado === v ? 'bt--azul' : 'bt--branco'}" type="button" data-resultado="${v}" data-jogo="${j.id}">${j.proposta && !minha && j.proposta.resultado === v ? `Confirmar ${v}` : t}</button>`).join('')}</div></div>`;
}

function pintar(d) {
  const { perfil: p } = d;
  $('[data-ola]', app).textContent = p.nome.split(' ')[0];
  caixa.innerHTML = `${aviso ? `<p class="feito" role="status">${esc(aviso)}</p>` : ''}<div class="painel">
    ${jogoAtual(p.jogos.find((j) => !j.resultado))}
    <div class="cx cx--azul"><h2>O teu Elo</h2><p class="preco">${p.elo}</p><a class="lk" href="/jogadores/${p.id}">Ver a evolução</a></div>
    <div class="cx"><h2 class="medio">Mesas</h2>${d.reservas.length ? `<ul class="lst">${d.reservas.map((r) => `<li><span><strong>Mesa ${r.mesa}</strong>${dia(r.dia)}</span><button class="bt bt--fio bt--peq" type="button" data-apagar="/mesas/${r.id}" data-diz="Mesa cancelada">Cancelar<span class="sr"> mesa ${r.mesa}</span></button></li>`).join('')}</ul>` : '<p>Não tens mesas guardadas.</p>'}<a class="bt" href="/mesas">Guardar mesa</a></div>
    <div class="cx"><h2 class="medio">Aulas</h2>${d.aulas.length ? `<ul class="lst">${d.aulas.map((a) => `<li><span><strong>${esc(a.aula.nome)}</strong>${esc(a.participante)}</span><button class="bt bt--fio bt--peq" type="button" data-apagar="/inscricoes/${a.id}" data-diz="Saíste da aula">Sair<span class="sr"> de ${esc(a.aula.nome)}</span></button></li>`).join('')}</ul>` : '<p>Não estás em nenhuma aula.</p>'}<a class="bt" href="/aulas">Ver as aulas</a></div>
    <div class="cx" id="partidas"><h2 class="medio">Partidas</h2>${d.partidas.length ? `<ul class="lst">${d.partidas.map((x) => `<li><span><strong>${x.publicada ? `<a href="/partidas/${x.id}">${esc(x.titulo)}</a>` : esc(x.titulo)}</strong>${x.resultado}, ${x.publicada ? 'publicada' : 'à espera da direção'}</span><button class="bt bt--fio bt--peq" type="button" data-apagar="/partidas/${x.id}" data-diz="Partida apagada">Apagar<span class="sr"> ${esc(x.titulo)}</span></button></li>`).join('')}</ul>` : '<p>Ainda não guardaste nenhuma.</p>'}<a class="bt" href="/conta/partida">Guardar partida</a></div>
    ${d.inscricoes.map((t) => `<div class="cx cx--larga"><h2 class="medio">${esc(t.nome)}</h2><p>${t.rondas} rondas, ${esc(t.ritmo)}. ${t.total} ${t.total === 1 ? 'pessoa inscrita' : 'pessoas inscritas'}.</p><button class="bt ${t.inscrito ? 'bt--fio' : ''}" type="button" data-torneio="${t.id}">${t.inscrito ? 'Desistir da inscrição' : 'Inscrever-me'}</button></div>`).join('')}
    <div class="cx cx--larga"><h2 class="medio">Partidas de torneio</h2>${p.jogos.some((j) => j.resultado) ? `<table class="tab"><thead><tr><th scope="col">Ronda</th><th scope="col">Adversário</th><th scope="col">Cor</th><th scope="col">Resultado</th><th scope="col">Elo</th></tr></thead><tbody>${p.jogos.filter((j) => j.resultado).map((j) => `<tr><td>${j.ronda}</td><th scope="row">${esc(j.adversario.nome)}</th><td>${j.cor}</td><td>${j.resultado}</td><td>${sinal(j.variacao)}</td></tr>`).join('')}</tbody></table>` : '<p>Ainda sem resultados.</p>'}</div>
  </div><button class="bt bt--fio" type="button" data-sair>Sair da conta</button>`;
  app.removeAttribute('aria-busy');
}

async function abrir() {
  pintar(await api('/eu', { auth: true }));
}

caixa.addEventListener('click', async (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if ('sair' in b.dataset) return logout();
  b.disabled = true;
  try {
    if (b.dataset.resultado) {
      const r = await api(`/jogos/${b.dataset.jogo}/resultado`, { method: 'POST', body: { resultado: b.dataset.resultado }, auth: true });
      aviso = !r.confirmado ? 'Resultado escrito. Falta o adversário confirmar.' : r.rondaNova ? `Resultado confirmado. Era o último: a ronda ${r.rondaNova} já está emparelhada.` : `Resultado confirmado. ${r.faltam ? `Faltam ${r.faltam} para fechar a ronda.` : ''}`;
    } else if (b.dataset.torneio) {
      const r = await api(`/torneios/${b.dataset.torneio}/inscricao`, { method: 'POST', auth: true });
      aviso = r.inscrito ? 'Ficaste na lista do torneio.' : 'Saíste da lista do torneio.';
    } else if (b.dataset.apagar) {
      await api(b.dataset.apagar, { method: 'DELETE', auth: true });
      aviso = `${b.dataset.diz}.`;
    }
  } catch (err) {
    aviso = err.message;
  }
  await abrir();
  anunciar(aviso);
  scrollTo({ top: 0 });
});

user = await requireRole('socio');
if (user) await abrir();
