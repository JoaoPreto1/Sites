import { definirVelocidade, esc, velocidade } from '../comum.js';

const info = document.querySelector('[data-vozes-info]');

function mostrar() {
  const vozes = speechSynthesis.getVoices();
  const de = (r) => vozes.filter((v) => r.test(v.lang)).map((v) => v.name);
  const linhas = [
    ['Pequim (zh-CN)', de(/zh[-_]CN/i)],
    ['Taiwan (zh-TW)', de(/zh[-_]TW/i)],
    ['Cantonês (zh-HK)', de(/zh[-_]HK|yue/i)],
  ];
  info.innerHTML = `Vozes neste browser: ${linhas.map(([n, v]) => `<b>${n}</b>: ${v.length ? esc(v.join(', ')) : 'nenhuma'}`).join(' · ')}.
    Quando falta uma voz, o site usa a voz online do Google Tradutor (fica guardada no computador). Para vozes locais, no Windows instala-as em Definições › Hora e idioma › Voz; o Edge tem vozes naturais de todas.
    <br><label>Velocidade da voz <input type="range" min="0.5" max="1.2" step="0.05" value="${velocidade}" data-vel></label> <output data-vel-v>${velocidade}</output>`;
  info.querySelector('[data-vel]').addEventListener('input', (e) => {
    definirVelocidade(Number(e.target.value));
    info.querySelector('[data-vel-v]').textContent = e.target.value;
  });
}

if ('speechSynthesis' in window) {
  mostrar();
  speechSynthesis.addEventListener('voiceschanged', mostrar);
} else info.textContent = 'Este browser não tem síntese de voz.';
