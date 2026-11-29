import { api } from '../api.js';
import { clearErrors, showErrors } from '../forms.js';
import { esc, formData, num, toast } from '../utils.js';

const form = document.querySelector('[data-sugerir]');
const lista = document.querySelector('[data-sugs]');
const startedAt = Date.now();
const CATS = Object.fromEntries([...(form?.categoria.options ?? [])].map((o) => [o.value, o.textContent]));

const linha = (s) => `<li class="sug" data-sug="${esc(s.id)}"><span class="sug__tx"><small>${esc(CATS[s.categoria] ?? '')}</small><b>${esc(s.aNome)} <span>vs</span> ${esc(s.bNome)}</b><span>${esc(s.pergunta)}</span></span>
  <button class="bt bt--peq bt--linha sug__bt" type="button" data-pedir="${esc(s.id)}" aria-pressed="${s.votei}"${s.votei ? ' disabled' : ''} aria-label="Também quero o duelo ${esc(s.aNome)} contra ${esc(s.bNome)} (${num(s.votos)} pedidos)">＋ <b>${num(s.votos)}</b></button></li>`;

async function carregar() {
  const { sugestoes } = await api('/sugestoes');
  lista.innerHTML = sugestoes.length ? sugestoes.map(linha).join('') : '<li class="vazio">Ainda não há sugestões. Seja o primeiro.</li>';
}
carregar().catch(() => {});

lista?.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-pedir]');
  if (!b) return;
  b.disabled = true;
  try {
    const { sugestao } = await api(`/sugestoes/${b.dataset.pedir}/votos`, { method: 'POST' });
    b.setAttribute('aria-pressed', 'true');
    b.querySelector('b').textContent = num(sugestao.votos);
    toast('Pedido registado');
  } catch (err) {
    toast(err.message, { erro: true });
  }
});

form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const box = form.querySelector('[data-form-error]');
  clearErrors(form, box);
  const botao = form.querySelector('[type=submit]');
  botao.disabled = true;
  try {
    await api('/sugestoes', { method: 'POST', body: { ...formData(form), startedAt } });
    form.reset();
    toast('Obrigado! A sua sugestão já está na lista.');
    carregar();
  } catch (err) {
    showErrors(form, box, err);
  }
  botao.disabled = false;
});
