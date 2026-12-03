import { api, updateStoredUser } from '../api.js';
import { logout, requireRole } from '../session.js';
import { limparCopias } from '../store.js';
import { esc, toast } from '../utils.js';
import { clearErrors, showErrors } from '../forms.js';

const raiz = document.querySelector('[data-conta-pag]');
const user = await requireRole(['pessoa', 'equipa']);

const dadosHtml = (u) => `<b>${esc(u.name)}</b><br>${esc(u.email)}<br><span class="nota">${u.role === 'equipa' ? 'Equipa Pulso' : 'Conta pessoal'}</span>`;

if (user) {
  updateStoredUser(user);
  raiz.querySelector('[data-carrega]').hidden = true;
  raiz.querySelector('[data-c-corpo]').hidden = false;
  raiz.querySelector('[data-c-dados]').innerHTML = dadosHtml(user);

  raiz.querySelector('[data-sair]').addEventListener('click', () => logout());

  raiz.querySelector('[data-limpar]').addEventListener('click', async () => {
    await limparCopias();
    toast('Cópia apagada. Volta a ser guardada quando abrires o plano.');
  });

  const form = raiz.querySelector('[data-form-pass]');
  const caixa = form.querySelector('[data-erros]');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors(form, caixa);
    const bt = form.querySelector('button[type=submit]');
    bt.disabled = true;
    try {
      const { message } = await api('/auth/me/password', { method: 'PATCH', body: Object.fromEntries(new FormData(form)), auth: true });
      form.reset();
      toast(message);
    } catch (err) {
      showErrors(form, caixa, err);
    } finally {
      bt.disabled = false;
    }
  });
}
