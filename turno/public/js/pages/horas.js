import { api, download } from '../api.js';
import { requireRole } from '../session.js';
import { $, esc, euros, guardarNoEndereco, hojeIso, num } from '../ui.js';

const user = await requireRole('gerente');
const pedido = new URLSearchParams(location.search).get('mes');
let mes = pedido && /^\d{4}-\d{2}$/.test(pedido) ? pedido : hojeIso().slice(0, 7);
let dados = null;

const sinal = (n) => (n > 0 ? `+${num(n)}` : n < 0 ? `−${num(-n)}` : '0');

async function carregar() {
  dados = await api(`/horas?mes=${mes}`, { auth: true });
  guardarNoEndereco('mes', mes);
  $('[data-mes-txt]').textContent = dados.nome;
  const t = dados.total;
  $('[data-horas]').innerHTML = dados.linhas.length
    ? `<table class="tabela">
    <caption>Horas de ${esc(dados.nome)}, por pessoa</caption>
    <thead><tr><th scope="col">Pessoa</th><th scope="col">Escala do mês</th><th scope="col">Escala até hoje</th><th scope="col">Feitas</th><th scope="col">Noturnas</th><th scope="col">Diferença</th><th scope="col">Custo</th></tr></thead>
    <tbody>${dados.linhas
      .map((l) => `<tr><th scope="row">${esc(l.name)}${l.active ? '' : ' <span class="etiqueta">saiu</span>'}</th><td>${num(l.previstas)}</td><td>${num(l.ateHoje)}</td><td>${num(l.feitas)}</td><td>${num(l.noturnas)}</td><td class="${l.diferenca > 0.5 ? 'mais-h' : l.diferenca < -0.5 ? 'menos-h' : ''}">${sinal(l.diferenca)}</td><td>${euros(l.custo)}</td></tr>`)
      .join('')}</tbody>
    <tfoot><tr><td>Total</td><td>${num(t.previstas)}</td><td>${num(t.ateHoje)}</td><td>${num(t.feitas)}</td><td>${num(t.noturnas)}</td><td>${sinal(t.diferenca)}</td><td>${euros(t.custo)}</td></tr></tfoot>
  </table>`
    : '<p class="vazio" style="padding:20px">Ainda não há horas neste mês.</p>';
}

$('[data-mes="anterior"]').addEventListener('click', () => {
  mes = dados.anterior;
  carregar();
});
$('[data-mes="seguinte"]').addEventListener('click', () => {
  mes = dados.seguinte;
  carregar();
});
$('[data-csv]').addEventListener('click', () => download(`/horas.csv?mes=${mes}`, `turno-horas-${mes}.csv`).catch((e) => alert(e.message)));

if (user) await carregar();
