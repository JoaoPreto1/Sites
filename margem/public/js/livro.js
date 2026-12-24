import { api, el, formulario } from './api.js';

const f = document.querySelector('[data-livro]');
formulario(f, async (d) => {
  await api('/livro', { method: 'POST', body: d });
  f.replaceWith(el('<p role="status"><strong>O barco já vai na água.</strong> Os outros visitantes vão vê-lo depois de eu ler a mensagem.</p>'));
});
