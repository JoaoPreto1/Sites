import test from 'node:test';
import assert from 'node:assert/strict';
import { GRUPOS, doGrupo, doGrupoComChao, ficha } from '../src/services/mapa.service.js';
import { GRUPO_ICONES, fichaNaLingua } from '../src/views/pagina.js';
import { CORES_GRUPO } from '../public/js/estilo.js';
import { obras } from '../src/data/obras.js';

test('cada grupo tem botão, cor e sítios para mostrar', () => {
  assert.deepEqual(Object.keys(GRUPOS).sort(), GRUPO_ICONES.map(([id]) => id).sort());
  for (const g of Object.keys(GRUPOS)) { assert.ok(CORES_GRUPO[g]?.length === 2, g); assert.ok(doGrupo(g).length > 4, g); }
});
test('as estátuas conhecidas estão no mapa, com a altura do chão', async () => {
  const l = new Map((await doGrupoComChao('estatuas')).map((o) => [o.id, o]));
  for (const id of ['monumento-a-d-pedro-iv', 'estatua-de-vimara-peres', 'monumento-ao-infante-d-henrique', 'monumento-aos-herois-da-guerra-peninsular', 'homem-do-leme', 'o-cubo', 'she-changes']) assert.ok(l.has(id), id);
  for (const o of l.values()) assert.ok(o.chao >= 0 && o.chao < 170, `${o.id} ${o.chao}`);
});
test('uma fonte que já estava no mapa não aparece duas vezes', () => {
  const l = doGrupo('fontes').map((o) => `${o.nome} ${o.centro.map((c) => c.toFixed(4))}`);
  assert.equal(new Set(l).size, l.length);
});
test('os textos das obras têm sítio, fonte e tradução', () => {
  for (const [id, o] of Object.entries(obras)) {
    const f = ficha('lugar', id);
    assert.ok(f, id);
    assert.match(o.fonte, /^https:/);
    assert.ok(!fichaNaLingua(f, true).includes(o.texto.slice(0, 20)), `${id} sem inglês`);
  }
});
