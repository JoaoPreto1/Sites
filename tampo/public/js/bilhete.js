import { api, el, formulario } from './api.js';

const f = document.querySelector('[data-bilhete]');
formulario(f, async (d) => {
  await api('/bilhetes', { method: 'POST', body: d });
  f.replaceWith(el('<p role="status"><strong>Está na gaveta.</strong> Obrigado.</p>'));
});
