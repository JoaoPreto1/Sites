import { api } from '../api.js';
import { clearErrors, showErrors } from '../forms.js';
import { logout, requireRole } from '../session.js';
import { announce, badge, day, esc, euros, toast } from '../utils.js';

const PHOTO = { 'pico-acores': 'picoNuvem', 'picos-da-europa': 'picosRocha', 'gran-paradiso': 'paradisoCume', grossglockner: 'glocknerPico', 'mont-blanc': 'blancLago' };
const LISTA = [['seguro', 'Seguro de montanha'], ['atestado', 'Atestado médico'], ['material', 'Material revisto']];
const list = document.querySelector('[data-reservas]');

function card(b) {
  const d = b.departure;
  const done = LISTA.filter(([k]) => b.checklist[k]).length;
  const off = ['cancelada', 'concluida'].includes(b.status);
  const paid = b.paid === 'total' ? 'Pago' : b.paid === 'sinal' ? `Sinal pago (${euros(b.deposit)})` : `Sinal por pagar: ${euros(b.deposit)}`;
  return `<article class="res-c${off ? ' res-c--off' : ''}">
    <div class="res-c__f"><img src="/img/fotos/${PHOTO[d.slug]}-800.webp" alt="" width="1200" height="800" loading="lazy"><b>${d.summit.toLocaleString('pt-PT')} m</b></div>
    <div class="res-c__c">
      <div class="res-c__t"><div><h2><a class="lk" href="/expedicoes/${esc(d.slug)}" style="border:0">${esc(d.name)}</a></h2><p class="res-c__m"><span>${esc(day(d.start))} a ${esc(day(d.end))}</span><span>${esc(d.guide?.name ?? '')}</span></p></div><div style="text-align:right"><span class="res-c__cod">${esc(b.code)}</span><br>${badge(b.status)}</div></div>
      <p class="res-c__m"><span>${b.people.map((p) => esc(p.name)).join(', ')}</span><span>Total ${euros(b.total)}</span><span>${paid}</span></p>
      ${d.condition !== 'ok' && !off ? `<p class="aviso">${esc(d.conditionLabel)}${d.conditionNote ? `: ${esc(d.conditionNote)}` : ''}</p>` : ''}
      ${b.cancelledBy === 'equipa' ? `<p class="aviso">Saída cancelada pela Cume${b.reason ? `: ${esc(b.reason)}` : ''}. Devolvemos ${euros(b.refund ?? 0)}.</p>` : ''}
      ${!off ? `<div><p class="mono" style="margin-bottom:8px">Antes de partir · ${done} de 3</p><div class="falta"><i style="width:${(done / 3) * 100}%"></i></div></div>
      <div class="lista-c" data-lista="${esc(b.id)}">${LISTA.map(([k, l]) => `<label><input type="checkbox" name="${k}"${b.checklist[k] ? ' checked' : ''}> ${l}</label>`).join('')}</div>` : ''}
      ${b.cancelable ? `<div class="res-c__ac"><span>${esc(b.policy.rule)}</span><button class="lk" type="button" data-cancelar="${esc(b.id)}" data-refund="${b.policy.refund}">Cancelar reserva</button></div>` : ''}
    </div>
  </article>`;
}

async function load() {
  const { bookings } = await api('/reservas/minhas', { auth: true });
  const order = (b) => (['cancelada', 'concluida'].includes(b.status) ? 1 : 0);
  bookings.sort((a, b) => order(a) - order(b));
  list.innerHTML = bookings.length ? bookings.map(card).join('') : '<p class="vazio">Ainda não tens expedições. <a class="lk" href="/calendario">Ver o calendário</a></p>';
  list.removeAttribute('aria-busy');
}

const user = await requireRole('cliente');
if (user) {
  document.querySelector('[data-ola]').textContent = `Olá, ${user.name.split(' ')[0]}.`;
  await load();

  list.addEventListener('change', async (e) => {
    const wrap = e.target.closest('[data-lista]');
    if (!wrap) return;
    try {
      await api(`/reservas/${encodeURIComponent(wrap.dataset.lista)}/lista`, { method: 'PATCH', auth: true, body: { [e.target.name]: e.target.checked } });
      await load();
      announce('Lista atualizada.');
    } catch (err) {
      toast(err.message, { erro: true });
    }
  });

  list.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-cancelar]');
    if (!b) return;
    if (!confirm(`Cancelar esta reserva? Devolvemos ${euros(Number(b.dataset.refund))}.`)) return;
    b.disabled = true;
    try {
      await api(`/reservas/${encodeURIComponent(b.dataset.cancelar)}/cancelar`, { method: 'POST', auth: true });
      await load();
      toast('Reserva cancelada.');
    } catch (err) {
      toast(err.message, { erro: true });
      b.disabled = false;
    }
  });

  document.querySelector('[data-sair]').addEventListener('click', logout);
  const pass = document.querySelector('[data-pass]');
  const box = pass.querySelector('[data-form-error]');
  pass.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors(pass, box);
    try {
      const { message } = await api('/auth/me/password', { method: 'PATCH', auth: true, body: { currentPassword: pass.currentPassword.value, newPassword: pass.newPassword.value } });
      pass.reset();
      toast(message);
    } catch (err) {
      showErrors(pass, box, err);
    }
  });
}
