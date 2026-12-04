import { api } from '../api.js';
import { requireRole } from '../session.js';
import { dayLong, esc, nf, toast } from '../utils.js';

const raiz = document.querySelector('[data-painel]');
const corpo = raiz.querySelector('[data-e-corpo]');
const OBJ = { massa: 'Massa muscular', 'ganhar-peso': 'Ganhar peso', forca: 'Força', 'perder-peso': 'Perder peso', resistencia: 'Fôlego', postura: 'Postura', mobilidade: 'Mobilidade', equilibrio: 'Equilíbrio', geral: 'Forma geral' };
const quando = (iso) => (iso ? new Date(iso).toLocaleString('pt-PT', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Lisbon' }) : '—');

const user = await requireRole('equipa');
if (user) carregar();

async function carregar() {
  try {
    mostrar(await api('/equipa/resumo', { auth: true }));
  } catch (err) {
    raiz.querySelector('[data-carrega]').hidden = true;
    corpo.hidden = false;
    corpo.innerHTML = `<div class="vazio"><h2>Não foi possível abrir o painel</h2><p>${esc(err.message)}</p></div>`;
  }
}

const wgerHtml = (w) => `<dl class="num-l">
  <dt>Exercícios para casa</dt><dd>${nf(w.total)}</dd>
  <dt>Com imagem</dt><dd>${nf(w.comImagem)}</dd>
  <dt>Com vídeo</dt><dd>${nf(w.comVideo)}</dd>
  <dt>Dados de</dt><dd>${quando(w.fetchedAt)}</dd>
  </dl>${w.erro ? `<p class="nota">Última tentativa falhou: ${esc(w.erro)}</p>` : ''}`;

function mostrar(d) {
  raiz.querySelector('[data-carrega]').hidden = true;
  corpo.hidden = false;
  const n = d.numeros;
  const maxObj = Math.max(1, ...Object.values(d.objetivos));
  corpo.innerHTML = `<div class="painel__g">
    <section class="painel-c"><h2 class="k">Esta semana</h2><dl class="num-l">
      <dt>Pessoas com conta</dt><dd>${n.pessoas}</dd>
      <dt>Planos ativos</dt><dd>${n.planosAtivos}</dd>
      <dt>Treinos nos últimos 7 dias</dt><dd>${n.treinosSemana}</dd>
      <dt>Treinos registados</dt><dd>${n.treinosTotal}</dd></dl></section>
    <section class="painel-c"><h2 class="k">Objetivos dos planos</h2><dl class="num-l">
      ${Object.entries(d.objetivos).map(([k, v]) => `<dt>${OBJ[k] ?? k}</dt><dd><meter min="0" max="${maxObj}" value="${v}" aria-hidden="true"></meter> ${v}</dd>`).join('')}</dl></section>
    <section class="painel-c"><h2 class="k">Exercícios da wger.de</h2><div data-wger>${wgerHtml(d.wger)}</div>
      <p><button class="bt bt--fio bt--p" type="button" data-sync>Atualizar agora</button></p>
      <p class="nota">Atualiza sozinho uma vez por semana. Os planos guardados não mudam.</p></section>
    <section class="painel-c"><h2 class="k">Mais usados nos planos</h2>
      ${d.maisUsados.length ? `<ol class="passos-n">${d.maisUsados.map((e) => `<li>${esc(e.nome)} <span class="nota">· ${e.n}</span></li>`).join('')}</ol>` : '<p class="nota">Sem planos.</p>'}</section>
    <section class="painel-c larga"><h2 class="k">Pessoas</h2>
      <div class="tabela-rolo"><table class="tabela"><caption>Contas de quem treina, da atividade mais recente para a mais antiga</caption>
        <thead><tr><th scope="col">Nome</th><th scope="col">Plano</th><th scope="col">Treinos</th><th scope="col">Último</th><th scope="col">Conta</th></tr></thead>
        <tbody>${d.pessoas
          .map(
            (p) => `<tr><th scope="row">${esc(p.name)}<br><small class="nota">${esc(p.email)}</small></th>
            <td>${p.plano ? `${esc(p.plano.nome)}<br><small class="nota">${esc(p.plano.objetivo)} · ${p.plano.dias} dias</small>` : '—'}</td>
            <td>${p.treinos}</td><td>${p.ultimo ? esc(dayLong(p.ultimo)) : '—'}</td>
            <td><label class="caixa"><input type="checkbox" data-ativa="${p.id}"${p.active !== false ? ' checked' : ''}><span>Ativa</span></label></td></tr>`,
          )
          .join('')}</tbody></table></div>
      <p class="nota">Desativar uma conta termina as sessões dela e impede de entrar. Os dados ficam.</p></section>
  </div>`;

  corpo.querySelector('[data-sync]').addEventListener('click', async (e) => {
    const b = e.currentTarget;
    b.disabled = true;
    b.textContent = 'A atualizar…';
    try {
      const { wger } = await api('/equipa/wger/sync', { method: 'POST', auth: true });
      corpo.querySelector('[data-wger]').innerHTML = wgerHtml(wger);
      toast(`Atualizado: ${nf(wger.total)} exercícios.`);
    } catch (err) {
      toast(err.message, { erro: true });
    } finally {
      b.disabled = false;
      b.textContent = 'Atualizar agora';
    }
  });

  corpo.addEventListener('change', async (e) => {
    const c = e.target.closest('[data-ativa]');
    if (!c) return;
    try {
      await api(`/equipa/pessoas/${c.dataset.ativa}`, { method: 'PATCH', body: { active: c.checked }, auth: true });
      toast(c.checked ? 'Conta ativada.' : 'Conta desativada.');
    } catch (err) {
      c.checked = !c.checked;
      toast(err.message, { erro: true });
    }
  });
}
