import { api } from '../api.js';
import { clearErrors, showErrors } from '../forms.js';
import { logout, requireRole } from '../session.js';
import { announce, badge, day, esc, euros, toast, todayIso, ticketText } from '../utils.js';

const next = document.querySelector('[data-proximos]');
const old = document.querySelector('[data-anteriores]');

function card(r) {
  const s = r.session;
  const seats = r.seats.length ? r.seats.join(', ') : 'Sem lugar marcado';
  const reason = r.status === 'cancelada' && r.cancelledBy === 'equipa' ? `<p class="bilhete__m">Cancelada pelo planetário${r.reason ? `: ${esc(r.reason)}` : ''}. O valor é devolvido.</p>` : '';
  return `<li class="bil${r.status !== 'confirmada' ? ' bil--off' : ''}">
    <div class="bil__d"><span class="num">${esc(day(s.date))}</span><b>${esc(s.time)}</b></div>
    <div class="bil__c">
      <h3><a href="/sessoes/${esc(s.show)}">${esc(s.title)}</a></h3>
      <p>${esc(ticketText(r.tickets))} · ${esc(seats)} · ${euros(r.total)}</p>
      ${reason}
    </div>
    <div class="bil__e">
      <span class="bil__cod" aria-label="Código ${esc(r.code.split('').join(' '))}">${esc(r.code)}</span>
      ${badge(r.status)}
      ${r.cancelable ? `<button class="lk" type="button" data-cancelar="${esc(r.id)}">Cancelar</button>` : ''}
    </div>
  </li>`;
}

async function load() {
  const { reservations } = await api('/reservas/minhas', { auth: true });
  const today = todayIso();
  const upcoming = reservations.filter((r) => r.status === 'confirmada' && r.session.date >= today && !r.session.past);
  const rest = reservations.filter((r) => !upcoming.includes(r)).reverse();
  next.innerHTML = upcoming.length ? upcoming.map(card).join('') : '<li class="bilhetes__vazio">Ainda não tens sessões marcadas. <a class="lk" href="/sessoes">Ver o programa</a></li>';
  old.innerHTML = rest.length ? rest.map(card).join('') : '<li class="bilhetes__vazio">Nada por aqui.</li>';
  next.removeAttribute('aria-busy');
}

const user = await requireRole('visitante');
if (user) {
  document.querySelector('[data-ola]').textContent = `Olá, ${user.name.split(' ')[0]}.`;
  await load();

  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-cancelar]');
    if (!b) return;
    if (!confirm('Cancelar esta reserva? Os lugares ficam livres para outras pessoas.')) return;
    b.disabled = true;
    try {
      await api(`/reservas/${encodeURIComponent(b.dataset.cancelar)}/cancelar`, { method: 'POST', auth: true });
      await load();
      toast('Reserva cancelada.');
      announce('Reserva cancelada.');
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
