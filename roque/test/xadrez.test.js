import assert from 'node:assert/strict';
import { test } from 'node:test';
import { aplicar, desfecho, inicial, legais, lerPartida } from '../public/js/shared/xadrez.js';
import { CLASSICAS } from '../src/data/classicas.js';

const contar = (e, n) => (n === 0 ? 1 : legais(e).reduce((s, l) => s + contar(aplicar(e, l), n - 1), 0));

// Números conhecidos de posições possíveis a partir do início: apanham quase todos os erros de regras
test('o gerador de lances conta as posições certas', () => {
  assert.deepEqual([1, 2, 3].map((n) => contar(inicial(), n)), [20, 400, 8902]);
});

test('roque, passagem e promoção numa posição cheia de casos', () => {
  // "Kiwipete": r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R
  const casas = Array(64).fill(null);
  'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R'.split('/').forEach((linha, i) => {
    let x = 0;
    for (const c of linha) {
      if (/\d/.test(c)) x += Number(c);
      else casas[(7 - i) * 8 + x++] = (c === c.toUpperCase() ? 'w' : 'b') + c.toLowerCase();
    }
  });
  const e = { casas, vez: 'w', roque: 'KQkq', passagem: null };
  assert.deepEqual([1, 2, 3].map((n) => contar(e, n)), [48, 2039, 97862]);
});

test('as partidas clássicas são todas possíveis e acabam em mate', () => {
  for (const p of CLASSICAS) {
    const r = lerPartida(p.texto);
    assert.equal(r.erro, null, p.id);
    assert.match(r.lances.at(-1).san, /#$/, p.id);
    assert.equal(desfecho(r.estado), p.resultado, p.id);
  }
});

test('lê português e inglês e diz qual é o lance errado', () => {
  assert.deepEqual(lerPartida('1. e4 e5 2. Cf3 Cc6 3. Bb5').lances, lerPartida('1. e4 e5 2. Nf3 Nc6 3. Bb5').lances);
  assert.match(lerPartida('1. e4 e5 2. Cf6').erro, /lance 2 das brancas \(Cf6\)/);
});
