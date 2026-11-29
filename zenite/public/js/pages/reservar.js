import { api } from '../api.js';
import { clearErrors, showErrors } from '../forms.js';
import { currentUser, loginUrl } from '../session.js';
import { announce, day, esc, euros, ticketText } from '../utils.js';

const { session } = JSON.parse(document.getElementById('initial-data').textContent);
const form = document.querySelector('[data-reserva]');
const box = form?.querySelector('[data-form-error]');
const ticketBox = document.querySelector('[data-bilhete]');
const KEY = 'zenite.reserva';
const MAX = 10;

const state = { tickets: { adulto: 1, crianca: 0, senior: 0 }, seats: [] };
const count = () => Object.values(state.tickets).reduce((a, b) => a + b, 0);
const seatButtons = new Map([...document.querySelectorAll('[data-lug]')].map((b) => [b.dataset.lug, b]));
const RING_ORDER = ['C', 'D', 'B', 'E', 'A'];

// Depois de entrar na conta, a escolha feita antes volta a aparecer
try {
  const saved = JSON.parse(sessionStorage.getItem(KEY));
  if (saved?.sessionId === session.id) {
    state.tickets = saved.tickets;
    state.seats = saved.seats.filter((id) => seatButtons.get(id) && !seatButtons.get(id).disabled);
  }
} catch {}

function render() {
  for (const [key, n] of Object.entries(state.tickets)) {
    form.querySelector(`[data-qt="${key}"]`).value = n;
    form.querySelector(`[data-qt="${key}"]`).textContent = n;
    form.querySelector(`[data-menos="${key}"]`).disabled = n === 0 || (count() === 1 && n === 1);
    form.querySelector(`[data-mais="${key}"]`).disabled = count() >= Math.min(MAX, session.free);
  }
  const total = Object.entries(state.tickets).reduce((s, [k, n]) => s + n * session.prices[k], 0);
  form.querySelector('[data-res-bilhetes]').textContent = ticketText(state.tickets);
  form.querySelector('[data-res-total]').textContent = euros(total);
  if (session.seated) {
    for (const [id, b] of seatButtons) {
      const on = state.seats.includes(id);
      b.classList.toggle('lug--on', on);
      b.setAttribute('aria-pressed', String(on));
    }
    const missing = count() - state.seats.length;
    form.querySelector('[data-res-lugares]').textContent = state.seats.length ? [...state.seats].sort(bySeat).join(', ') : '—';
    form.querySelector('[data-conta]').textContent = missing > 0 ? `faltam ${missing}` : 'escolhidos';
    form.querySelector('[data-conta]').classList.toggle('ok', missing === 0);
  }
}

const bySeat = (a, b) => a[0].localeCompare(b[0]) || Number(a.slice(1)) - Number(b.slice(1));

function setTickets(key, delta) {
  const n = state.tickets[key] + delta;
  if (n < 0 || count() + delta < 1 || count() + delta > Math.min(MAX, session.free)) return;
  state.tickets[key] = n;
  while (state.seats.length > count()) state.seats.pop();
  render();
  announce(`${ticketText(state.tickets)}. Total ${form.querySelector('[data-res-total]').textContent}.`);
}

form?.addEventListener('click', (e) => {
  const less = e.target.closest('[data-menos]');
  const more = e.target.closest('[data-mais]');
  if (less) setTickets(less.dataset.menos, -1);
  if (more) setTickets(more.dataset.mais, 1);
  const seat = e.target.closest('[data-lug]');
  if (seat && !seat.disabled) {
    const id = seat.dataset.lug;
    if (state.seats.includes(id)) state.seats = state.seats.filter((s) => s !== id);
    else {
      // Já tem os lugares todos: troca o mais antigo pelo novo
      if (state.seats.length >= count()) state.seats.shift();
      state.seats.push(id);
    }
    render();
    announce(`Lugar ${id} ${state.seats.includes(id) ? 'escolhido' : 'retirado'}.`);
  }
  if (e.target.closest('[data-auto]')) autoPick();
});

