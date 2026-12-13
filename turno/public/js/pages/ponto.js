import { api } from '../api.js';
import { requireRole } from '../session.js';
import { $, EQUIPAS, anunciar, dataCurta, diaNome, hora, intervalo, num } from '../ui.js';

const user = await requireRole('funcionario');
const caixa = $('[data-ponto]');


const agoraTxt = () => new Intl.DateTimeFormat('pt-PT', { timeZone: 'Europe/Lisbon', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date());

async function carregar() {
  const e = await api('/ponto', { auth: true });
  let info;
  let bt = '';
  if (e.aberta) {
    info = `Entrou às <b>${hora(e.aberta.entrada)}</b>${e.turno ? ` para o turno das ${intervalo(e.turno)}, ${EQUIPAS[e.turno.equipa].toLowerCase()}` : ''}.`;
    bt = '<button class="bt bt--escuro ponto__bt" type="button" data-marcar="saida">Marcar saída</button>';
  } else if (e.turno) {
    info = `Turno de hoje: <b>${intervalo(e.turno)}</b>, ${EQUIPAS[e.turno.equipa].toLowerCase()}.`;
    bt = '<button class="bt bt--latao ponto__bt" type="button" data-marcar="entrada">Marcar entrada</button>';
  } else {
    info = e.proximo ? `Não tem turno a começar na próxima hora. O próximo é ${diaNome(e.proximo.inicio).toLowerCase()}, ${dataCurta(e.proximo.inicio)}, das ${intervalo(e.proximo)}.` : 'Não tem turnos marcados.';
  }
  caixa.innerHTML = `<h2 id="agora-h">Agora</h2><p class="ponto__hora" data-relogio>${agoraTxt()}</p><p class="ponto__info">${info}</p>${bt}`;
  $('[data-marcacoes]').innerHTML = e.recentes.length
    ? e.recentes.map((m) => `<li><span>${diaNome(m.entrada).slice(0, 3)} ${dataCurta(m.entrada)}</span><span>${hora(m.entrada)}–${hora(m.saida)}</span><span>${num(Math.round((m.minutos / 60) * 10) / 10)} h</span></li>`).join('')
    : '<li>Ainda não há marcações.</li>';
}

caixa.addEventListener('click', async (ev) => {
  const bt = ev.target.closest('[data-marcar]');
  if (!bt) return;
  bt.disabled = true;
  try {
    const r = await api(`/ponto/${bt.dataset.marcar}`, { method: 'POST', auth: true });
    await carregar();
    anunciar(bt.dataset.marcar === 'entrada' ? `Entrada marcada às ${hora(r.entrada)}` : `Saída marcada às ${hora(r.saida)}`);
    caixa.querySelector('button')?.focus();
  } catch (err) {
    bt.disabled = false;
    alert(err.message);
  }
});

if (user) {
  await carregar();
  setInterval(() => {
    const el = $('[data-relogio]');
    if (el) el.textContent = agoraTxt();
  }, 15000);
}
