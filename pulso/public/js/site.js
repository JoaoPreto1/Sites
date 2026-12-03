import { currentUser, homeFor } from './session.js';
import { enviarFila } from './store.js';
import { toast } from './utils.js';

document.documentElement.classList.add('js');
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Linha por baixo do cabeçalho só depois de rolar
const cab = document.querySelector('.cab');
if (cab) {
  const ver = () => cab.classList.toggle('rolou', scrollY > 8);
  addEventListener('scroll', ver, { passive: true });
  ver();
}

// Com sessão, "Entrar" passa a levar ao treino (ou ao painel da equipa)
const user = currentUser();
if (user) {
  // Nas páginas da app a barra de baixo já leva ao treino: no topo fica a conta
  const naApp = Boolean(document.querySelector('.tabs'));
  document.querySelectorAll('[data-conta]').forEach((a) => {
    const topo = a.closest('.cab') && !naApp;
    a.href = topo ? homeFor(user) : '/conta';
    a.textContent = topo ? (user.role === 'equipa' ? 'Painel' : 'O meu treino') : a.closest('.cab') ? 'Conta' : 'A minha conta';
  });
}

// App instalável: o service worker guarda o necessário para funcionar sem rede
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}

// Botão "Instalar" (Chrome/Edge/Android); no iPhone aparece a explicação em /sincronizar
let pedido = null;
addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  pedido = e;
  document.querySelectorAll('[data-instalar]').forEach((b) => (b.hidden = false));
});
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-instalar]');
  if (!b || !pedido) return;
  pedido.prompt();
  const { outcome } = await pedido.userChoice;
  if (outcome === 'accepted') document.querySelectorAll('[data-instalar]').forEach((x) => (x.hidden = true));
  pedido = null;
});
addEventListener('appinstalled', () => toast('Instalado. Já podes abrir o Pulso a partir do ecrã principal.'));

// Treinos guardados sem rede: enviam-se quando a ligação volta
async function enviar() {
  const n = await enviarFila();
  if (n) toast(n === 1 ? 'Treino guardado sem rede foi enviado.' : `${n} treinos guardados sem rede foram enviados.`);
}
addEventListener('online', enviar);
if (user) enviar();

// Entradas ao rolar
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
  document.querySelectorAll('.passos__l li, .cartoes, .sync, .fim, .sinc__b').forEach((el) => {
    if (el.getBoundingClientRect().top > innerHeight) {
      el.classList.add('rv');
      io.observe(el);
    }
  });
}
