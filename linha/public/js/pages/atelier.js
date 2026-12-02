import { api } from '../api.js';
import { logout, requireRole } from '../session.js';
import { announce, day, esc, euros, swatch, toast } from '../utils.js';

const user = await requireRole('atelier');
const daysBox = document.querySelector('[data-dias]');
const agendaBox = document.querySelector('[data-agenda]');
const board = document.querySelector('[data-quadro]');
const stockBox = document.querySelector('[data-stock]');
const lowBox = document.querySelector('[data-falta]');
const PAID = { nada: 'Sinal por pagar', sinal: 'Sinal pago', total: 'Pago' };
let current = null;

document.querySelectorAll('[data-sair]').forEach((b) => b.addEventListener('click', logout));

// Agenda do dia: uma coluna por alfaiate, das 10h às 19h, cada marcação no sítio da sua hora
const OPEN = 10 * 60;
const CLOSE = 19 * 60;
const toMin = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
function agenda(d) {
  const hours = Array.from({ length: (CLOSE - OPEN) / 60 + 1 }, (_, i) => `${String(10 + i).padStart(2, '0')}:00`);
  return `<div class="agenda__g" style="--n:${d.tailors.length}">
    <div class="agenda__h" aria-hidden="true">${hours.map((h) => `<span style="--t:${(toMin(h) - OPEN) / (CLOSE - OPEN)}">${h}</span>`).join('')}</div>
    ${d.tailors.map((t) => {
      const mine = d.agenda.filter((a) => a.tailorId === t.id);
      return `<div class="agenda__col"><h3>${esc(t.name)}</h3><ul aria-label="Marcações de ${esc(t.name)}">${mine.length ? mine.map((a) => `<li class="agenda__a agenda__a--${a.type}" style="--s:${(toMin(a.time) - OPEN) / (CLOSE - OPEN)};--e:${(toMin(a.end) - OPEN) / (CLOSE - OPEN)}">
        <b>${esc(a.time)}–${esc(a.end)} · ${esc(a.typeLabel)}</b><span>${esc(a.client)}${a.note ? ` — ${esc(a.note)}` : ''}</span>
        <button type="button" class="agenda__x" data-cancelar="${esc(a.id)}" aria-label="Cancelar ${esc(a.typeLabel.toLowerCase())} de ${esc(a.client)} às ${esc(a.time)}">Cancelar</button>
      </li>`).join('') : '<li class="agenda__livre">Dia livre</li>'}</ul></div>`;
    }).join('')}
  </div>`;
}

function card(o, stages) {
  return `<article class="cart">
    ${swatch(o, 'cart__p')}
    <p class="mono">N.º ${o.number} · há ${o.days} ${o.days === 1 ? 'dia' : 'dias'}</p>
    <h4>${esc(o.client)}</h4>
    <p>${esc(o.garmentName)} em ${esc(o.fabricName.replace(/^./, (c) => c.toLowerCase()))} · ${euros(o.price)}</p>
    <label class="sr" for="f-${esc(o.id)}">Fase da encomenda ${o.number}</label>
    <select id="f-${esc(o.id)}" data-fase="${esc(o.id)}">${stages.map((s, i) => `<option value="${i}"${i === o.stage ? ' selected' : ''}>${esc(s.label)}</option>`).join('')}</select>
    <label class="sr" for="p-${esc(o.id)}">Pagamento da encomenda ${o.number}</label>
    <select id="p-${esc(o.id)}" data-pago="${esc(o.id)}">${Object.entries(PAID).map(([k, l]) => `<option value="${k}"${k === o.paid ? ' selected' : ''}>${l}</option>`).join('')}</select>
  </article>`;
}

