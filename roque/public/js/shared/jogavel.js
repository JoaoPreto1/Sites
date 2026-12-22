// Tabuleiro 2D onde se joga com o rato, o dedo ou o teclado. Só deixa fazer lances possíveis.
import { diagrama } from './diagrama.js';
import { NOME, legais, nomeCasa } from './xadrez.js';

const PROMO = [['q', 'Dama'], ['r', 'Torre'], ['b', 'Bispo'], ['n', 'Cavalo']];

export function tabuleiroJogavel(el, aoJogar) {
  let estado = null;
  let ultimo = null;
  let origem = null;
  let foco = 0;
  let virado = false;

  const visual = (i) => (virado ? 63 - i : i);
  const nomePeca = (p) => (p ? `, ${NOME[p[1]]} ${p[0] === 'w' ? 'branco' : 'preto'}`.replace(/(torre|dama) (branc|pret)o/, '$1 $2a') : '');

  function desenhar(comFoco = false) {
    const possiveis = legais(estado);
    const destinos = origem === null ? [] : possiveis.filter((l) => l.de === origem).map((l) => l.para);
    const casas = Array.from({ length: 64 }, (_, k) => {
      const i = visual((7 - Math.floor(k / 8)) * 8 + (k % 8));
      const classe = [i === origem && 'sel', destinos.includes(i) && 'alvo', possiveis.some((l) => l.de === i) && 'joga'].filter(Boolean).join(' ');
      return `<button type="button" data-i="${i}" class="${classe}" tabindex="${i === foco ? 0 : -1}" aria-label="${nomeCasa(i)}${nomePeca(estado.casas[i])}${destinos.includes(i) ? ', pode ir para aqui' : ''}"${i === origem ? ' aria-pressed="true"' : ''}></button>`;
    }).join('');
    const vista = virado ? [...estado.casas].reverse() : estado.casas;
    const marca = ultimo && virado ? nomeCasa(63 - ultimo.de) + nomeCasa(63 - ultimo.para) : ultimo && nomeCasa(ultimo.de) + nomeCasa(ultimo.para);
    el.innerHTML = `${diagrama(vista, { ultimo: marca, titulo: 'Tabuleiro' }).replace('role="img"', 'aria-hidden="true"')}<div class="tabuleiro__c" role="group" aria-label="Tabuleiro. Usa as setas para andar entre as casas e Enter para escolher.">${casas}</div>`;
    if (comFoco) el.querySelector(`[data-i="${foco}"]`).focus({ preventScroll: true });
  }

  function promover(opcoes) {
    const caixa = document.createElement('div');
    caixa.className = 'promo';
    caixa.innerHTML = `<p>O peão chegou ao fim. Passa a:</p>${PROMO.map(([p, n]) => `<button class="bt bt--branco" type="button" data-p="${p}">${n}</button>`).join('')}`;
    el.append(caixa);
    caixa.querySelector('button').focus();
    caixa.addEventListener('click', (e) => {
      const p = e.target.dataset.p;
      if (p) aoJogar(opcoes.find((l) => l.promo === p));
    });
  }

  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-i]');
    if (!b) return;
    const i = Number(b.dataset.i);
    foco = i;
    const lances = origem === null ? [] : legais(estado).filter((l) => l.de === origem && l.para === i);
    if (lances.length) {
      origem = null;
      if (lances.length > 1) promover(lances);
      else aoJogar(lances[0]);
      return;
    }
    origem = i !== origem && legais(estado).some((l) => l.de === i) ? i : null;
    desenhar(true);
  });
  el.addEventListener('keydown', (e) => {
    const passo = { ArrowUp: 8, ArrowDown: -8, ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (e.key === 'Escape' && origem !== null) {
      origem = null;
      desenhar(true);
    }
    if (!passo || !e.target.dataset.i) return;
    e.preventDefault();
    const v = visual(foco);
    if ((Math.abs(passo) === 1 && Math.floor((v + passo) / 8) !== Math.floor(v / 8)) || v + passo < 0 || v + passo > 63) return;
    e.target.tabIndex = -1;
    foco = visual(v + passo);
    const novo = el.querySelector(`[data-i="${foco}"]`);
    novo.tabIndex = 0;
    novo.focus({ preventScroll: true });
  });

  return {
    mostrar(novo, lance = null) {
      const tinha = el.contains(document.activeElement);
      estado = novo;
      ultimo = lance;
      origem = null;
      desenhar(tinha);
    },
    virar() {
      virado = !virado;
      desenhar();
    },
  };
}
