import { api } from '../api.js';
import { submit } from '../forms.js';
import { currentUser } from '../session.js';
import { $, $$, dados, dia, hora } from '../ui.js';

const form = $('[data-reserva]');
const planta = $('[data-planta]', form);
const feito = $('[data-feito]', form);
const aberto = Date.now();
let { noites } = dados();
const TEXTO = { livre: 'livre', ocupada: 'ocupada', procura: 'procura par' };

function pintar() {
  const noite = noites.find((n) => n.dia === form.dia.value);
  for (const el of $$('.planta__m', planta)) {
    const input = $('input', el);
    const { estado } = noite.mesas[Number(input.value) - 1];
    el.dataset.estado = estado;
    input.disabled = estado !== 'livre';
    if (input.disabled) input.checked = false;
    $('small', el).textContent = TEXTO[estado];
  }
}
form.addEventListener('change', (e) => e.target.name === 'dia' && pintar());

const user = currentUser();
if (user) {
  form.nome.value = user.name;
  form.email.value = user.email;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  feito.hidden = true;
  submit(form, async (d) => {
    const socio = user?.role === 'socio';
    try {
      const r = await api(socio ? '/eu/mesas' : '/mesas', { method: 'POST', body: socio ? { dia: d.dia, mesa: d.mesa, parceiro: d.parceiro } : { ...d, startedAt: aberto }, auth: socio });
      const noite = noites.find((n) => n.dia === r.dia);
      feito.textContent = `A mesa ${r.mesa} é tua: ${dia(r.dia)}, às ${hora(noite.abre)}. ${socio ? 'Está na tua conta.' : `Guarda o código ${r.codigo}, que serve para cancelar.`}`;
      feito.hidden = false;
    } finally {
      // Outra pessoa pode ter ocupado a mesa entretanto
      ({ noites } = await api('/mesas'));
      pintar();
    }
  });
});

const cancelar = $('[data-cancelar]');
cancelar.addEventListener('submit', (e) => {
  e.preventDefault();
  submit(cancelar, async (d) => {
    const r = await api('/mesas/cancelar', { method: 'POST', body: d });
    const ok = $('[data-feito]', cancelar);
    ok.textContent = `Reserva cancelada: mesa ${r.mesa}, ${dia(r.dia)}.`;
    ok.hidden = false;
    cancelar.reset();
    ({ noites } = await api('/mesas'));
    pintar();
  });
});
