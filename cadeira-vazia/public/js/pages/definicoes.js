import { submit } from '../forms.js';
import { pedir } from '../session.js';
import { $, dizer, esc, horaDe } from '../ui.js';

const f = $('form-negocio');
const min = (h) => Number(h.slice(0, 2)) * 60 + Number(h.slice(3));
function mostrar(n) {
  if (![...f.respostaMin.options].some((o) => Number(o.value) === n.respostaMin)) f.respostaMin.add(new Option(`${n.respostaMin} minutos`, n.respostaMin));
  f.respostaMin.value = n.respostaMin;
  f.abreH.value = horaDe(n.abre);
  f.fechaH.value = horaDe(Math.min(n.fecha, 1439));
  for (const c of f.querySelectorAll('[name="dias"]')) c.checked = n.dias.includes(Number(c.value));
  $('servicos').innerHTML = n.servicos.map((s) => `<li><span><b>${esc(s.nome)}</b> ${s.duracao} min, ${String(s.preco).replace('.', ',')} €</span><button type="button" data-id="${esc(s.id)}" aria-label="Retirar ${esc(s.nome)}">Retirar</button></li>`).join('');
  $('profissionais').innerHTML = n.profissionais.map((p) => `<li><b>${esc(p.nome)}</b></li>`).join('');
}
const recarregar = async () => mostrar(await pedir('/negocio'));
const enviar = (form, fn, texto) => form.addEventListener('submit', (e) => {
  e.preventDefault();
  submit(form, async (d) => {
    await fn(d);
    if (form !== f) form.reset();
    dizer(texto);
    await recarregar();
  });
});
enviar(f, (d) => pedir('/negocio', { method: 'PATCH', body: { respostaMin: d.respostaMin, abre: min(d.abreH || '00:00'), fecha: min(d.fechaH || '00:00'), dias: d.dias } }), 'Guardado.');
enviar($('form-servico'), (d) => pedir('/servicos', { method: 'POST', body: d }), 'Serviço junto.');
enviar($('form-profissional'), (d) => pedir('/profissionais', { method: 'POST', body: d }), 'Cadeira junta.');
$('servicos').addEventListener('click', async (e) => {
  const b = e.target.closest('[data-id]');
  if (!b) return;
  try {
    await pedir(`/servicos/${b.dataset.id}`, { method: 'DELETE' });
    dizer('Serviço retirado.');
  } catch (err) {
    dizer(err.message, true);
  }
  recarregar();
});
recarregar();
