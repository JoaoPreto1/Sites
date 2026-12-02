import { api } from '../api.js';
import { clearErrors, showErrors } from '../forms.js';
import { logout, requireRole } from '../session.js';
import { announce, day, dayLong, esc, euros, swatch, toast } from '../utils.js';

const user = await requireRole('cliente');
const ordersBox = document.querySelector('[data-encomendas]');
const apptBox = document.querySelector('[data-marcacoes]');
const form = document.querySelector('[data-medidas]');
const PAID = { nada: 'Sinal por pagar', sinal: 'Sinal pago', total: 'Pago' };

document.querySelectorAll('[data-sair]').forEach((b) => b.addEventListener('click', logout));

// Cada encomenda com o tecido e as seis fases desenhadas sobre uma fita
function orderCard(o) {
  const next = o.stage >= 1 && o.stage <= 3 ? `<a class="bt" href="/marcar?tipo=prova&amp;encomenda=${encodeURIComponent(o.id)}">Marcar prova</a>` : o.stage >= 4 ? `<a class="bt" href="/marcar?tipo=entrega&amp;encomenda=${encodeURIComponent(o.id)}">Marcar levantamento</a>` : `<a class="bt" href="/marcar?tipo=consulta&amp;encomenda=${encodeURIComponent(o.id)}">Marcar consulta</a>`;
  return `<article class="enc">
    ${swatch(o, 'enc__p')}
    <div class="enc__tx">
      <p class="mono">N.º ${o.number} · ${esc(day(o.createdAt))}</p>
      <h3>${esc(o.garmentName)} <i>em ${esc(o.fabricName.replace(/^./, (c) => c.toLowerCase()))}</i></h3>
      <p class="enc__op">${o.optionLabels.map(esc).join(' · ') || 'Sem opções'}</p>
      <ol class="fases" aria-label="Fase: ${esc(o.stageLabel)}">
        ${o.stages.map((s) => `<li class="${s.done ? 'feita' : ''}${s.current ? ' atual' : ''}"${s.current ? ' aria-current="step"' : ''}><span>${esc(s.label)}</span>${s.at ? `<small>${esc(day(s.at))}</small>` : ''}</li>`).join('')}
      </ol>
      <p class="enc__agora"><b>${esc(o.stageLabel)}.</b> ${esc(o.stages[o.stage].text)}</p>
    </div>
    <div class="enc__lado">
      <p class="enc__preco">${euros(o.price)}</p>
      <p class="selo ${o.paid === 'nada' ? 'selo--aviso' : 'selo--ok'}">${PAID[o.paid]}</p>
      <p class="nota">Sinal: ${euros(o.deposit)}</p>
      ${next}
    </div>
  </article>`;
}

async function loadOrders() {
  const { orders } = await api('/encomendas', { auth: true });
  ordersBox.innerHTML = orders.length ? orders.map(orderCard).join('') : '<p class="vazio">Ainda não tens encomendas. <a class="lk" href="/desenhar">Desenha a primeira peça</a>.</p>';
}

async function loadAppointments() {
  const { appointments } = await api('/marcacoes', { auth: true });
  const list = appointments.filter((a) => a.status === 'marcada' && !a.past);
  const old = appointments.length - list.length;
  apptBox.innerHTML = list.length
    ? `<ul class="marcs">${list.map((a) => `<li>
        <span class="marcs__d"><b>${esc(day(a.date).split(', ')[1])}</b>${esc(a.time)}</span>
        <span><b>${esc(a.typeLabel)}</b><br><span class="nota">${esc(dayLong(a.date))} · com ${esc(a.tailorName)}${a.note ? ` · ${esc(a.note)}` : ''}</span></span>
        ${a.canCancel ? `<button class="bt bt--linha" type="button" data-desmarcar="${esc(a.id)}">Desmarcar</button>` : '<span class="nota">Para desmarcar, liga-nos</span>'}
      </li>`).join('')}</ul>${old ? `<p class="nota">${old} ${old === 1 ? 'marcação antiga ou cancelada' : 'marcações antigas ou canceladas'} não aparece${old === 1 ? '' : 'm'} aqui.</p>` : ''}`
    : '<p class="vazio">Nenhuma marcação para os próximos dias. <a class="lk" href="/marcar">Marcar</a>.</p>';
}

apptBox.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-desmarcar]');
  if (!b) return;
  b.disabled = true;
  try {
    await api(`/marcacoes/${encodeURIComponent(b.dataset.desmarcar)}/desmarcar`, { method: 'POST', auth: true });
    toast('Marcação desmarcada.');
    await loadAppointments();
    apptBox.querySelector('button, a')?.focus();
  } catch (err) {
    toast(err.message, { erro: true });
    b.disabled = false;
  }
});

// Medidas: ao editar uma, a linha correspondente acende na figura
async function loadMeasures() {
  const { measures } = await api('/medidas', { auth: true });
  for (const [k, v] of Object.entries(measures ?? {})) if (form.elements[k]) form.elements[k].value = v;
}
const light = (key) => document.querySelectorAll('[data-m]').forEach((p) => p.classList.toggle('on', p.dataset.m === key));
form.addEventListener('focusin', (e) => e.target.dataset.medida && light(e.target.dataset.medida));
form.addEventListener('focusout', () => light(''));
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const box = form.querySelector('[data-form-error]');
  clearErrors(form, box);
  const body = {};
  for (const input of form.querySelectorAll('[data-medida]')) if (input.value !== '') body[input.name] = Number(input.value.replace(',', '.'));
  try {
    await api('/medidas', { method: 'PUT', auth: true, body });
    toast('Medidas guardadas.');
    announce('Medidas guardadas');
  } catch (err) {
    showErrors(form, box, err);
  }
});

if (user) {
  document.querySelector('[data-ola]').innerHTML = `Olá, <i>${esc(user.name.split(' ')[0])}.</i>`;
  Promise.all([loadOrders(), loadAppointments(), loadMeasures()]).catch((err) => toast(err.message, { erro: true }));
}
