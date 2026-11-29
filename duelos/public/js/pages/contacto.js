import { api } from '../api.js';
import { clearErrors, showErrors } from '../forms.js';
import { formData } from '../utils.js';

const form = document.querySelector('[data-contacto]');
const startedAt = Date.now();

form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const box = form.querySelector('[data-form-error]');
  clearErrors(form, box);
  const botao = form.querySelector('[type=submit]');
  botao.disabled = true;
  try {
    const r = await api('/contacto', { method: 'POST', body: { ...formData(form), startedAt } });
    const feito = document.createElement('p');
    feito.className = 'feito-msg';
    feito.tabIndex = -1;
    feito.textContent = r.message;
    form.replaceWith(feito);
    feito.focus();
  } catch (err) {
    showErrors(form, box, err);
    botao.disabled = false;
  }
});
