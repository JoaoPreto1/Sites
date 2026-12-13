import { api } from '../api.js';
import { submit } from '../forms.js';
import { requireRole } from '../session.js';
import { $, EQUIPAS, anunciar, dataCurta, diaNome, esc, hojeIso, intervalo, quandoFoi, somarDias } from '../ui.js';

const user = await requireRole('funcionario');
const form = $('[data-form-troca]');
const ESTADO = { pendente: 'À espera de resposta', aceite: 'Aceite, falta a gerência', aprovada: 'Aprovada', recusada: 'Recusada', cancelada: 'Cancelada' };
const primeiro = (n) => esc(n.split(' ')[0]);

// Os turnos publicados das próximas duas semanas
async function meusTurnos() {
  const hoje = hojeIso();
  const semanas = await Promise.all([0, 7, 14].map((n) => api(`/eu/semana?semana=${somarDias(hoje, n)}`, { auth: true })));
  return semanas.flatMap((s) => s.dias.flatMap((d) => d.turnos)).filter((t) => t.inicio > `${hoje}T` && !t.troca);
}

async function preencherTurnos() {
  const turnos = await meusTurnos();
  const pedido = new URLSearchParams(location.search).get('turno');
  form.turnoId.innerHTML = turnos.length
    ? `<option value="">Escolha um turno</option>${turnos.map((t) => `<option value="${t.id}">${diaNome(t.inicio)}, ${dataCurta(t.inicio)} · ${intervalo(t)} · ${EQUIPAS[t.equipa]}</option>`).join('')}`
    : '<option value="">Não tem turnos para trocar</option>';
  if (pedido && turnos.some((t) => t.id === pedido)) {
    form.turnoId.value = pedido;
    await candidatos();
  }
}

async function candidatos() {
  const caixa = $('[data-candidatos]');
  if (!form.turnoId.value) {
    caixa.innerHTML = '<p class="vazio">Escolha primeiro o turno.</p>';
    return;
  }
  caixa.innerHTML = '<p class="vazio">A confirmar as regras de cada colega…</p>';
  const { candidatos: lista } = await api(`/turnos/${form.turnoId.value}/candidatos`, { auth: true });
  caixa.innerHTML = lista
    .map((c) => `<label class="cand${c.pode ? '' : ' cand--nao'}"><input type="radio" name="paraId" value="${c.id}"${c.pode ? '' : ' disabled'}><span>${esc(c.name)}<small>${esc(c.motivo)}</small></span></label>`)
    .join('');
}

form.turnoId.addEventListener('change', candidatos);

form.addEventListener('submit', (e) => {
  e.preventDefault();
  submit(form, async (dados) => {
    const r = await api('/trocas', { method: 'POST', body: { turnoId: dados.turnoId, paraId: dados.paraId ?? '', nota: dados.nota }, auth: true });
    form.reset();
    await Promise.all([preencherTurnos(), lista()]);
    $('[data-candidatos]').innerHTML = '<p class="vazio">Pedido enviado. Escolha outro turno se quiser.</p>';
    anunciar('Pedido de troca enviado');
    return r;
  });
});

function cartao(x) {
  const paraMim = x.para.id === user.id;
  const quem = paraMim ? `<b>${primeiro(x.de.name)}</b> pede-lhe para ficar com o turno` : `O seu pedido para <b>${primeiro(x.para.name)}</b> ficar com o turno`;
  let bts = `<span class="etiqueta etiqueta--${x.estado}">${ESTADO[x.estado]}</span>`;
  if (paraMim && x.estado === 'pendente') bts = `<button class="bt bt--escuro bt--peq" type="button" data-responder="${x.id}" data-aceitar="true"${x.erros.length ? ' disabled' : ''}>Aceitar</button><button class="bt bt--fio bt--peq" type="button" data-responder="${x.id}" data-aceitar="false">Recusar</button>`;
  else if (!paraMim && ['pendente', 'aceite'].includes(x.estado)) bts = `<span class="etiqueta etiqueta--${x.estado}">${ESTADO[x.estado]}</span><button class="bt bt--fio bt--peq" type="button" data-cancelar="${x.id}">Cancelar</button>`;
  const regra = paraMim && x.estado === 'pendente' ? (x.erros.length ? `<p class="troca__regra troca__regra--erro">${esc(x.erros[0])}</p>` : x.avisos.length ? `<p class="troca__regra troca__regra--av">${esc(x.avisos[0])}</p>` : '<p class="troca__regra troca__regra--ok">Cumpre o seu descanso e as suas horas.</p>') : '';
  return `<article class="troca"><p class="troca__q">${quem}</p><p class="troca__t">${diaNome(x.turno.inicio)}, ${dataCurta(x.turno.inicio)} · ${intervalo(x.turno)} · ${x.turno.equipaNome} · ${quandoFoi(x.createdAt)}</p>${x.nota ? `<p class="troca__nota">«${esc(x.nota)}»</p>` : ''}${regra}<div class="troca__bts">${bts}</div></article>`;
}

async function lista() {
  const { trocas } = await api('/trocas', { auth: true });
  $('[data-trocas]').innerHTML = trocas.map(cartao).join('') || '<p class="vazio">Ainda não fez nem recebeu pedidos de troca.</p>';
}

$('[data-trocas]').addEventListener('click', async (e) => {
  const bt = e.target.closest('[data-responder], [data-cancelar]');
  if (!bt) return;
  bt.disabled = true;
  try {
    if (bt.dataset.responder) {
      const aceitar = bt.dataset.aceitar === 'true';
      await api(`/trocas/${bt.dataset.responder}/responder`, { method: 'POST', body: { aceitar }, auth: true });
      anunciar(aceitar ? 'Troca aceite. Falta a gerência aprovar.' : 'Troca recusada.');
    } else {
      await api(`/trocas/${bt.dataset.cancelar}/cancelar`, { method: 'POST', auth: true });
      anunciar('Pedido cancelado');
    }
    await Promise.all([lista(), preencherTurnos()]);
  } catch (err) {
    alert(err.message);
    await lista();
  }
});

if (user) await Promise.all([preencherTurnos(), lista()]);
