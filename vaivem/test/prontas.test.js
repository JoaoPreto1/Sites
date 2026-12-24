import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { embrulhar, desembrulhar } from '../scripts/prontas.js';
import { abrirObra } from '../public/js/obra.js';

test('uma zona guardada volta igual', async () => {
  const d = { pedacos: [[0, 3, 1.5, 2, 3, 4]], placas: [{ t: 'Bolhão' }], pos: Float32Array.of(1.5, -2, 3), cor: Uint8Array.of(1, 2, 3, 4, 5), nor: Int8Array.of(-127, 0, 127), ind: Uint32Array.of(0, 1, 70_000), rua: new Float32Array() };
  const { dados, memoria } = desembrulhar(await embrulhar(d).arrayBuffer());
  assert.deepEqual(dados, d); assert.equal(memoria.length, 5);
});

test('os monumentos já construídos abrem e cabem na sua caixa', () => {
  const pasta = new URL('../dados/monumentos/', import.meta.url), { receitas, obras } = JSON.parse(fs.readFileSync(new URL('indice.json', pasta)));
  assert.ok(Object.keys(obras).length >= 28);
  for (const [id, o] of Object.entries(obras)) {
    if (!o.malhas.length) continue;
    const b = zlib.gunzipSync(fs.readFileSync(new URL(`${id}.bin.gz`, pasta)));
    for (const { cor, pos, ind } of abrirObra(o, b)) {
      assert.ok(receitas[cor].cor, id);
      assert.ok(ind.length && ind.every((i) => i * 3 < pos.length), id);
      for (let i = 0; i < pos.length; i++) assert.ok(Math.abs(pos[i] - o.c[i % 3]) <= o.t[i % 3] / 2 + 0.05, id);
    }
  }
});
