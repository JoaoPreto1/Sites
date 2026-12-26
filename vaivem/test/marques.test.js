import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { VectorTile } from '@mapbox/vector-tile';
import { PbfReader } from 'pbf';
import { PORMENOR } from '../public/js/estilo.js';
import { frotaDireta, noTraco } from '../public/js/frota-direta.js';

const { objetos } = JSON.parse(fs.readFileSync(new URL('../dados/pormenor.json', import.meta.url)));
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

const ruas = JSON.parse(fs.readFileSync(new URL('../dados/ruas.json', import.meta.url))), bin = fs.readFileSync(new URL('../dados/ruas.bin', import.meta.url));
/** Quantas peças de cada tipo há no quadrado onde fica um sítio. */
const noSitio = (lng, lat, z = 16) => {
  const n = 2 ** z, k = `${z}/${Math.floor(((lng + 180) / 360) * n)}/${Math.floor(((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * n)}`, [a, b] = ruas.quadrados[k], c = new VectorTile(new PbfReader(zlib.gunzipSync(bin.subarray(a, a + b)))).layers.r, q = {};
  for (let i = 0; i < c.length; i++) { const f = c.feature(i); q[f.properties.t] = (q[f.properties.t] ?? 0) + f.loadGeometry().length; }
  return q;
};
test('as ruas estão desenhadas da Foz a Campanhã, cada uma no seu quadrado', () => {
  for (const [nome, ...p] of [['Marquês', -8.6047, 41.1609], ['Aliados', -8.6109, 41.1486], ['Boavista', -8.6293, 41.1579], ['Foz', -8.6735, 41.1535], ['Paranhos', -8.6010, 41.1705], ['Campanhã', -8.5870, 41.1500]]) { const q = noSitio(...p); assert.ok(q.passeio > 5 && (q.estrada ?? 0) + (q.pedra ?? 0) > 5, nome); }
  assert.ok(noSitio(-8.6047, 41.1609).relvado > 2 && noSitio(-8.6109, 41.1486).zebra > 3);
  assert.ok(Object.values(ruas.quadrados).every(([, n]) => n < 30_000), 'um quadrado é pesado demais para o telemóvel');
  assert.deepEqual(PORMENOR, { v: ruas.versao, caixa: ruas.caixa });
  for (const p of [objetos.fonte, objetos.coreto, ...objetos.candeeiros]) assert.ok(p[2] > 140 && p[2] < 165, `altura ${p[2]}`);
});

test('os carros parados ficam dentro do seu quadrado e fora uns dos outros', () => {
  let carros = 0, juntos = 0;
  for (const f of fs.readdirSync(new URL('../dados/edificios/', import.meta.url))) {
    const { r } = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL(`../dados/edificios/${f}`, import.meta.url)))); if (!r) continue;
    for (const [l, n] of [[r.carros, 4], [r.postes, 2], [r.semaforos, 3], [r.abrigos, 3]]) { assert.equal(l.length % n, 0); for (let i = 0; i < l.length; i += n) assert.ok(l[i] >= 0 && l[i] <= 16384 && l[i + 1] >= 0 && l[i + 1] <= 16384); }
    const c = Array.from({ length: r.carros.length / 4 }, (_, i) => [r.carros[i * 4], r.carros[i * 4 + 1]]).sort((a, b) => a[0] - b[0]); carros += c.length;
    // Uma unidade são 11 cm: dois carros a menos de 1,8 m estariam em cima um do outro
    c.forEach(([x, z], i) => { for (let k = i + 1; k < c.length && c[k][0] - x < 16; k++) if (Math.hypot(c[k][0] - x, c[k][1] - z) < 16) juntos++; });
  }
  assert.ok(carros > 10_000); assert.equal(juntos, 0, `${juntos} carros em cima de outros`);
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
