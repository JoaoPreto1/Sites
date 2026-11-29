import { currentUser, homeFor } from './session.js';
import { ha, storage } from './utils.js';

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

// Pastilha da hora dupla: durante a hora dupla mostra quanto falta; quando começa ou acaba,
// pergunta ao servidor e muda sozinha (sem recarregar a página, para não estragar um formulário a meio)
const hd = document.querySelector('[data-hd]');
if (hd) {
  const hora = (iso) => new Date(iso).toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Lisbon' });
  let estado = { fim: Date.parse(hd.dataset.hdFim ?? '') || null, proxima: Date.parse(hd.dataset.hdProxima ?? '') || null };
  let aPerguntar = false;
  const pintar = (h) => {
    estado = { fim: h.ativa ? Date.parse(h.fim) : null, proxima: h.ativa ? null : Date.parse(h.proxima) };
    hd.classList.toggle('hd--ativa', h.ativa);
    hd.innerHTML = h.ativa
      ? '<span aria-hidden="true">⚡</span> <span class="hd__l">Hora dupla</span> <b data-hd-falta></b>'
      : `<span aria-hidden="true">⚡</span> <span class="hd__l">Próxima hora dupla</span><span class="sr"> às</span> <b>${hora(h.proxima)}</b>`;
  };
  const tic = async () => {
    const agora = Date.now();
    if (((estado.fim && agora >= estado.fim) || (estado.proxima && agora >= estado.proxima)) && !aPerguntar) {
      aPerguntar = true;
      try {
        const res = await fetch('/api/hora-dupla', { headers: { Accept: 'application/json' } });
        if (res.ok) pintar((await res.json()).horaDupla);
      } catch {
        /* tenta de novo no segundo seguinte */
      }
      aPerguntar = false;
    }
    const falta = hd.querySelector('[data-hd-falta]');
    if (estado.fim && falta) {
      const s = Math.max(0, Math.floor((estado.fim - agora) / 1000));
      falta.textContent = `faltam ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    }
  };
  tic();
  setInterval(tic, 1000);
}

// Os "há 3 min" vão-se atualizando sozinhos
setInterval(() => document.querySelectorAll('time[data-ha]').forEach((t) => (t.textContent = ha(t.dateTime))), 15000);

// Com sessão, "Entrar" passa a levar à área certa
const user = currentUser();
if (user) {
  document.querySelectorAll('[data-account]').forEach((a) => {
    a.href = homeFor(user);
    a.textContent = user.role === 'equipa' ? 'Painel' : 'A minha conta';
  });
}

// Depois de apagar a conta
if (new URLSearchParams(location.search).get('conta') === 'apagada') {
  import('./utils.js').then(({ toast }) => toast('A sua conta foi apagada.'));
  history.replaceState(null, '', location.pathname);
}
