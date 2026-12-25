import test from 'node:test';
import assert from 'node:assert/strict';
import { intervalo } from '../public/js/acordar.js';
import { ritmo } from '../public/js/nitidez.js';
import { modoLeve } from '../public/js/modo-leve.js';

test('de longe o mapa redesenha-se menos vezes do que ao pé', () => {
  assert.equal(intervalo(0.4), 100);
  assert.ok(intervalo(2) > 200 && intervalo(4) > intervalo(2));
  assert.equal(intervalo(60), 1000);
  assert.equal(intervalo(0.4, true), 200);
});

test('o modo leve liga-se sozinho, mas a escolha da pessoa manda', () => {
  const guardado = new Map();
  globalThis.localStorage = { getItem: (k) => guardado.get(k) ?? null, setItem: (k, v) => guardado.set(k, v) };
  const novo = () => { const caixa = { checked: false }, nota = {}, vezes = []; return { caixa, nota, vezes, m: modoLeve({ caixa, nota, aoMudar: (v) => vezes.push(v) }) }; };
  const a = novo();
  a.m.lento(); assert.deepEqual(a.vezes, [true]); assert.ok(a.caixa.checked && a.nota.textContent);
  a.caixa.checked = false; a.caixa.onchange();
  a.m.lento(); assert.deepEqual(a.vezes, [true, false]);
  const b = novo(); b.m.lento(); assert.deepEqual(b.vezes, []);
  b.caixa.checked = true; b.caixa.onchange();
  assert.deepEqual(novo().vezes, [true]);
  guardado.clear(); novo().m.lento();
  assert.deepEqual(novo().vezes, [true], 'na vez seguinte abre logo leve');
  guardado.set('vaivem:lento', Date.now() - 8 * 864e5); assert.deepEqual(novo().vezes, [], 'passada uma semana volta a tentar');
  delete globalThis.localStorage;
});

test('os solavancos grandes notam-se em 12 imagens', () => {
  assert.ok(ritmo(Array(12).fill(500)).grave);
  assert.deepEqual(ritmo(Array(12).fill(40)), {});
  assert.deepEqual(ritmo(Array(45).fill(40)), { meio: 40, grave: false });
});
