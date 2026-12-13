import { api } from '../api.js';
import { requireRole } from '../session.js';
import { $, $$, EQUIPAS, dataCurta, diaNome, esc, guardarNoEndereco, hojeIso, intervalo, num, quandoFoi, semanaDoEndereco, semanaTexto, somarDias } from '../ui.js';

const user = await requireRole('funcionario');
let semana = semanaDoEndereco();
const TROCA = { pendente: 'Pedido de troca enviado', aceite: 'Troca aceite, falta a gerência' };

async function carregar() {
  const d = await api(`/eu/semana?semana=${semana}`, { auth: true });
  semana = d.segunda;
  guardarNoEndereco('semana', semana);
  $('[data-semana-txt]').textContent = `${semanaTexto(semana)} · ${num(d.horas)} h`;
  const hoje = hojeIso();
  $('[data-dias]').innerHTML = d.dias
    .map((dia) => {
      const meus = dia.turnos
        .map((t) => `<div class="meu tc--${t.equipa}"><span><b>${intervalo(t)}</b> ${EQUIPAS[t.equipa]}</span>${t.troca ? `<span class="etiqueta etiqueta--${t.troca}">${TROCA[t.troca]}</span>` : t.inicio > `${hoje}T` ? `<a class="bt bt--fio bt--peq" href="/trocas?turno=${t.id}">Pedir troca</a>` : ''}</div>`)
        .join('');
      const colegas = dia.turnos.length && dia.colegas.length ? `<p class="colegas">Também de serviço: ${dia.colegas.map((c) => `${esc(c.nome.split(' ')[0])} (${intervalo(c)})`).join(', ')}</p>` : '';
      return `<article class="dia${dia.dia === hoje ? ' dia--hoje' : ''}" aria-label="${diaNome(dia.dia)}, ${dataCurta(dia.dia)}${dia.dia === hoje ? ', hoje' : ''}">
        <div class="dia__data"><b>${diaNome(dia.dia)}</b><span>${dataCurta(dia.dia)}${dia.dia === hoje ? ' · hoje' : ''}</span></div>
        <div class="dia__turnos">${meus || '<p class="folga">Folga</p>'}${colegas}</div>
      </article>`;
    })
    .join('');
}

async function avisos() {
  const { avisos: lista } = await api('/avisos', { auth: true });
  $('[data-avisos]').innerHTML = lista.length ? lista.map((a) => `<li class="${a.lida ? '' : 'novo'}">${esc(a.texto)}<time datetime="${a.createdAt}">${quandoFoi(a.createdAt)}</time></li>`).join('') : '<li>Sem avisos por agora.</li>';
  if (lista.some((a) => !a.lida)) api('/avisos/lidos', { method: 'POST', auth: true }).catch(() => {});
}

for (const bt of $$('[data-ir]')) {
  bt.addEventListener('click', () => {
    semana = somarDias(semana, Number(bt.dataset.ir));
    carregar();
  });
}

if (user) await Promise.all([carregar(), avisos()]);
