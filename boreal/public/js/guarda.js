import { el, esc, pedir, quando, sair } from './api.js';

const q = (s) => document.querySelector(s);
q('[data-sair]').addEventListener('click', sair);
let lanternas = [];
const resumo = q('[data-resumo]');
try { lanternas = (await pedir('/guarda/lanternas')).lanternas; pintar(); } catch (e) { resumo.textContent = e.message; }

function pintar() {
  const linha = (l) => {
    const li = el(`<li><div><p>${esc(l.texto)}</p><small>${esc(l.nome)}, ${quando(l.createdAt)}</small></div><span class="acoes"><button type="button" class="bt" data-a="mudar">${l.estado === 'acesa' ? 'Tirar do lago' : 'Acender'}</button><button type="button" class="bt bt--claro" data-a="apagar">Apagar</button></span></li>`);
    li.addEventListener('click', async (e) => {
      const a = e.target.dataset.a;
      if (!a) return;
      try {
        if (a === 'mudar') l.estado = (await pedir(`/guarda/lanternas/${l.id}`, { method: 'PATCH', body: { estado: l.estado === 'acesa' ? 'pendente' : 'acesa' } })).lanterna.estado;
        else { await pedir(`/guarda/lanternas/${l.id}`, { method: 'DELETE' }); lanternas = lanternas.filter((x) => x !== l); }
        pintar();
      } catch (x) { resumo.textContent = x.message; }
    });
    return li;
  };
  for (const [sel, estado, vazio] of [['[data-pendentes]', 'pendente', 'Não há mensagens à espera.'], ['[data-acesas]', 'acesa', 'O lago está às escuras.']]) {
    const l = lanternas.filter((x) => x.estado === estado);
    q(sel).replaceChildren(...(l.length ? l.map(linha) : [el(`<li class="vazio">${vazio}</li>`)]));
  }
  resumo.textContent = `${lanternas.filter((l) => l.estado === 'pendente').length} por aprovar, ${lanternas.filter((l) => l.estado === 'acesa').length} acesas.`;
}
