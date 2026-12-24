import { el, esc, pedir, quando, sair } from './api.js';

const q = (s) => document.querySelector(s);
q('[data-sair]').addEventListener('click', sair);
const resumo = q('[data-resumo]');
const botoes = [...document.querySelectorAll('[data-ecra]')];
let { bilhetes, ecra } = await pedir('/gaveta');

function pintar() {
  for (const b of botoes) b.setAttribute('aria-pressed', String(b.dataset.ecra === ecra));
  const novos = bilhetes.filter((b) => b.estado === 'novo').length;
  resumo.textContent = novos ? `${novos} ${novos === 1 ? 'bilhete' : 'bilhetes'} por ler.` : 'Está tudo lido.';
  q('[data-bilhetes]').replaceChildren(...(bilhetes.length ? bilhetes.map((b) => {
    const li = el(`<li class="${b.estado}"><p>${esc(b.texto)}</p><small>${esc(b.nome)}, ${quando(b.createdAt)}${b.email ? ` · <a href="mailto:${esc(b.email)}">${esc(b.email)}</a>` : ''}</small><span><button type="button" class="ver" data-a="ler">${b.estado === 'novo' ? 'Marcar como lido' : 'Marcar como novo'}</button><button type="button" class="ver" data-a="apagar">Apagar</button></span></li>`);
    li.addEventListener('click', async (e) => {
      const a = e.target.dataset.a;
      if (!a) return;
      try {
        if (a === 'ler') b.estado = (await pedir(`/gaveta/bilhetes/${b.id}`, { method: 'PATCH', body: { estado: b.estado === 'novo' ? 'lido' : 'novo' } })).bilhete.estado;
        else { await pedir(`/gaveta/bilhetes/${b.id}`, { method: 'DELETE' }); bilhetes = bilhetes.filter((x) => x !== b); }
        pintar();
      } catch (x) { resumo.textContent = x.message; }
    });
    return li;
  }) : [el('<li class="lido">A gaveta está vazia.</li>')]));
}
for (const b of botoes) b.addEventListener('click', async () => {
  try { ecra = (await pedir('/gaveta/ecra', { method: 'PATCH', body: { ecra: b.dataset.ecra } })).ecra; pintar(); resumo.textContent = 'Ecrã trocado. Quem entrar na mesa já o vê.'; } catch (x) { resumo.textContent = x.message; }
});
pintar();
