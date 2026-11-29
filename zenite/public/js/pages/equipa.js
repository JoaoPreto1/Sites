import { api } from '../api.js';
import { clearErrors, showErrors } from '../forms.js';
import { logout, requireRole } from '../session.js';
import { addDays, announce, badge, day, esc, formData, toast, todayIso } from '../utils.js';

const $ = (s) => document.querySelector(s);
const PROGRAMS = { pre: 'Pré-escolar', '1ciclo': '1.º ciclo', '2ciclo': '2.º e 3.º ciclos', secundario: 'Secundário' };
let date = todayIso();

const bar = (s) => `<span class="lot" role="img" aria-label="${s.sold} de ${s.capacity} lugares vendidos"><i style="width:${Math.round((s.sold / s.capacity) * 100)}%"></i></span>`;

async function loadDay() {
  const list = $('[data-sessoes]');
  list.setAttribute('aria-busy', 'true');
  const data = await api(`/equipa/dia?dia=${date}`, { auth: true });
  $('[data-ola]').textContent = date === todayIso() ? 'Hoje no Zénite.' : `${day(date).replace(/^./, (c) => c.toUpperCase())}.`;
  list.innerHTML = data.sessions.length
    ? data.sessions
        .map(
          (s) => `<li class="eq-s${s.status === 'cancelada' ? ' eq-s--off' : ''}">
      <span class="eq-s__h">${esc(s.time)}</span>
      <div><strong>${esc(s.title)}</strong><span class="num">${esc(s.place)} · ${s.bookings} reservas · ${s.checkedIn} já entraram</span>${s.reason ? `<span class="eq-s__m">Cancelada: ${esc(s.reason)}</span>` : ''}</div>
      <div class="eq-s__lot">${bar(s)}<span class="num">${s.sold}/${s.capacity}</span></div>
      ${s.status === 'aberta' && !s.past ? `<button class="lk" type="button" data-x="${esc(s.id)}" data-x-info="${esc(s.title)}, ${esc(s.time)}">Cancelar</button>` : badge(s.status === 'cancelada' ? 'cancelada' : 'usada').replace('Usada', 'Passou')}
    </li>`,
        )
        .join('')
    : '<li class="bilhetes__vazio">Sem sessões neste dia.</li>';
  list.removeAttribute('aria-busy');
}

async function loadProgram() {
  const list = $('[data-programa]');
  const { sessions } = await api(`/equipa/programa?dia=${todayIso()}`, { auth: true });
  const byDay = Map.groupBy(sessions, (s) => s.date);
  list.innerHTML = [...byDay]
    .map(([d, items]) => `<li><h3 class="num">${esc(day(d))}</h3><ul>${items.map((s) => `<li class="eq-p${s.status === 'cancelada' ? ' eq-p--off' : ''}"><span>${esc(s.time)}</span><span>${esc(s.title)}</span><span class="num">${s.sold}/${s.capacity}</span></li>`).join('')}</ul></li>`)
    .join('');
  list.removeAttribute('aria-busy');
}

async function loadSchools() {
  const list = $('[data-escolas]');
  const { requests } = await api('/equipa/escolas', { auth: true });
  const pending = requests.filter((r) => r.status === 'pendente').length;
  $('[data-esc-n]').textContent = pending ? pending : '';
  list.innerHTML = requests
    .map(
      (r) => `<li class="eq-e">
    <div class="eq-e__t"><strong>${esc(r.school)}</strong>${badge(r.status)}</div>
    <p>${esc(PROGRAMS[r.program])} · ${r.students} alunos · ${esc(day(r.date))}</p>
    <p class="num">${esc(r.contact)} · <a href="mailto:${esc(r.email)}">${esc(r.email)}</a> · ${esc(r.phone)}</p>
    ${r.notes ? `<p class="eq-e__n">${esc(r.notes)}</p>` : ''}
    ${r.staffNote ? `<p class="eq-e__n eq-e__n--eq">Resposta: ${esc(r.staffNote)}</p>` : ''}
    ${r.status === 'pendente' ? `<form class="eq-e__f" data-escola-id="${esc(r.id)}"><label class="sr" for="nota-${esc(r.id)}">Resposta para a escola</label><input id="nota-${esc(r.id)}" name="staffNote" maxlength="300" placeholder="Resposta (hora confirmada, notas)"><button class="bt" type="submit" name="status" value="aprovado">Aprovar</button><button class="bt bt--linha" type="submit" name="status" value="recusado">Recusar</button></form>` : ''}
  </li>`,
    )
    .join('');
  list.removeAttribute('aria-busy');
}

async function loadSky() {
  const { roof } = await api(`/equipa/dia?dia=${todayIso()}`, { auth: true });
  const form = $('[data-ceu]');
  form.querySelector(`[name="state"][value="${roof.state}"]`).checked = true;
  form.note.value = roof.note ?? '';
}