// Escolhe lugares juntos, de preferência na fila C (a do meio) e longe das pontas
function autoPick() {
  const need = count();
  for (const row of RING_ORDER) {
    const ids = [...seatButtons.keys()].filter((id) => id[0] === row).sort(bySeat);
    const n = ids.length;
    const start = Math.floor(n * 0.5) - Math.floor(need / 2);
    for (let off = 0; off < n; off++) {
      for (const dir of [1, -1]) {
        const s = (start + dir * off + n) % n;
        const run = Array.from({ length: need }, (_, k) => ids[(s + k) % n]);
        if (run.every((id) => !seatButtons.get(id).disabled)) {
          state.seats = run;
          render();
          announce(`Escolhemos ${run.join(', ')}.`);
          return;
        }
      }
    }
  }
  announce('Não há lugares juntos livres. Escolha-os no mapa.');
}

function showTicket(r) {
  form.hidden = true;
  const seats = r.seats.length ? r.seats.sort(bySeat).join(', ') : 'Sem lugar marcado';
  ticketBox.innerHTML = `<div class="bilhete__c">
    <p class="num v">Reserva confirmada</p>
    <p class="bilhete__cod" aria-label="Código ${esc(r.code.split('').join(' '))}">${esc(r.code)}</p>
    <h2>${esc(r.session.title)}</h2>
    <dl class="dados"><div><dt class="num">Quando</dt><dd>${esc(day(r.session.date))}, ${esc(r.session.time)}</dd></div><div><dt class="num">Bilhetes</dt><dd>${esc(ticketText(r.tickets))}</dd></div><div><dt class="num">Lugares</dt><dd>${esc(seats)}</dd></div><div><dt class="num">Total</dt><dd>${euros(r.total)}</dd></div></dl>
    <p class="nota">Mostra este código à entrada. Também o encontras nos teus bilhetes.</p>
    <p class="heroi__ac"><a class="bt" href="/conta">Os meus bilhetes</a><a class="bt bt--linha" href="/sessoes">Ver mais sessões</a></p>
  </div>`;
  ticketBox.hidden = false;
  ticketBox.focus();
  announce(`Reserva confirmada. Código ${r.code}.`);
}

form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearErrors(form, box);
  if (session.seated && state.seats.length !== count()) {
    showErrors(form, box, { message: `Escolha ${count()} ${count() === 1 ? 'lugar' : 'lugares'} no mapa da sala (faltam ${count() - state.seats.length})` });
    return;
  }
  const user = currentUser();
  if (!user) {
    try {
      sessionStorage.setItem(KEY, JSON.stringify({ sessionId: session.id, ...state }));
    } catch {}
    window.location.href = loginUrl(`/reservar?sessao=${encodeURIComponent(session.id)}`);
    return;
  }
  if (user.role === 'equipa') {
    showErrors(form, box, { message: 'Está com a conta da equipa. Para reservar, entre com uma conta de visitante.' });
    return;
  }
  const button = form.querySelector('[data-confirmar]');
  button.disabled = true;
  try {
    const { reservation } = await api('/reservas', { method: 'POST', auth: true, body: { sessionId: session.id, seats: state.seats, tickets: state.tickets } });
    try {
      sessionStorage.removeItem(KEY);
    } catch {}
    showTicket(reservation);
  } catch (err) {
    if (err.status === 401) {
      window.location.href = loginUrl(`/reservar?sessao=${encodeURIComponent(session.id)}`);
      return;
    }
    // Alguém ficou com um dos lugares entretanto: atualiza o mapa
    if (err.status === 409 && session.seated) {
      const fresh = await api(`/sessoes/${encodeURIComponent(session.id)}`).catch(() => null);
      for (const id of fresh?.session.takenSeats ?? []) {
        const b = seatButtons.get(id);
        if (b) {
          b.disabled = true;
          b.classList.add('lug--off');
        }
      }
      state.seats = state.seats.filter((id) => !seatButtons.get(id).disabled);
      render();
    }
    showErrors(form, box, err);
    button.disabled = false;
  }
});

if (form && !form.hidden) {
  if (currentUser()?.role === 'visitante' || !currentUser()) form.querySelector('[data-confirmar]').textContent = currentUser() ? 'Confirmar reserva' : 'Entrar e confirmar';
  render();
}
