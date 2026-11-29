import { currentUser, homeFor } from './session.js';
import { storage } from './utils.js';

document.documentElement.classList.add('js');

// Aviso de cookies: só informa (as cookies são necessárias), e não volta depois de fechado
const aviso = document.querySelector('[data-cookies]');
if (aviso && storage.get('duelos.cookies') !== 'ok') {
  aviso.hidden = false;
  aviso.querySelector('[data-cookies-ok]').addEventListener('click', () => {
    storage.set('duelos.cookies', 'ok');
    aviso.hidden = true;
  });
}

// O menu do telemóvel fecha com Esc e ao clicar fora
const menu = document.querySelector('.cab__menu');
if (menu) {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  document.addEventListener('click', (e) => {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
  });
}

// Com sessão, "Entrar" passa a levar à área certa
const user = currentUser();
if (user) {
  document.querySelectorAll('[data-account]').forEach((a) => {
    a.href = homeFor(user);
    a.textContent = user.role === 'equipa' ? 'Painel' : 'A minha conta';
  });
}
