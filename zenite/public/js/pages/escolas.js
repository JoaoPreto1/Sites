import { api } from '../api.js';
import { clearErrors, showErrors } from '../forms.js';
import { announce, formData } from '../utils.js';

const form = document.querySelector('[data-escola]');
const limits = JSON.parse(document.getElementById('initial-data')?.textContent ?? '{}');
const startedAt = Date.now();

if (form) {
  const date = form.querySelector('[name="date"]');
  date.min = limits.min;
  date.max = limits.max;
  const box = form.querySelector('[data-form-error]');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors(form, box);
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
      const data = formData(form);
      const { message } = await api('/escolas', { method: 'POST', body: { ...data, students: Number(data.students), startedAt } });
      const ok = document.createElement('div');
      ok.className = 'form-ok';
      ok.tabIndex = -1;
      ok.setAttribute('role', 'status');
      ok.innerHTML = '<strong>Pedido enviado.</strong>';
      ok.append(message);
      form.replaceWith(ok);
      ok.focus();
      announce(message);
    } catch (err) {
      showErrors(form, box, err);
      button.disabled = false;
    }
  });
}
