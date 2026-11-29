import { currentUser, homeFor } from './session.js';

document.documentElement.classList.add('js');
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Menu em ecrã inteiro (telemóvel): prende o foco, fecha com Esc e devolve o foco a quem o abriu
const menu = document.getElementById('menu');
const abrir = document.querySelector('[data-abrir-menu]');
if (menu && abrir) {
  const fechar = menu.querySelector('[data-fechar-menu]');
  const mostrar = (open) => {
    menu.hidden = !open;
    menu.classList.toggle('abre', open);
    document.body.style.overflow = open ? 'hidden' : '';
    abrir.setAttribute('aria-expanded', String(open));
    (open ? fechar : abrir).focus();
  };
  abrir.addEventListener('click', () => mostrar(true));
  fechar.addEventListener('click', () => mostrar(false));
  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') mostrar(false);
    if (e.key !== 'Tab') return;
    const f = [...menu.querySelectorAll('a, button')];
    if (e.shiftKey && document.activeElement === f[0]) {
      e.preventDefault();
      f.at(-1).focus();
    } else if (!e.shiftKey && document.activeElement === f.at(-1)) {
      e.preventDefault();
      f[0].focus();
    }
  });
}

// Entradas ao rolar: as secções sobem devagar quando aparecem
const entradas = document.querySelectorAll('.sec-cab, .sched, .noites, .esps, .cupula, .procura, .ciclos');
if (!calmo && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (lista) => {
      for (const e of lista) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('visto');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
  );
  entradas.forEach((el) => {
    if (el.getBoundingClientRect().top > innerHeight) {
      el.classList.add('rv');
      io.observe(el);
    }
  });
}

// Com sessão, "Entrar" passa a levar à área certa
const user = currentUser();
if (user) {
  document.querySelectorAll('[data-account]').forEach((a) => {
    a.href = homeFor(user);
    a.textContent = user.role === 'equipa' ? 'Painel da equipa' : 'Os meus bilhetes';
  });
}
