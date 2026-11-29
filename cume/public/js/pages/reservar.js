import { api } from '../api.js';
import { clearErrors, showErrors } from '../forms.js';
import { currentUser, loginUrl } from '../session.js';
import { announce, day, esc, euros } from '../utils.js';

const { departure, price } = JSON.parse(document.getElementById('initial-data').textContent);
const form = document.querySelector('[data-reserva]');
const box = form?.querySelector('[data-form-error]');
const people = form?.querySelector('[data-pessoas]');
const KEY = 'cume.reserva';
const RENTAL = 90;
const SINGLE = 140;
const DEPOSIT = 0.3;

const template = people?.querySelector('[data-pessoa="0"]').outerHTML;

function setCount(n) {
  const now = people.querySelectorAll('[data-pessoa]').length;
  for (let i = now; i < n; i++) people.insertAdjacentHTML('beforeend', template.replaceAll('p0-', `p${i}-`).replaceAll('[0]', `[${i}]`).replace('data-pessoa="0"', `data-pessoa="${i}"`).replace('Participante 1', `Participante ${i + 1}`).replace('autocomplete="name"', 'autocomplete="off"'));
  [...people.querySelectorAll('[data-pessoa]')].slice(n).forEach((f) => f.remove());
  // extras: de 0 até ao número de pessoas
  for (const sel of form.querySelectorAll('select[name="rental"], select[name="singleRoom"]')) {
    const keep = Math.min(Number(sel.value), n);
    sel.innerHTML = Array.from({ length: n + 1 }, (_, i) => `<option value="${i}">${i === 0 ? (sel.name === 'rental' ? 'Não preciso' : 'Não, partilho') : `${i} ${i === 1 ? 'pessoa' : 'pessoas'}`}</option>`).join('');
    sel.value = keep;
  }
  update();
}

function collect() {
  const n = people.querySelectorAll('[data-pessoa]').length;
  const list = Array.from({ length: n }, (_, i) => ({
    name: form.elements[`people[${i}].name`].value.trim(),
    birth: form.elements[`people[${i}].birth`].value,
    experience: form.elements[`people[${i}].experience`].value,
    emergency: form.elements[`people[${i}].emergency`].value.trim(),
  }));
  return { departureId: departure.id, people: list, rental: Number(form.elements.rental.value), singleRoom: Number(form.elements.singleRoom.value) };
}

function update() {
  const d = collect();
  const base = d.people.length * price;
  const extras = d.rental * RENTAL + d.singleRoom * SINGLE;
  const total = base + extras;
  form.querySelector('[data-r-base]').textContent = `${d.people.length} × ${euros(price)}`;
  form.querySelector('[data-r-extras]').textContent = euros(extras);
  form.querySelector('[data-r-total]').textContent = euros(total);
  form.querySelector('[data-r-sinal]').textContent = euros(Math.round(total * DEPOSIT));
}

function save() {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ id: departure.id, ...collect() }));
  } catch {}
}

function restore() {
  let saved = null;
  try {
    saved = JSON.parse(sessionStorage.getItem(KEY));
  } catch {}
  if (saved?.id !== departure.id) return;
  const n = Math.min(saved.people.length, form.querySelectorAll('[name="count"]').length);
  form.querySelector(`[name="count"][value="${n}"]`).checked = true;
  setCount(n);
  saved.people.slice(0, n).forEach((p, i) => {
    for (const k of ['name', 'birth', 'experience', 'emergency']) form.elements[`people[${i}].${k}`].value = p[k];
  });
  form.elements.rental.value = saved.rental;
  form.elements.singleRoom.value = saved.singleRoom;
  update();
}

function done(b) {
  form.hidden = true;
  const el = document.querySelector('[data-feito]');
  el.innerHTML = `<p class="mono">Reserva feita · falta o sinal</p><p class="feito__cod" aria-label="Código ${esc(b.code.split('').join(' '))}">${esc(b.code)}</p><h2>${esc(b.departure.name)}<br>${esc(day(b.departure.start))}</h2><p>${b.people.length} ${b.people.length === 1 ? 'pessoa' : 'pessoas'} · total ${euros(b.total)}. Para garantir o lugar, paga o sinal de <strong>${euros(b.deposit)}</strong> em 5 dias, por transferência ou MB WAY (os dados seguem por email).</p><p class="heroi__ac"><a class="bt bt--claro" href="/conta">Ver as minhas expedições</a></p>`;
  el.hidden = false;
  el.focus();
  announce(`Reserva feita. Código ${b.code}.`);
}

if (form && !form.hidden) {
  const user = currentUser();
  if (!user) form.querySelector('[data-confirmar]').textContent = 'Entrar e confirmar';
  if (user?.name) form.elements['people[0].name'].value = user.name;
  form.querySelectorAll('[name="count"]').forEach((r) => r.addEventListener('change', () => setCount(Number(r.value))));
  form.addEventListener('change', update);
  setCount(1);
  restore();

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors(form, box);
    if (!form.elements.policy.checked) {
      showErrors(form, box, { message: 'Confirma que leste a política de cancelamento', details: [{ field: 'policy', message: 'Obrigatório' }] });
      return;
    }
    if (!currentUser()) {
      save();
      window.location.href = loginUrl(location.pathname + location.search);
      return;
    }
    if (currentUser().role === 'equipa') {
      showErrors(form, box, { message: 'Estás com a conta da equipa. Para reservar, entra com uma conta de cliente.' });
      return;
    }
    const button = form.querySelector('[data-confirmar]');
    button.disabled = true;
    try {
      const { booking } = await api('/reservas', { method: 'POST', auth: true, body: collect() });
      try {
        sessionStorage.removeItem(KEY);
      } catch {}
      done(booking);
    } catch (err) {
      if (err.status === 401) {
        save();
        window.location.href = loginUrl(location.pathname + location.search);
        return;
      }
      showErrors(form, box, err);
      button.disabled = false;
    }
  });
}
