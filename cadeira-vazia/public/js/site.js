import { currentUser, logout } from './session.js';

const user = currentUser();
for (const a of document.querySelectorAll('[data-conta]')) {
  if (user) {
    a.textContent = 'A minha agenda';
    a.href = '/agenda';
  }
}
const casa = document.querySelector('[data-casa]');
if (casa && user) casa.textContent = user.negocio;
document.querySelector('[data-sair]')?.addEventListener('click', logout);
