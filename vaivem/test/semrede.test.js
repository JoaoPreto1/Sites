import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { app } from '../src/app.js';
import { seguintes, relogio } from '../public/js/horario.js';

const com = async (f) => { const s = app.listen(0); await new Promise((r) => s.once('listening', r)); try { await f(`http://localhost:${s.address().port}`); } finally { s.close(); s.closeAllConnections(); } };

test('o horário guardado diz as mesmas horas que o servidor', () => com(async (u) => {
  const h = await (await fetch(`${u}/api/horario/estacao/trindade`)).json(), { passagens } = await (await fetch(`${u}/api/estacoes/trindade/proximos`)).json();
  assert.ok(h.dias[relogio().dia].length > 200);
  const minhas = seguintes(h);
  for (const p of passagens.filter((x) => x.em > 5).slice(0, 5)) assert.ok(minhas.some((m) => m.hora === p.hora && m.destino === p.destino), `${p.hora} ${p.destino}`);
}));
test('de madrugada juntam-se as passagens do dia seguinte, e um dia que não foi guardado não se inventa', () => {
  const h = { classe: 'paragem', destinos: [['500', '#123456', 'Foz']], dias: { 20261223: [86100, 0], 20261224: [600, 0, 40000, 0] } };
  assert.deepEqual(seguintes(h, Date.parse('2026-12-23T23:50:00Z')).map((x) => [x.hora, x.min]), [['23:55', 5], ['00:10', 20]]);
  assert.equal(seguintes(h, Date.parse('2026-12-27T10:00:00Z')), null);
});
test('tudo o que a app guarda ao instalar existe mesmo', () => com(async (u) => {
  const l = await (await fetch(`${u}/api/instalar`)).json();
  for (const e of l.filter((x) => x !== '/en')) assert.equal((await fetch(u + e)).status, 200, e);
  const m = await (await fetch(`${u}/manifesto.webmanifest`)).json();
  for (const i of m.icons) assert.ok(fs.existsSync(new URL(`../public${i.src}`, import.meta.url)));
}));
test('uma paragem que não existe não tem horário', () => com(async (u) => assert.equal((await fetch(`${u}/api/horario/paragem/nada`)).status, 404)));
