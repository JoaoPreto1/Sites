import test from 'node:test';
import assert from 'node:assert/strict';
import { encaixar } from '../public/js/folha.js';
const A = { baixo: 98, meio: 380, alto: 780 };
test('a folha larga na altura mais próxima', () => {
  assert.equal(encaixar(120, 0, A), 'baixo');
  assert.equal(encaixar(400, 0, A), 'meio');
  assert.equal(encaixar(700, 0, A), 'alto');
});
test('um puxão rápido leva a folha na direção do dedo', () => {
  assert.equal(encaixar(400, 1.5, A), 'alto');
  assert.equal(encaixar(360, -1.5, A), 'baixo');
});
