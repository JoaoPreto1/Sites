import { abrirSessao, formulario } from './api.js';

const next = new URLSearchParams(location.search).get('next');
const destino = (u) => (next?.startsWith('/') && !/^\/[/\\]/.test(next) ? next : u.role === 'visitante' ? '/caderno' : '/guarda');
const f = document.querySelector('[data-form]');
formulario(f, async (d) => {
  const u = await abrirSessao(`/auth/${f.dataset.form}`, d);
  location.href = destino(u);
});
