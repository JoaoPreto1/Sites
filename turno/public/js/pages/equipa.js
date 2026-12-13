import { api } from '../api.js';
import { submit } from '../forms.js';
import { requireRole } from '../session.js';
import { $, EQUIPAS, anunciar, esc, iniciais, num } from '../ui.js';

const user = await requireRole('gerente');
const form = $('[data-form-pessoa]');
$('[data-equipas-p]').innerHTML = Object.entries(EQUIPAS)
  .map(([v, l]) => `<label><input type="checkbox" name="equipas" value="${v}"> ${l}</label>`)
  .join('');

async function carregar() {
  const { pessoas } = await api('/equipa', { auth: true });
  $('[data-pessoas]').innerHTML =
    pessoas
      .map(
        (p) => `<article class="ficha${p.active ? '' : ' ficha--fora'}">
      <span class="ficha__ini" aria-hidden="true">${esc(iniciais(p.name))}</span>
      <div><p class="ficha__nome">${esc(p.name)}</p><p class="ficha__info">${esc(p.email)} · ${p.horasContrato} h por semana · ${num(p.custoHora)} € por hora</p>
      <p class="ficha__eq">${p.equipas.map((e) => `<span class="etiqueta tc--${e}">${EQUIPAS[e]}</span>`).join('')}${p.active ? '' : '<span class="etiqueta">Saiu da equipa</span>'}</p></div>
      ${p.active ? `<button class="bt bt--fio bt--peq" type="button" data-sai="${p.id}" aria-label="Retirar ${esc(p.name)} da equipa">Retirar</button>` : `<button class="bt bt--fio bt--peq" type="button" data-volta="${p.id}" aria-label="Voltar a juntar ${esc(p.name)}">Voltar a juntar</button>`}
    </article>`,
      )
      .join('') || '<p class="vazio">Ainda não há ninguém. Junte a primeira pessoa no formulário.</p>';
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  submit(form, async (dados) => {
    const r = await api('/equipa', { method: 'POST', body: { ...dados, horasContrato: Number(dados.horasContrato), custoHora: Number(dados.custoHora) }, auth: true });
    form.reset();
    const caixa = $('[data-provisoria]');
    caixa.innerHTML = `<b>${esc(r.pessoa.name)}</b> já faz parte da equipa. Palavra-passe provisória, mostrada só agora: <code>${esc(r.provisoria)}</code>`;
    caixa.hidden = false;
    await carregar();
    anunciar(`${r.pessoa.name} juntou-se à equipa`);
  });
});

$('[data-pessoas]').addEventListener('click', async (e) => {
  const bt = e.target.closest('[data-sai], [data-volta]');
  if (!bt) return;
  const sai = bt.dataset.sai !== undefined;
  if (sai && !confirm('Retirar esta pessoa da equipa? Perde o acesso e os turnos futuros saem da escala.')) return;
  try {
    await api(`/equipa/${bt.dataset.sai ?? bt.dataset.volta}`, { method: 'PATCH', body: { active: !sai }, auth: true });
    await carregar();
    anunciar(sai ? 'Pessoa retirada da equipa' : 'Pessoa de volta à equipa');
  } catch (err) {
    alert(err.message);
  }
});

if (user) await carregar();
