import { abrirSessao, formulario } from './api.js';

const next = new URLSearchParams(location.search).get('next');
const destino = next?.startsWith('/') && !/^\/[/\\]/.test(next) ? next : '/atelier';
const f = document.querySelector('[data-form]');
formulario(f, async (d) => {
  await abrirSessao(`/auth/${f.dataset.form}`, d);
  location.href = destino;
});
