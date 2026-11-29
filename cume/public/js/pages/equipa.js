import { api } from '../api.js';
import { clearErrors, showErrors } from '../forms.js';
import { logout, requireRole } from '../session.js';
import { addDays, badge, day, dayMonth, esc, euros, formData, toast, todayIso } from '../utils.js';

const $ = (s) => document.querySelector(s);
let selected = null;

async function loadList() {
  const { departures, pending } = await api('/equipa/resumo', { auth: true });
  $('[data-pend]').textContent = pending ? `${pending} ${pending === 1 ? 'reserva' : 'reservas'} com sinal por pagar` : '';
  const el = $('[data-saidas]');
  el.innerHTML = departures
    .map((d) => `<li><button class="eq-s" type="button" data-id="${esc(d.id)}" aria-pressed="${d.id === selected}"><span><b>${esc(dayMonth(d.start))}</b><small>${d.days} dias</small></span><span><strong>${esc(d.name)}</strong><small>${d.taken}/${d.capacity} · ${esc(d.guide?.name ?? '')}</small></span>${badge(d.status)}</button></li>`)
    .join('');
  el.removeAttribute('aria-busy');
  if (!selected && departures[0]) show(departures.find((d) => d.status !== 'passada')?.id ?? departures[0].id);
}

async function show(id) {
  selected = id;
  document.querySelectorAll('.eq-s').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === id)));
  const { departure: d, bookings } = await api(`/equipa/saidas/${encodeURIComponent(id)}`, { auth: true });
  const live = bookings.filter((b) => b.status !== 'cancelada');
  const det = $('[data-detalhe]');
  det.innerHTML = `<div><p class="mono">${esc(d.region)} · ${esc(d.guide?.name ?? '')}</p><h2 class="t">${esc(d.name)}, ${esc(day(d.start))}</h2><p class="nota">${d.taken} de ${d.capacity} lugares · ${badge(d.status)} ${d.reason ? `· ${esc(d.reason)}` : ''}</p></div>
  <table class="eq-tab"><thead><tr><th>Reserva</th><th>Participantes</th><th>Lista</th><th>Pagamento</th></tr></thead><tbody>${
    live.length
      ? live.map((b) => `<tr><td><strong>${esc(b.code)}</strong><br><span class="pp">${esc(b.owner)} · ${euros(b.total)}</span></td><td>${b.people.map((p) => `${esc(p.name)} <span class="pp">(${esc(p.experience)})</span>`).join('<br>')}</td><td class="pp">${['seguro', 'atestado', 'material'].map((k) => `${b.checklist[k] ? '✓' : '·'} ${k}`).join('<br>')}</td><td><label class="sr" for="pg-${esc(b.id)}">Pagamento de ${esc(b.code)}</label><select id="pg-${esc(b.id)}" data-pag="${esc(b.id)}">${[['nada', 'Por pagar'], ['sinal', 'Sinal'], ['total', 'Total']].map(([k, l]) => `<option value="${k}"${b.paid === k ? ' selected' : ''}>${l}</option>`).join('')}</select></td></tr>`).join('')
      : '<tr><td colspan="4" class="pp">Sem reservas.</td></tr>'
  }</tbody></table>`;
  if (d.status !== 'cancelada' && d.status !== 'passada') {
    det.append($('#t-cond').content.cloneNode(true));
    const f = det.querySelector('[data-cond]');
    f.querySelector(`[value="${d.condition}"]`).checked = true;
    f.note.value = d.conditionNote ?? '';
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fb = f.querySelector('[data-form-error]');
      clearErrors(f, fb);
      try {
        await api(`/equipa/saidas/${encodeURIComponent(id)}/condicoes`, { method: 'PUT', auth: true, body: formData(f) });
        toast('Condições publicadas.');
        loadList();
        show(id);
      } catch (err) {
        showErrors(f, fb, err);
      }
    });
    det.insertAdjacentHTML('beforeend', `<button class="bt bt--linha eq-x" type="button" data-x>Cancelar esta saída</button>`);
  }
}

const user = await requireRole('equipa');
if (user) {
  await loadList();
  $('[data-saidas]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-id]');
    if (b) show(b.dataset.id);
  });
  $('[data-detalhe]').addEventListener('change', async (e) => {
    const sel = e.target.closest('[data-pag]');
    if (!sel) return;
    try {
      await api(`/equipa/reservas/${encodeURIComponent(sel.dataset.pag)}/pagamento`, { method: 'PATCH', auth: true, body: { paid: sel.value } });
      toast('Pagamento atualizado.');
      loadList();
    } catch (err) {
      toast(err.message, { erro: true });
    }
  });
  $('[data-detalhe]').addEventListener('click', async (e) => {
    if (!e.target.closest('[data-x]')) return;
    const reason = prompt('Motivo do cancelamento (os clientes vão ver):');
    if (!reason) return;
    try {
      const { affected } = await api(`/equipa/saidas/${encodeURIComponent(selected)}/cancelar`, { method: 'POST', auth: true, body: { reason } });
      toast(`Saída cancelada. ${affected} ${affected === 1 ? 'reserva' : 'reservas'} a devolver.`);
      loadList();
      show(selected);
    } catch (err) {
      toast(err.message, { erro: true });
    }
  });
  const nova = $('[data-nova]');
  nova.start.min = addDays(todayIso(), 14);
  nova.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fb = nova.querySelector('[data-form-error]');
    clearErrors(nova, fb);
    try {
      const { departure } = await api('/equipa/saidas', { method: 'POST', auth: true, body: formData(nova) });
      toast(`Saída criada: ${departure.name}, ${day(departure.start)}.`);
      nova.reset();
      selected = departure.id;
      await loadList();
      show(departure.id);
    } catch (err) {
      showErrors(nova, fb, err);
    }
  });
  $('[data-sair]').addEventListener('click', logout);
}
