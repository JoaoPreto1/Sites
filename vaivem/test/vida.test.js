import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { app } from '../src/app.js';
import { volta } from '../public/js/rio.js';
import { continuar } from '../public/js/continuar.js';

const e = JSON.parse(fs.readFileSync(new URL('../dados/eletrico.json', import.meta.url)));
test('o elétrico segue carris sem saltos, com as paragens por ordem nos dois sentidos', () => {
  assert.equal(e.sentidos.length, 2);
  for (const { pontos, dist, paragens } of e.sentidos) {
    assert.equal(pontos.length, dist.length);
    assert.ok(dist.at(-1) > 4500 && dist.at(-1) < 5000);
    for (let i = 1; i < dist.length; i++) assert.ok(dist[i] >= dist[i - 1] && dist[i] - dist[i - 1] < 300);
    assert.equal(paragens.length, 13);
    for (let i = 1; i < paragens.length; i++) assert.ok(paragens[i][1] > paragens[i - 1][1]);
  }
  assert.equal(e.sentidos[0].paragens[0][0], e.sentidos[1].paragens.at(-1)[0]);
});
test('os barcos dão a volta ao rio sem saltos e acabam onde começaram', () => {
  const { p, s } = volta([[0, 0], [400, 50], [800, -40], [1200, 0]]);
  assert.deepEqual(p[0], p.at(-1));
  for (let i = 1; i < s.length; i++) assert.ok(s[i] - s[i - 1] < 25);
});
test('a página recebe o percurso do elétrico e a hora do Porto', async (t) => {
  const s = app.listen(0); t.after(() => s.close());
  await new Promise((f) => s.once('listening', f));
  const d = await (await fetch(`http://127.0.0.1:${s.address().port}/api/eletrico`)).json();
  assert.ok(d.seg >= 0 && d.seg < 86400 && d.sentidos.length === 2);
});

test('ao mudar de percurso o autocarro continua de onde está, sem saltar', () => {
  const t = { p: [[0, 0], [300, 0], [300, 900]], s: [0, 300, 1200] };
  assert.equal(Math.round(continuar(t, [120, 4], 200)), 120);
  assert.equal(Math.round(continuar(t, [303, 50], 200)), 350);
  assert.equal(continuar(t, [120, 80], 200), null, 'o percurso novo não passa ali');
  assert.equal(continuar(t, [300, 850], 200), null, 'passa ali, mas muito mais à frente');
});
