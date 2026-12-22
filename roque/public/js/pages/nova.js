import { api } from '../api.js';
import { submit } from '../forms.js';
import { requireRole } from '../session.js';
import { tabuleiroJogavel } from '../shared/jogavel.js';
import { desfecho, deUci, lerPartida, escrever } from '../shared/xadrez.js';
import { $ } from '../ui.js';

const form = document.getElementById('form-partida');
const leitura = $('[data-leitura]');
let lida = lerPartida('');

const escreverLances = (sans) => sans.map((s, i) => (i % 2 ? s : `${i / 2 + 1}. ${s}`)).join(' ');

function ler() {
  lida = lerPartida(form.lances.value);
  const ultimo = lida.lances.at(-1);
  tab.mostrar(lida.estado, ultimo ? deUci(ultimo.uci) : null);
  const n = lida.lances.length;
  const fim = desfecho(lida.estado);
  if (fim) $(`[name="resultado"][value="${fim}"]`, form).checked = true;
  leitura.classList.toggle('dica--erro', Boolean(lida.erro));
  leitura.textContent = lida.erro ? `${lida.erro}.` : !n ? 'Ainda sem lances.' : fim ? `A partida acabou: ${fim}.` : `${n} ${n === 1 ? 'lance lido' : 'lances lidos'}. Jogam as ${lida.estado.vez === 'w' ? 'brancas' : 'pretas'}.`;
}

const tab = tabuleiroJogavel($('[data-tab]'), (lance) => {
  // Jogar no tabuleiro continua a partir do último lance possível
  form.lances.value = escreverLances([...lida.lances.map((l) => l.san), escrever(lida.estado, lance)]);
  ler();
});
form.lances.addEventListener('input', ler);
$('[data-desfazer]').addEventListener('click', () => {
  form.lances.value = escreverLances(lida.lances.slice(0, lida.erro ? undefined : -1).map((l) => l.san));
  ler();
});
$('[data-virar]').addEventListener('click', () => tab.virar());
form.addEventListener('submit', (e) => {
  e.preventDefault();
  submit(form, async (d) => {
    await api('/partidas', { method: 'POST', body: d, auth: true });
    window.location.href = '/conta?guardada=1#partidas';
  });
});

ler();
requireRole('socio').then((u) => u && (form.brancas.value ||= u.name));
