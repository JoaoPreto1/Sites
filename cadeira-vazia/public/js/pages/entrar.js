import { submit } from '../forms.js';
import { login, register, safeNext } from '../session.js';

const formEntrar = document.getElementById('form-entrar');
const formRegistar = document.getElementById('form-registar');
const aberto = Date.now();

formEntrar?.addEventListener('submit', (e) => {
  e.preventDefault();
  submit(formEntrar, async (dados) => {
    await login(dados);
    window.location.href = safeNext('/agenda');
  });
});
for (const bt of document.querySelectorAll('[data-demo]')) {
  bt.addEventListener('click', () => {
    formEntrar.email.value = bt.dataset.demo;
    formEntrar.password.value = 'cadeira-demo-2026';
    formEntrar.requestSubmit();
  });
}
if (new URLSearchParams(location.search).has('demo')) document.querySelector('[data-demo]')?.focus();

formRegistar?.addEventListener('submit', (e) => {
  e.preventDefault();
  submit(formRegistar, async (dados) => {
    await register({ ...dados, startedAt: aberto });
    window.location.href = '/agenda';
  });
});
