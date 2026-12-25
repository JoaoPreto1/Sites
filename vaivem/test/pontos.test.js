// Os lugares com área têm o ponto dentro dela, e a pesquisa leva ao sítio que a pessoa quer.
import test from 'node:test';
import assert from 'node:assert/strict';
import { pontoDentro } from '../scripts/pontos.mjs';
import { pesquisar, porId } from '../src/services/mapa.service.js';

test('num parque em L o ponto fica lá dentro', () => {
  const L = [[0, 0], [100, 0], [100, 10], [10, 10], [10, 100], [0, 100], [0, 0]], [x, y] = pontoDentro([L]);
  assert.ok(x > 0 && y > 0 && x < 100 && y < 100 && (x < 10 || y < 10), `${x}, ${y}`);
});
test('num quadrado é o meio', () => assert.deepEqual(pontoDentro([[[0, 0], [10, 0], [10, 10], [0, 10], [0, 0]]]), [5, 5]));
test('Covelo leva ao parque, e a rua continua a ser a rua', () => {
  assert.equal(pesquisar('covelo').resultados[0].id, 'parque-do-covelo');
  assert.equal(pesquisar('rua do covelo').resultados[0].id, 'rua-do-covelo');
  const [lng, lat] = porId('lugar', 'parque-do-covelo').centro;
  assert.ok(Math.abs(lng + 8.6051) < 0.0004 && Math.abs(lat - 41.167) < 0.0004, `${lng}, ${lat}`);
});
