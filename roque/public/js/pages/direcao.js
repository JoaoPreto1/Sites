import { api } from '../api.js';
import { logout, requireRole } from '../session.js';
import { $, anunciar, dia, esc, pontos } from '../ui.js';

const app = $('[data-app]');
const caixa = $('[data-conteudo]', app);
let aviso = '';

function blocoTorneio(t) {
  if (t.estado === 'inscricoes') return `<div class="cx cx--larga"><h2 class="medio">${esc(t.nome)}</h2><p>${t.inscritos.length} inscritos: ${t.nomes.map((x) => esc(x.nome)).join(', ')}.</p><button class="bt" type="button" data-comecar="${t.id}"${t.inscritos.length < 4 ? ' disabled' : ''}>Fechar inscrições e emparelhar a ronda 1</button></div>`;
  if (t.estado === 'terminado') return `<div class="cx cx--larga"><h2 class="medio">${esc(t.nome)}</h2><p>Terminado. Ganhou ${esc(t.tabela[0].nome)}, com ${pontos(t.tabela[0].pontos)} pontos.</p></div>`;
  const linha = (j) => `<tr><td>${j.mesa}</td><td>${esc(j.brancas.nome)}</td><td>${j.pretas ? esc(j.pretas.nome) : 'folga'}</td><td>${j.resultado ? `<strong>${j.resultado}</strong>` : `<span class="res">${['1-0', '½-½', '0-1'].map((v) => `<button type="button" data-jogo="${j.id}" data-resultado="${v}"${j.proposta?.resultado === v ? ' class="prop"' : ''} aria-label="Mesa ${j.mesa}: ${v}${j.proposta?.resultado === v ? ', escrito por um jogador' : ''}">${v}</button>`).join('')}</span>`}</td></tr>`;
  const faltam = t.rondaAtual.filter((j) => !j.resultado).length;
  return `<div class="cx cx--larga"><h2 class="medio">${esc(t.nome)}, ronda ${t.ronda} de ${t.rondas}</h2><p>${faltam === 1 ? 'Falta um resultado' : `Faltam ${faltam} resultados`} para emparelhar a ronda seguinte. A azul, o que um jogador já escreveu.</p><table class="tab tab--dir"><thead><tr><th scope="col">Mesa</th><th scope="col">Brancas</th><th scope="col">Pretas</th><th scope="col">Resultado</th></tr></thead><tbody>${t.rondaAtual.map(linha).join('')}</tbody></table></div>`;
}

function pintar(d) {
  const noites = Object.entries(Object.groupBy(d.reservas, (r) => r.dia));
  caixa.innerHTML = `${aviso ? `<p class="feito" role="status">${esc(aviso)}</p>` : ''}<div class="painel">
    ${d.torneios.map(blocoTorneio).join('')}
    <div class="cx cx--larga"><h2 class="medio">Partidas por publicar</h2>${d.partidas.length ? `<ul class="lst">${d.partidas.map((p) => `<li><span><strong>${esc(p.titulo)}</strong>${esc(p.brancas)} contra ${esc(p.pretas)}, ${p.resultado}. ${esc(p.resumo)}</span><span class="botoes"><button class="bt bt--peq" type="button" data-publicar="${p.id}">Publicar<span class="sr"> ${esc(p.titulo)}</span></button><button class="bt bt--fio bt--peq" type="button" data-apagar="/partidas/${p.id}">Apagar<span class="sr"> ${esc(p.titulo)}</span></button></span></li>`).join('')}</ul>` : '<p>Está tudo publicado.</p>'}</div>
    <div class="cx cx--meia"><h2 class="medio">Mesas guardadas</h2>${noites.length ? noites.map(([k, rs]) => `<h3>${dia(k)}</h3><ul class="lst">${rs.map((r) => `<li><span><strong>Mesa ${r.mesa}</strong>${esc(r.nome)}${r.parceiro ? ', procura par' : ''}</span><button class="bt bt--fio bt--peq" type="button" data-apagar="/mesas/${r.id}">Libertar<span class="sr"> mesa ${r.mesa}</span></button></li>`).join('')}</ul>`).join('') : '<p>Ninguém reservou.</p>'}</div>
    <div class="cx cx--meia"><h2 class="medio">Aulas</h2>${d.aulas.map((a) => `<h3>${esc(a.nome)}, ${a.gente.length} de ${a.vagas}</h3><p>${a.gente.map((g) => esc(g.participante)).join(', ') || 'Ainda ninguém.'}</p>`).join('')}</div>
  </div><button class="bt bt--fio" type="button" data-sair>Sair da conta</button>`;
  app.removeAttribute('aria-busy');
}
const abrir = async () => pintar(await api('/direcao', { auth: true }));

caixa.addEventListener('click', async (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if ('sair' in b.dataset) return logout();
  b.disabled = true;
  const y = scrollY;
  try {
    if (b.dataset.resultado) {
      const r = await api(`/jogos/${b.dataset.jogo}/resultado`, { method: 'POST', body: { resultado: b.dataset.resultado }, auth: true });
      aviso = r.terminado ? 'Era o último resultado. O torneio acabou.' : r.rondaNova ? `Era o último resultado. A ronda ${r.rondaNova} já está emparelhada.` : `Resultado guardado. Faltam ${r.faltam}.`;
    } else if (b.dataset.comecar) {
      const r = await api(`/torneios/${b.dataset.comecar}/comecar`, { method: 'POST', auth: true });
      aviso = `Ronda ${r.ronda} emparelhada para ${dia(r.dia)}.`;
    } else if (b.dataset.publicar) {
      await api(`/partidas/${b.dataset.publicar}/publicar`, { method: 'POST', auth: true });
      aviso = 'Partida publicada.';
    } else if (b.dataset.apagar) {
      await api(b.dataset.apagar, { method: 'DELETE', auth: true });
      aviso = 'Feito.';
    }
  } catch (err) {
    aviso = err.message;
  }
  await abrir();
  anunciar(aviso);
  scrollTo({ top: y });
});

if (await requireRole('direcao')) await abrir();
