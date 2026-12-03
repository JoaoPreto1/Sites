import { clearErrors, showErrors } from '../forms.js';
import { homeFor, login, register, safeNext } from '../session.js';

const form = document.querySelector('[data-auth]');
const caixa = form.querySelector('[data-erros]');
const registar = form.dataset.auth === 'registar';
const aberto = Date.now();

// Os links "Entrar"/"Criar conta" mantêm o destino (ex.: voltar a /criar para guardar o plano)
const next = new URLSearchParams(location.search).get('next');
if (next) document.querySelectorAll('[data-manter-next]').forEach((a) => (a.href += `?next=${encodeURIComponent(next)}`));

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearErrors(form, caixa);
  const dados = Object.fromEntries(new FormData(form));
  const bt = form.querySelector('button[type=submit]');
  bt.disabled = true;
  try {
    const user = registar ? await register({ ...dados, startedAt: aberto }) : await login(dados);
    location.href = safeNext(homeFor(user));
  } catch (err) {
    showErrors(form, caixa, err);
  } finally {
    bt.disabled = false;
  }
});
