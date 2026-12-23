import test from 'node:test';
import assert from 'node:assert/strict';
import { deQueLado } from '../public/js/dentro.js';

test('de dentro do autocarro, diz de que lado fica o monumento', () => {
  assert.equal(deQueLado(0, 90), 'à direita');
  assert.equal(deQueLado(0, 270), 'à esquerda');
  assert.equal(deQueLado(350, 10), 'em frente');
  assert.equal(deQueLado(90, 270), 'atrás');
  // A direção pode vir negativa ou dar mais de uma volta
  assert.equal(deQueLado(-90, 0), 'à direita');
});
