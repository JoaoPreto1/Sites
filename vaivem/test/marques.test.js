import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { frotaDireta, noTraco } from '../public/js/frota-direta.js';

const { chao, objetos } = JSON.parse(fs.readFileSync(new URL('../dados/pormenor.json', import.meta.url)));
const rua = { ll: Array.from({ length: 11 }, (_, i) => [-8.6 + i * 0.001, 41.16]), s: Array.from({ length: 11 }, (_, i) => i * 83.8) };
const rede = { linhas: [['305', '305', '#0a6db3', 'Cordoaria']], padroes: [[['305_0_1'], '305', 0, 'Hosp. S. João', 0]], paradas: [[400, 0, 800, 1]], paragens: [['ARE1', 'Areosa'], ['HSJ1', 'Hospital']] };
const leitura = (lng, seg, linha = '305') => [{ id: 'urn:bus:3201', fleetVehicleId: { value: '3201' }, location: { value: { coordinates: [lng, 41.16002] } }, speed: { value: 20 }, heading: { value: 90 }, observationDateTime: { value: new Date(Date.now() - seg * 1000).toISOString() }, annotations: { value: [`stcp:route:${linha}`, 'stcp:nr_viagem:305_0_1|x', 'stcp:sentido:0'] } }];
const responde = (dados) => async () => ({ ok: true, json: async () => dados });

test('sem o servidor, o telemóvel situa os autocarros na linha certa', async () => {
  const f = frotaDireta(rede, [rua]);
  await f.lista(responde(leitura(-8.599, 70)));
  const { veiculos } = await f.lista(responde(leitura(-8.597, 5)));
  assert.equal(veiculos.length, 1);
  const [id, linha, destino, traco, s, v] = veiculos[0];
  assert.deepEqual([id, linha, destino, traco], ['3201', '305', 'Hosp. S. João', 0]);
  assert.ok(s >= 245 && s < 330, `ficou aos ${s} m`); assert.ok(v > 1 && v < 11);
  const ficha = f.ficha('3201');
  assert.equal(ficha.seguintes[0].nome, 'Areosa'); assert.ok(ficha.direta);
});

test('sem o servidor, leituras velhas e linhas desconhecidas ficam de fora', async () => {
  const f = frotaDireta(rede, [rua]);
  assert.equal((await f.lista(responde(leitura(-8.599, 900)))).veiculos.length, 0);
  assert.equal((await f.lista(responde(leitura(-8.599, 5, '999')))).veiculos.length, 0);
  assert.equal(f.ficha('3201'), null);
  await assert.rejects(f.lista(async () => ({ ok: false })));
});

test('numa rua de ida e volta o rumo escolhe o lado', () => {
  const volta = { ll: [...rua.ll].reverse(), s: rua.s }, p = [-8.596, 41.16];
  assert.ok(noTraco(rua, p, 90).custo < noTraco(volta, p, 90).custo);
});

test('o Marquês tem jardim, ruas, passadeiras e tudo à altura do chão', () => {
  // As ruas da mesma largura vão juntas numa só peça: contam-se os traços lá dentro
  const quantos = (t) => chao.features.filter((f) => f.properties.t === t).reduce((n, f) => n + (f.geometry.type === 'MultiLineString' ? f.geometry.coordinates.length : 1), 0);
  assert.ok(quantos('estrada') > 250 && quantos('pedra') > 100 && quantos('zebra') > 300 && quantos('relvado') > 5);
  for (const f of chao.features) if (f.geometry.type === 'Polygon') for (const r of f.geometry.coordinates) assert.deepEqual(r[0], r.at(-1));
  for (const p of [objetos.fonte, objetos.coreto, ...objetos.candeeiros]) assert.ok(p[2] > 140 && p[2] < 165, `altura ${p[2]}`);
});

test('os carros parados, os candeeiros e os semáforos ficam dentro da zona e fora uns dos outros', () => {
  const p = JSON.parse(fs.readFileSync(new URL('../scripts/pormenor.json', import.meta.url))), [x0, z0, x1, z1] = p.quadro.map((v) => v * 10);
  const sitios = (l, n) => Array.from({ length: l.length / n }, (_, i) => [l[i * n], l[i * n + 1]]);
  for (const [l, n] of [[p.carros, 4], [p.postes, 2], [p.semaforos, 3], [p.abrigos, 3]]) for (const [x, z] of sitios(l, n)) assert.ok(x >= x0 - 100 && x <= x1 + 100 && z >= z0 - 100 && z <= z1 + 100);
  const c = sitios(p.carros, 4), juntos = c.filter(([x, z], i) => c.some(([a, b], k) => k > i && Math.hypot(a - x, b - z) < 18));
  assert.equal(juntos.length, 0, `${juntos.length} carros em cima de outros`);
});

test('o Porto inteiro que o telemóvel guarda existe mesmo', async () => {
  const { app } = await import('../src/app.js'), s = app.listen(0);
  await new Promise((r) => s.once('listening', r));
  const u = `http://localhost:${s.address().port}`;
  try {
    const { nossos, base } = await (await fetch(`${u}/api/instalar/mapa`)).json();
    assert.ok(nossos.length > 200 && base.length > 50);
    const amostra = nossos.filter((x, i) => !x.includes('/relevo/') || i % 9 === 0), mal = [];
    for (let i = 0; i < amostra.length; i += 10) for (const [k, r] of (await Promise.all(amostra.slice(i, i + 10).map((x) => fetch(u + x)))).entries()) { await r.arrayBuffer(); if (!r.ok) mal.push(amostra[i + k]); }
    assert.deepEqual(mal, []);
  } finally { s.close(); s.closeAllConnections(); }
});
