import { el, esc, pedir, quando, sair } from './api.js';

const q = (s) => document.querySelector(s);
const { salas, nomes } = JSON.parse(q('#dados-atelier').textContent);
q('[data-sair]').addEventListener('click', sair);
const resumo = q('[data-resumo]');
let { mensagens, paredes } = await pedir('/atelier');

function pintarMensagens() {
  const n = mensagens.filter((m) => m.estado === 'pendente').length;
  resumo.textContent = n ? `${n} ${n === 1 ? 'mensagem' : 'mensagens'} por aprovar.` : 'Não há mensagens por aprovar.';
  q('[data-mensagens]').replaceChildren(...(mensagens.length ? mensagens.map((m) => {
    const li = el(`<li class="${m.estado}"><p>${esc(m.texto)}</p><small>${esc(m.nome)}, ${quando(m.createdAt)}</small><span><button type="button" class="ver" data-a="mudar">${m.estado === 'pendente' ? 'Aprovar' : 'Tirar da água'}</button><button type="button" class="ver" data-a="apagar">Apagar</button></span></li>`);
    li.addEventListener('click', async (e) => {
      const a = e.target.dataset.a;
      if (!a) return;
      try {
        if (a === 'mudar') m.estado = (await pedir(`/atelier/mensagens/${m.id}`, { method: 'PATCH', body: { estado: m.estado === 'pendente' ? 'publicada' : 'pendente' } })).mensagem.estado;
        else { await pedir(`/atelier/mensagens/${m.id}`, { method: 'DELETE' }); mensagens = mensagens.filter((x) => x !== m); }
        pintarMensagens();
      } catch (x) { resumo.textContent = x.message; }
    });
    return li;
  }) : [el('<li>O livro está vazio.</li>')]));
}

function pintarParede(id) {
  const lista = paredes[id];
  const ol = el(`<ol class="parede">${lista.map((s, i) => `<li><img src="/img/sites/${s}-480.webp" width="480" height="300" alt=""><b>${esc(nomes[s])}</b><span><button type="button" data-i="${i}" data-d="-1" aria-label="${esc(nomes[s])}: para a esquerda"${i ? '' : ' disabled'}>←</button><button type="button" data-i="${i}" data-d="1" aria-label="${esc(nomes[s])}: para a direita"${i < lista.length - 1 ? '' : ' disabled'}>→</button></span></li>`).join('')}</ol>`);
  ol.addEventListener('click', async (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const i = Number(b.dataset.i); const j = i + Number(b.dataset.d);
    const nova = [...lista];
    [nova[i], nova[j]] = [nova[j], nova[i]];
    try {
      paredes[id] = (await pedir('/atelier/paredes', { method: 'PATCH', body: { sala: id, obras: nova } })).obras;
      pintarParede(id);
      document.querySelector(`[data-sala="${id}"] button[data-i="${j}"]:not(:disabled)`)?.focus();
      resumo.textContent = `${nomes[lista[i]]} mudou de lugar.`;
    } catch (x) { resumo.textContent = x.message; }
  });
  q(`[data-sala="${id}"]`).replaceChildren(ol);
}
q('[data-paredes]').replaceChildren(...Object.entries(salas).map(([id, nome]) => el(`<section><h3>${esc(nome)}</h3><div data-sala="${id}"></div></section>`)));
Object.keys(salas).forEach(pintarParede);
pintarMensagens();
