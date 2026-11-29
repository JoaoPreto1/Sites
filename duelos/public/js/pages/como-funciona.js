import { num } from '../utils.js';

// Calculadora: quantos pontos dá cada número de super-votos
const form = document.querySelector('[data-calc]');
const saida = document.querySelector('[data-calc-r]');
if (form && saida) {
  const pintar = () => {
    const n = Number(form.n.value);
    const pontos = n * 10 * (form.dobro.checked ? 2 : 1);
    saida.innerHTML = `<b>${n} ${n === 1 ? 'super-voto' : 'super-votos'}</b> ${n === 1 ? 'custa' : 'custam'} <b>${num(n)} €</b> e ${n === 1 ? 'vale' : 'valem'} <b>${num(pontos)} pontos</b>, o mesmo que ${num(pontos)} votos grátis${form.dobro.checked ? ' (com a hora dupla)' : ''}.`;
  };
  form.addEventListener('input', pintar);
  form.addEventListener('submit', (e) => e.preventDefault());
  pintar();
}
