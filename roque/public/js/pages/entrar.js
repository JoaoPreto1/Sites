import { submit } from '../forms.js';
import { homeFor, login, register, safeNext } from '../session.js';

const formEntrar = document.getElementById('form-entrar');
const formRegistar = document.getElementById('form-registar');
const aberto = Date.now();

formEntrar?.addEventListener('submit', (e) => {
  e.preventDefault();
  submit(formEntrar, async (d) => {
    window.location.href = safeNext(homeFor(await login(d)));
  });
});
for (const bt of document.querySelectorAll('[data-demo]')) {
  bt.addEventListener('click', () => {
    formEntrar.email.value = bt.dataset.demo;
    formEntrar.password.value = 'roque-demo-2026';
    formEntrar.requestSubmit();
  });
}
formRegistar?.addEventListener('submit', (e) => {
  e.preventDefault();
  submit(formRegistar, async (d) => {
    await register({ ...d, startedAt: aberto });
    window.location.href = '/conta';
  });
});
