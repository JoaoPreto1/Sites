import { api } from '../api.js';
import { submit } from '../forms.js';

const form = document.getElementById('form-espera');
const aberto = Date.now();
form.addEventListener('submit', (e) => {
  e.preventDefault();
  submit(form, async (dados) => {
    await api(`/publico/lista/${document.querySelector('[data-slug]').dataset.slug}`, { method: 'POST', body: { ...dados, startedAt: aberto } });
    const p = Object.assign(document.createElement('div'), { tabIndex: -1 });
    p.append(Object.assign(document.createElement('h2'), { textContent: `Está feito, ${dados.nome}` }), Object.assign(document.createElement('p'), { textContent: 'Ficaste na lista. Quando abrir uma hora em que caibas, recebes uma mensagem com um endereço para dizer sim ou não.' }));
    form.replaceWith(p);
    p.focus();
  });
});
