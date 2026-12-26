import test from 'node:test';
import assert from 'node:assert/strict';
import { Scene, Group, Mesh } from 'three';
import { entradas } from '../public/js/entrar.js';

test('uma coisa nova só entra na cena com o desenho pronto', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const cena = new Scene(), e = entradas([cena], () => {}), antes = new Mesh(), a = new Mesh(), b = new Mesh(), vazio = new Group();
  let feito; const r3 = { compileAsync: () => new Promise((r) => { feito = r; }) };
  cena.add(antes); e.ligar(); cena.add(a, vazio);
  assert.deepEqual(cena.children, [antes, vazio]);
  for (let i = 0; i < 3; i++) e.preparar(r3);
  assert.ok(!cena.children.includes(a));
  feito(); await Promise.resolve(); await Promise.resolve();
  assert.ok(cena.children.includes(a));
  // Se for tirada antes de estar pronta, já não entra
  cena.add(b); for (let i = 0; i < 3; i++) e.preparar(r3);
  cena.remove(b); feito(); await Promise.resolve(); t.mock.timers.tick(5000);
  assert.ok(!cena.children.includes(b));
});