function render(d) {
  current = d.date;
  daysBox.innerHTML = d.days.map((x) => `<button type="button" role="tab" class="dia" aria-selected="${x === d.date}" data-dia="${x}"><span>${esc(day(x).split(', ')[0])}</span><b>${esc(x.slice(8))}</b></button>`).join('');
  agendaBox.innerHTML = agenda(d);
  board.innerHTML = d.stages.map((s, i) => {
    const list = d.orders.filter((o) => o.stage === i);
    return `<div class="quadro__col"><h3>${esc(s.label)} <span>${list.length}</span></h3>${list.map((o) => card(o, d.stages)).join('') || '<p class="nota">—</p>'}</div>`;
  }).join('');
  stockBox.innerHTML = `<table class="tab"><thead><tr><th scope="col">Tecido</th><th scope="col">Metros</th><th scope="col"><span class="sr">Guardar</span></th></tr></thead><tbody>${d.fabrics.map((f) => `<tr${d.lowStock.some((l) => l.slug === f.slug) ? ' class="pouco"' : ''}>
    <th scope="row">${swatch(f, 'tab__p')}${esc(f.name)}</th>
    <td><label class="sr" for="s-${f.slug}">Metros de ${esc(f.name)}</label><input id="s-${f.slug}" type="number" min="0" max="500" step="0.1" value="${f.metres}" data-metros="${f.slug}"></td>
    <td><button class="bt bt--linha" type="button" data-guardar="${f.slug}">Guardar</button></td></tr>`).join('')}</tbody></table>`;
  lowBox.hidden = !d.lowStock.length;
  lowBox.innerHTML = d.lowStock.length ? `<b>Pouco tecido:</b> ${d.lowStock.map((l) => `${esc(l.name)} (${l.metres.toLocaleString('pt-PT')} m)`).join(', ')}. Já não chega para todas as peças.` : '';
}

async function load(date = current) {
  const d = await api(`/atelier/resumo${date ? `?data=${date}` : ''}`, { auth: true });
  render(d);
  return d;
}

daysBox.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-dia]');
  if (!b) return;
  await load(b.dataset.dia);
  daysBox.querySelector('[aria-selected=true]')?.focus();
  announce(`Agenda de ${day(b.dataset.dia)}`);
});

agendaBox.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-cancelar]');
  if (!b) return;
  b.disabled = true;
  try {
    await api(`/atelier/marcacoes/${encodeURIComponent(b.dataset.cancelar)}/desmarcar`, { method: 'POST', auth: true });
    toast('Marcação cancelada.');
    await load();
  } catch (err) {
    toast(err.message, { erro: true });
    b.disabled = false;
  }
});

board.addEventListener('change', async (e) => {
  const t = e.target;
  try {
    if (t.dataset.fase) {
      const { order } = await api(`/atelier/encomendas/${encodeURIComponent(t.dataset.fase)}/fase`, { method: 'PATCH', auth: true, body: { stage: Number(t.value) } });
      toast(`N.º ${order.number}: ${order.stageLabel}.`);
      await load();
      document.getElementById(`f-${order.id}`)?.focus();
    } else if (t.dataset.pago) {
      const { order } = await api(`/atelier/encomendas/${encodeURIComponent(t.dataset.pago)}/pagamento`, { method: 'PATCH', auth: true, body: { paid: t.value } });
      toast(`N.º ${order.number}: ${PAID[order.paid].toLowerCase()}.`);
    }
  } catch (err) {
    toast(err.message, { erro: true });
  }
});

stockBox.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-guardar]');
  if (!b) return;
  const input = stockBox.querySelector(`[data-metros="${b.dataset.guardar}"]`);
  try {
    await api(`/atelier/tecidos/${b.dataset.guardar}`, { method: 'PATCH', auth: true, body: { metres: Number(input.value) } });
    toast('Metros atualizados.');
    await load();
    stockBox.querySelector(`[data-guardar="${b.dataset.guardar}"]`)?.focus();
  } catch (err) {
    toast(err.message, { erro: true });
  }
});

if (user) load().catch((err) => toast(err.message, { erro: true }));
