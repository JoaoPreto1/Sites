import { api } from '../api.js';
import { requireRole } from '../session.js';
import { $, anunciar, dataCurta, diaNome, esc, intervalo, quandoFoi } from '../ui.js';

const user = await requireRole('gerente');
const lista = $('[data-trocas]');

const ESTADO = { pendente: 'À espera do colega', aceite: 'Por aprovar', aprovada: 'Aprovada', recusada: 'Recusada', cancelada: 'Cancelada' };
const primeiro = (n) => esc(n.split(' ')[0]);

function cartao(x) {
  const regra = x.erros.length
    ? `<p class="troca__regra troca__regra--erro">Não cumpre: ${esc(x.erros[0])}</p>`
    : x.avisos.length
      ? `<p class="troca__regra troca__regra--av">Cumpre o descanso. Atenção: ${esc(x.avisos[0])}</p>`
      : ['pendente', 'aceite'].includes(x.estado)
        ? `<p class="troca__regra troca__regra--ok">Cumpre o descanso, os dias seguidos e as horas.</p>`
        : '';
  const bts = x.estado === 'aceite' ? `<div class="troca__bts"><button class="bt bt--escuro bt--peq" type="button" data-decidir="${x.id}" data-aprovar="true"${x.erros.length ? ' disabled' : ''}>Aprovar</button><button class="bt bt--fio bt--peq" type="button" data-decidir="${x.id}" data-aprovar="false">Recusar</button></div>` : `<div class="troca__bts"><span class="etiqueta etiqueta--${x.estado}">${ESTADO[x.estado]}</span></div>`;
  return `<article class="troca">
    <p class="troca__q"><b>${primeiro(x.de.name)}</b> passa o turno para <b>${primeiro(x.para.name)}</b></p>
    <p class="troca__t">${diaNome(x.turno.inicio)}, ${dataCurta(x.turno.inicio)} · ${intervalo(x.turno)} · ${x.turno.equipaNome} · pedido ${quandoFoi(x.createdAt)}</p>
    ${x.nota ? `<p class="troca__nota">«${esc(x.nota)}»</p>` : ''}
    ${regra}${bts}
  </article>`;
}

async function carregar() {
  const { trocas } = await api('/trocas', { auth: true });
  const porAprovar = trocas.filter((x) => x.estado === 'aceite');
  const espera = trocas.filter((x) => x.estado === 'pendente');
  const fechadas = trocas.filter((x) => !['aceite', 'pendente'].includes(x.estado)).slice(0, 8);
  lista.innerHTML = `
    <h2 class="app__h2">Por aprovar (${porAprovar.length})</h2>
    ${porAprovar.map(cartao).join('') || '<p class="vazio">Não há trocas à espera da sua decisão.</p>'}
    <h2 class="app__h2" style="margin-top:20px">À espera do colega (${espera.length})</h2>
    ${espera.map(cartao).join('') || '<p class="vazio">Nenhuma.</p>'}
    <h2 class="app__h2" style="margin-top:20px">Últimas decididas</h2>
    ${fechadas.map(cartao).join('') || '<p class="vazio">Ainda não houve trocas.</p>'}`;
}

lista.addEventListener('click', async (e) => {
  const bt = e.target.closest('[data-decidir]');
  if (!bt) return;
  const aprovar = bt.dataset.aprovar === 'true';
  bt.disabled = true;
  try {
    await api(`/trocas/${bt.dataset.decidir}/decidir`, { method: 'POST', body: { aprovar }, auth: true });
    await carregar();
    anunciar(aprovar ? 'Troca aprovada. A escala foi atualizada e as duas pessoas avisadas.' : 'Troca recusada.');
  } catch (err) {
    alert(err.message);
    await carregar();
  }
});

if (user) await carregar();
