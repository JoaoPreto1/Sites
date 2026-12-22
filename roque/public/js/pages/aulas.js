import { api } from '../api.js';
import { submit } from '../forms.js';
import { currentUser, loginUrl } from '../session.js';
import { tabuleiroJogavel } from '../shared/jogavel.js';
import { aplicar, escrever, indice } from '../shared/xadrez.js';
import { $, $$, anunciar, dados } from '../ui.js';

const user = currentUser();
for (const form of $$('[data-aula]')) {
  if (user?.role === 'socio') form.participante.value ||= user.name;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (user?.role !== 'socio') {
      window.location.href = user ? '/direcao' : loginUrl(`/aulas#${form.dataset.aula}`);
      return;
    }
    submit(form, async (d) => {
      await api(`/aulas/${form.dataset.aula}/inscricao`, { method: 'POST', body: d, auth: true });
      $('[data-livres]', form).textContent = `${d.participante} já tem lugar`;
      anunciar(`${d.participante} ficou na aula`);
      form.participante.value = '';
    });
  });
}

const exercicios = dados();
const caixa = $('[data-exercicio]');
const resposta = $('[data-resposta]', caixa);
let atual = Math.floor(Date.now() / 604800000) % exercicios.length;

const tab = tabuleiroJogavel($('[data-tab]', caixa), (lance) => {
  const { estado } = exercicios[atual];
  const texto = escrever(estado, lance);
  if (texto.endsWith('#')) {
    tab.mostrar(aplicar(estado, lance), lance);
    resposta.textContent = `${texto}. É mate.`;
  } else {
    tab.mostrar(estado);
    resposta.textContent = texto.endsWith('+') ? `${texto} dá xeque, mas o rei ainda tem saída.` : `${texto} não dá mate. Tenta outro lance.`;
  }
});
function abrir() {
  const x = exercicios[atual];
  tab.mostrar(x.estado);
  resposta.textContent = '';
  $('[data-pergunta]', caixa).textContent = `Jogam as brancas e dão mate já. A posição é da partida «${x.titulo}». Carrega na peça e depois na casa para onde vai.`;
}
$('[data-outro]', caixa).addEventListener('click', () => {
  atual = (atual + 1) % exercicios.length;
  abrir();
});
$('[data-pista]', caixa).addEventListener('click', () => {
  const { estado, pista } = exercicios[atual];
  const nome = { n: 'um cavalo', b: 'um bispo', r: 'uma torre', q: 'a dama', p: 'um peão', k: 'o rei' }[estado.casas[indice(pista)][1]];
  resposta.textContent = `Quem dá mate é ${nome}.`;
});
abrir();
