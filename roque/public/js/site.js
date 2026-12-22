import { currentUser, homeFor } from './session.js';

const user = currentUser();
if (user) {
  const conta = document.querySelector('[data-conta]');
  conta.textContent = user.role === 'direcao' ? 'Direção' : 'A minha conta';
  conta.href = homeFor(user);
  if (location.pathname.startsWith(homeFor(user))) conta.setAttribute('aria-current', 'page');
  document.querySelector('[data-socio]').hidden = true;
}

const menu = document.querySelector('[data-menu]');
function abrir(sim) {
  menu.setAttribute('aria-expanded', String(sim));
  menu.textContent = sim ? 'Fechar' : 'Menu';
  document.body.classList.toggle('menu-aberto', sim);
}
menu.addEventListener('click', () => abrir(menu.getAttribute('aria-expanded') !== 'true'));
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    abrir(false);
    menu.focus();
  }
});
