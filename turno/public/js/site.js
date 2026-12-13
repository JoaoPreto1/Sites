import { storedUser } from './api.js';
import { homeFor, logout } from './session.js';

// No site público, quem já tem sessão vê "A minha escala" em vez de "Entrar"
const user = storedUser();
for (const a of document.querySelectorAll('[data-conta]')) {
  if (user) {
    a.textContent = user.role === 'gerente' ? 'A minha escala' : 'A minha semana';
    a.href = homeFor(user);
  }
}

// Na app: nome da pessoa, do restaurante e o botão de sair
const quem = document.querySelector('[data-quem]');
if (quem && user) quem.textContent = user.name;
const casa = document.querySelector('[data-casa]');
if (casa && user?.restaurante) casa.textContent = user.restaurante.nome;
document.querySelector('[data-sair]')?.addEventListener('click', logout);
