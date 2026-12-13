import { submit } from '../forms.js';
import { homeFor, login, register, safeNext } from '../session.js';

const formEntrar = document.getElementById('form-entrar');
const formRegistar = document.getElementById('form-registar');
const aberto = Date.now();

async function entrarCom(dados) {
  const user = await login(dados);
  window.location.href = safeNext(homeFor(user));
}

formEntrar?.addEventListener('submit', (e) => {
  e.preventDefault();
  submit(formEntrar, entrarCom);
});

// Contas da demonstração: preenche e entra
for (const bt of document.querySelectorAll('[data-demo]')) {
  bt.addEventListener('click', () => {
    formEntrar.email.value = bt.dataset.demo;
    formEntrar.password.value = 'turno-demo-2026';
    formEntrar.requestSubmit();
  });
}
if (new URLSearchParams(location.search).has('demo')) document.querySelector('[data-demo]')?.focus();

formRegistar?.addEventListener('submit', (e) => {
  e.preventDefault();
  submit(formRegistar, async (dados) => {
    const user = await register({ ...dados, startedAt: aberto });
    window.location.href = homeFor(user);
  });
});