// Separadores com setas, como manda o padrão de tabs acessíveis
const tabs = [...document.querySelectorAll('[role="tab"]')];
function selectTab(tab, focus = true) {
  for (const t of tabs) {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  }
  if (focus) tab.focus();
  ({ dia: loadDay, prog: loadProgram, esc: loadSchools, ceu: loadSky })[tab.dataset.tab]().catch((err) => toast(err.message, { erro: true }));
}

const user = await requireRole('equipa');
if (user) {
  const dia = $('[data-dia]');
  dia.value = date;
  dia.addEventListener('change', () => {
    if (!dia.value) return;
    date = dia.value;
    selectTab(tabs[0], false);
  });
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => selectTab(t, false));
    t.addEventListener('keydown', (e) => {
      const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (k) selectTab(tabs[(i + k + tabs.length) % tabs.length]);
    });
  });
  $('[data-sair]').addEventListener('click', logout);
  await loadDay();
  loadSchools().catch(() => {});

  // Entrada por código
  const entry = $('[data-entrada]');
  const entryBox = entry.querySelector('[data-form-error]');
  entry.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors(entry, entryBox);
    const ok = $('[data-entrada-ok]');
    ok.hidden = true;
    try {
      const { ticket } = await api('/equipa/entrada', { method: 'POST', auth: true, body: { code: entry.code.value } });
      ok.innerHTML = `<strong>${esc(ticket.code)} · pode entrar</strong><span>${esc(ticket.name)}, ${ticket.count} ${ticket.count === 1 ? 'pessoa' : 'pessoas'}${ticket.seats.length ? ` · ${esc(ticket.seats.join(', '))}` : ''}</span><span>${esc(ticket.session.title)}, ${esc(ticket.session.time)}</span>`;
      ok.hidden = false;
      entry.reset();
      entry.code.focus();
      announce(`${ticket.code} pode entrar.`);
      if (date === todayIso()) loadDay();
    } catch (err) {
      showErrors(entry, entryBox, err);
    }
  });

  // Nova sessão
  const nova = $('[data-nova]');
  const novaBox = nova.querySelector('[data-form-error]');
  nova.date.min = todayIso();
  nova.date.max = addDays(todayIso(), 120);
  nova.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors(nova, novaBox);
    try {
      const { session } = await api('/equipa/sessoes', { method: 'POST', auth: true, body: formData(nova) });
      toast(`Sessão criada: ${session.title}, ${day(session.date)} às ${session.time}.`);
      nova.reset();
      loadProgram();
    } catch (err) {
      showErrors(nova, novaBox, err);
    }
  });

  // Cancelar sessão (por exemplo, céu tapado no telhado)
  const dlg = $('[data-cancelar]');
  const dlgForm = $('[data-cancelar-form]');
  const dlgBox = dlgForm.querySelector('[data-form-error]');
  let target = null;
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-x]');
    if (!b) return;
    target = b.dataset.x;
    $('[data-cancelar-info]').textContent = `${b.dataset.xInfo}. As reservas confirmadas passam a canceladas e o valor é devolvido.`;
    clearErrors(dlgForm, dlgBox);
    dlg.showModal();
  });
  dlg.querySelector('[data-fechar]').addEventListener('click', () => dlg.close());
  dlgForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors(dlgForm, dlgBox);
    try {
      const { refunded } = await api(`/equipa/sessoes/${encodeURIComponent(target)}/cancelar`, { method: 'POST', auth: true, body: { reason: dlgForm.reason.value } });
      dlg.close();
      dlgForm.reset();
      toast(`Sessão cancelada. ${refunded} ${refunded === 1 ? 'reserva cancelada' : 'reservas canceladas'}.`);
      loadDay();
    } catch (err) {
      showErrors(dlgForm, dlgBox, err);
    }
  });

  // Escolas: aprovar ou recusar
  $('[data-escolas]').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target.closest('[data-escola-id]');
    const status = e.submitter?.value;
    if (!f || !status) return;
    try {
      await api(`/equipa/escolas/${encodeURIComponent(f.dataset.escolaId)}`, { method: 'PATCH', auth: true, body: { status, staffNote: f.staffNote.value } });
      toast(status === 'aprovado' ? 'Visita aprovada.' : 'Pedido recusado.');
      loadSchools();
    } catch (err) {
      toast(err.message, { erro: true });
    }
  });

  // Céu no telhado
  const ceu = $('[data-ceu]');
  const ceuBox = ceu.querySelector('[data-form-error]');
  ceu.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors(ceu, ceuBox);
    try {
      const { roof } = await api('/equipa/ceu', { method: 'PUT', auth: true, body: formData(ceu) });
      toast(`Publicado: ${roof.label}.`);
    } catch (err) {
      showErrors(ceu, ceuBox, err);
    }
  });
}
