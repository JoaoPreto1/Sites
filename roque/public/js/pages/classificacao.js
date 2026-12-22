import { $, sinal } from '../ui.js';

const caixa = $('[data-calc]');
const K = 20;

function contas() {
  const [a, b] = [Number($('[data-a]', caixa).value), Number($('[data-b]', caixa).value)];
  const esperado = 1 / (1 + 10 ** ((b - a) / 400));
  for (const [sel, valor] of [['[data-g]', 1], ['[data-e]', 0.5], ['[data-p]', 0]]) $(sel, caixa).textContent = sinal(Math.round(K * (valor - esperado)));
}
caixa.addEventListener('change', contas);
contas();
