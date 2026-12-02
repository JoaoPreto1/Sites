import { api } from '../api.js';
import { clearErrors, showErrors } from '../forms.js';
import { currentUser, loginUrl } from '../session.js';
import { announce, dayLong, esc, initialData } from '../utils.js';

const { types = {}, tailors = [] } = initialData();
const form = document.querySelector('[data-marcar]');
const box = form?.querySelector('[data-form-error]');
const hoursBox = document.querySelector('[data-horas]');
const ordersBox = document.querySelector('[data-encomendas]');
const done = document.querySelector('[data-feito]');
const params = new URLSearchParams(location.search);
const user = currentUser();
let slots = [];

const val = (name) => form.querySelector(`[name="${name}"]:checked`)?.value ?? '';
const tailorName = (id) => tailors.find((t) => t.id === id)?.name ?? 'Quem estiver livre';

// A etiqueta do lado esquerdo vai-se preenchendo
function summary() {
  const t = types[val('type')];
  document.querySelector('[data-r-tipo]').textContent = t?.label ?? '';
  document.querySelector('[data-r-min]').textContent = t ? `${t.minutes} minutos` : '';
  document.querySelector('[data-r-dia]').textContent = val('date') ? dayLong(val('date')) : 'Por escolher';
  document.querySelector('[data-r-hora]').textContent = val('time') || '—';
  document.querySelector('[data-r-alf]').textContent = tailorName(val('tailorId'));
  const q = new URLSearchParams();
  for (const [k, n] of [['tipo', 'type'], ['dia', 'date'], ['hora', 'time'], ['alfaiate', 'tailorId']]) if (val(n)) q.set(k, val(n));
  const order = form.querySelector('[name=orderId]')?.value || params.get('encomenda');
  if (order) q.set('encomenda', order);
  history.replaceState(null, '', `/marcar?${q}`);
}

// Só deixa escolher alfaiates livres à hora escolhida
function syncTailors() {
  const slot = slots.find((s) => s.time === val('time'));
  form.querySelectorAll('[name=tailorId]').forEach((input) => {
    if (!input.value) return;
    input.disabled = Boolean(slot) && !slot.tailors.includes(input.value);
    if (input.disabled && input.checked) form.querySelector('[name=tailorId][value=""]').checked = true;
  });
}

async function loadHours(keep) {
  const date = val('date');
  if (!date) return;
  hoursBox.innerHTML = '<p class="nota">A ver as horas livres…</p>';
  try {
    ({ slots } = await api(`/horas?data=${date}&tipo=${val('type')}`));
  } catch {
    slots = [];
  }
  hoursBox.innerHTML = slots.length
    ? `<div class="horas__g" role="radiogroup" aria-label="Hora">${slots.map((s) => `<label class="hora"><input type="radio" name="time" value="${s.time}"${s.time === keep ? ' checked' : ''}><span>${s.time}</span></label>`).join('')}</div>`
    : '<p class="nota">Este dia já está cheio. Experimenta outro.</p>';
  announce(slots.length ? `${slots.length} horas livres a ${dayLong(date)}` : 'Sem horas livres neste dia');
  syncTailors();
  summary();
}

async function loadOrders() {
  const needs = ['prova', 'entrega'].includes(val('type'));
  document.querySelector('[data-passo-enc]').hidden = !needs && !params.get('encomenda');
  if (!user) {
    const link = ordersBox.querySelector('[data-entrar]');
    if (link) link.href = loginUrl(location.pathname + location.search);
    return;
  }
  if (ordersBox.dataset.loaded) return;
  try {
    const { orders } = await api('/encomendas', { auth: true });
    ordersBox.dataset.loaded = '1';
    const chosen = params.get('encomenda');
    ordersBox.innerHTML = orders.length
      ? `<div class="campo"><label for="orderId">Encomenda</label><select id="orderId" name="orderId"><option value="">Escolhe a encomenda</option>${orders.map((o) => `<option value="${esc(o.id)}"${o.id === chosen ? ' selected' : ''}>N.º ${o.number} · ${esc(o.garmentName)} em ${esc(o.fabricName.replace(/^./, (c) => c.toLowerCase()))} · ${esc(o.stageLabel)}</option>`).join('')}</select></div>`
      : '<p class="nota">Ainda não tens encomendas. Para uma primeira consulta não precisas.</p>';
  } catch {
    /* sem sessão válida: fica o convite para entrar */
  }
}

if (form) {
  // Repõe a escolha que vem no endereço (por exemplo, depois de entrar na conta)
  const set = (name, v) => {
    const input = v && form.querySelector(`[name="${name}"][value="${CSS.escape(v)}"]`);
    if (input) input.checked = true;
  };
  set('type', params.get('tipo'));
  set('date', params.get('dia'));
  set('tailorId', params.get('alfaiate'));
  loadOrders();
  if (val('date')) loadHours(params.get('hora'));
  summary();

  form.addEventListener('change', (e) => {
    if (e.target.name === 'date' || e.target.name === 'type') loadHours(val('time'));
    if (e.target.name === 'type') loadOrders();
    if (e.target.name === 'time') syncTailors();
    summary();
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors(form, box);
    if (!user) {
      location.href = loginUrl(location.pathname + location.search);
      return;
    }
    const button = form.querySelector('[type=submit]');
    button.disabled = true;
    try {
      const body = { type: val('type'), date: val('date'), time: val('time'), tailorId: val('tailorId'), orderId: form.querySelector('[name=orderId]')?.value || params.get('encomenda') || '', note: form.note.value };
      const { appointment: a } = await api('/marcacoes', { method: 'POST', auth: true, body });
      form.hidden = true;
      done.hidden = false;
      done.innerHTML = `<p class="mono ouro">Marcado</p><h2>Até ${esc(dayLong(a.date).split(',')[0])}, <br><i>às ${esc(a.time)}.</i></h2><p>${esc(a.typeLabel)} com ${esc(a.tailorName)}, ${esc(dayLong(a.date))}. Fica guardado na tua conta, onde também a podes desmarcar.</p><p class="heroi__ac"><a class="bt" href="/conta">Ver na minha conta</a><a class="lk" href="/tecidos">Ver os tecidos até lá</a></p>`;
      done.focus();
    } catch (err) {
      if (err.status === 401) {
        location.href = loginUrl(location.pathname + location.search);
        return;
      }
      showErrors(form, box, err);
      button.disabled = false;
      if (err.status === 409) loadHours('');
    }
  });
}
