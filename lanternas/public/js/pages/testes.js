import { api, esc } from '../comum.js';
import { abrirTeste } from '../teste.js';

const palcoBloco = document.getElementById('palco');
const palco = document.querySelector('[data-palco]');
const anos = document.querySelector('[data-anos]');
const historico = document.querySelector('[data-historico]');
const fmt = new Intl.DateTimeFormat('pt-PT', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

async function carregar() {
  const d = await api('/testes');
  // agrupa os anos por nível
  const grupos = {};
  for (const a of d.anos) (grupos[a.nivel] ??= []).push(a);
  anos.innerHTML = Object.entries(grupos)
    .map(
      ([nivel, lista]) => `<div class="anos-grupo"><h3>${esc(nivel)}</h3><div class="anos-botoes">${lista
        .map((a) => `<button type="button" data-teste="ano" data-id="${a.id}"><b>${esc(a.titulo.split(' · ')[0])}</b><small>${esc(a.titulo.split(' · ').slice(1).join(' · '))}</small><span class="mini-barra"><i style="width:${(a.feitas / a.total) * 100}%"></i></span><small>${a.feitas} de ${a.total} lições feitas</small></button>`)
        .join('')}</div></div>`,
    )
    .join('');
  historico.innerHTML = d.historico.length
    ? `<table class="tabela"><thead><tr><th>Quando</th><th>Teste</th><th>Certas</th><th>Nota</th></tr></thead><tbody>${d.historico
        .map((t) => `<tr><td>${fmt.format(new Date(t.data))}</td><td>${esc(t.titulo)}</td><td>${t.certas} / ${t.total}</td><td><span class="nota-pill ${t.nota >= 80 ? 'boa' : t.nota >= 60 ? 'media' : 'fraca'}">${t.nota}%</span></td></tr>`)
        .join('')}</tbody></table>`
    : '<p class="muted">Ainda não fizeste nenhum teste.</p>';
}

document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-teste]');
  if (!b) return;
  palcoBloco.hidden = false;
  palcoBloco.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  const repetir = () => b.click();
  try {
    await abrirTeste(palco, b.dataset.teste, b.dataset.id, {
      botoesFim: [
        ['Fazer outro', repetir],
        ['Fechar', () => ((palcoBloco.hidden = true), scrollTo({ top: 0 }))],
      ],
      aoAcabar: () => carregar(),
    });
  } catch (err) {
    palco.innerHTML = `<p class="muted">${esc(err.message)}</p>`;
  }
});

carregar().catch(() => (historico.innerHTML = '<p class="muted">Não consegui carregar os testes.</p>'));
