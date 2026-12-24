import { el, esc, formulario, pedir, quando, sair, utilizador } from './api.js';

const sitios = JSON.parse(document.getElementById('sitios').textContent);
const q = (s) => document.querySelector(s);
const nome = (id) => sitios.find((s) => s.id === id)?.nome ?? id;
q('[data-sair]').addEventListener('click', sair);

// junta o que ficou guardado neste aparelho antes de haver conta
let locais = [];
try { locais = (JSON.parse(localStorage.getItem('boreal.vistos')) ?? []).filter((id) => sitios.some((s) => s.id === id)); } catch { /* sem armazenamento */ }
const caderno = await pedir('/caderno');
if (locais.some((id) => !caderno.vistos.includes(id))) caderno.vistos = (await pedir('/caderno/vistos', { method: 'POST', body: { vistos: locais } })).vistos;

q('[data-resumo]').textContent = `${utilizador()?.name ?? 'Olá'}, já visitaste ${caderno.vistos.length} de ${sitios.length} sítios.`;
q('[data-sitios]').append(...sitios.map((s) => el(`<li class="${caderno.vistos.includes(s.id) ? 'visto' : ''}"><a href="/descobrir/${s.id}"><img src="/img/pontos/${s.id}-480.webp" alt="" width="480" height="300" loading="lazy"><strong>${esc(s.nome)}</strong><span>${caderno.vistos.includes(s.id) ? 'Visitado' : 'Por descobrir'}</span></a></li>`)));

const lista = q('[data-notas]');
function pintar() {
  lista.replaceChildren(...caderno.notas.map((n) => {
    const li = el(`<li><div><strong>${esc(nome(n.pontoId))}</strong><p>${esc(n.texto)}</p><small>${quando(n.createdAt)}</small></div><button type="button" class="bt bt--claro">Apagar</button></li>`);
    li.querySelector('button').addEventListener('click', async () => { await pedir(`/caderno/notas/${n.id}`, { method: 'DELETE' }); caderno.notas = caderno.notas.filter((x) => x !== n); pintar(); });
    return li;
  }));
  if (!caderno.notas.length) lista.append(el('<li class="vazio">Ainda não escreveste nenhuma nota.</li>'));
}
pintar();
const f = q('[data-nota]');
formulario(f, async ({ pontoId, texto }) => {
  caderno.notas.unshift((await pedir('/caderno/notas', { method: 'POST', body: { pontoId, texto } })).nota);
  f.elements.texto.value = '';
  pintar();
});
