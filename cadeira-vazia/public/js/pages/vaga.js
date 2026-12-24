import { api } from '../api.js';

const raiz = document.querySelector('[data-token]');
if (raiz) {
  const tempo = raiz.querySelector('[data-tempo]');
  const botoes = raiz.querySelector('[data-botoes]');
  const erro = raiz.querySelector('.form__erro');
  const titulo = raiz.querySelector('h1');
  const texto = raiz.querySelector('[data-texto]');
  const ate = Date.parse(raiz.dataset.ate);

  const fechar = (t, p) => {
    clearInterval(relogio);
    titulo.textContent = t;
    texto.textContent = p;
    tempo.hidden = botoes.hidden = true;
    titulo.focus();
  };
  const contar = () => {
    const s = Math.ceil((ate - Date.now()) / 1000);
    if (s <= 0) return fechar('A hora passou à pessoa seguinte', 'O tempo para responder acabou. Continuas na lista e avisamos-te da próxima.');
    tempo.textContent = `Guardamos-te o lugar durante mais ${s > 90 ? `${Math.ceil(s / 60)} minutos` : `${s} segundos`}.`;
  };
  const relogio = setInterval(contar, 1000);
  contar();

  botoes.addEventListener('click', async (e) => {
    const bt = e.target.closest('[data-aceita]');
    if (!bt) return;
    const todos = [...botoes.children];
    todos.forEach((b) => (b.disabled = true));
    erro.hidden = true;
    try {
      const r = await api(`/publico/vaga/${raiz.dataset.token}`, { method: 'POST', body: { aceita: bt.dataset.aceita === '1' } });
      if (r.aceite) fechar(`Combinado, até ${r.quando}`, r.trocou ? `A tua hora de ${r.trocou} já ficou para outra pessoa.` : 'A hora é tua. Até já!');
      else fechar('Sem problema', 'A hora passou à pessoa seguinte. Continuas na lista.');
    } catch (err) {
      if (err.status === 410) fechar('Já não dá para responder', `${err.message}.`);
      else {
        erro.textContent = err.message;
        erro.hidden = false;
        todos.forEach((b) => (b.disabled = false));
      }
    }
  });
}
