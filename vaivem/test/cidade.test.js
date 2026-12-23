import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { app } from '../src/app.js';
import { altitude, original, quadrado } from '../src/services/relevo.service.js';
import { indice } from '../public/js/pontes.js';

const KX = 83840, KZ = 111195, xz = (lng, lat) => [(lng + 8.61) * KX, (41.14 - lat) * KZ];
const pontes = JSON.parse(fs.readFileSync(new URL('../dados/pontes.json', import.meta.url))).map(([tipo, larg, c, , modelo]) => { const v = []; for (let i = 0; i < c.length; i += 3) { const [x, z] = xz(c[i] / 1e6, c[i + 1] / 1e6); v.push([x, c[i + 2] / 10, z]); } return { tipo, larg, v, modelo }; });
const altura = indice(pontes);
const norteSul = [0, 1];

test('os dois tabuleiros da Ponte Luiz I não se confundem', () => {
  const metro = altura(...xz(-8.60951, 41.14014), { dir: norteSul, trilho: true }), estrada = altura(...xz(-8.60942, 41.13988), { dir: [0.26, 0.966] });
  assert.ok(metro > 62 && metro < 68, `metro a ${metro} m`);
  assert.ok(estrada > 10 && estrada < 13, `estrada a ${estrada} m`);
});
test('quem passa por baixo de uma ponte não sobe para ela', () => {
  // Na marginal, a andar para nascente por baixo da Arrábida
  assert.equal(altura(...xz(-8.6404, 41.1474), { dir: [1, 0] }), null);
  assert.ok(altura(...xz(-8.64042, 41.1475), { y: 70 }) > 65);
});
test('as pontas das pontes grandes chegam à altura do chão', async () => {
  for (const p of pontes) {
    if (!/luiz|infante|arrabida/.test(p.modelo || '') || p.tipo === 3) continue;
    for (const [x, h, z] of [p.v[0], p.v.at(-1)]) {
      const chao = await altitude(x / KX - 8.61, 41.14 - z / KZ);
      // As que se partem a meio do rio continuam noutra ponte
      if (h - chao > 15) assert.ok(altura(x, z, { y: h }) !== null);
      else assert.ok(Math.abs(h - chao) < 5, `${p.modelo}: tabuleiro a ${h}, chão a ${chao.toFixed(1)}`);
    }
  }
});
test('o rio é plano', async () => { for (const [a, b] of [[-8.6095, 41.13995], [-8.64, 41.1474], [-8.63, 41.1435]]) assert.ok(await altitude(a, b) < 1); });
test('longe do rio, a correção do relevo não abre buracos', async () => {
  // Lapa, Asprela, Vilar e Cedofeita: ribeiras que já foram tratadas como se fossem o Douro
  for (const [x, y] of [[15600, 12266], [15600, 12265], [15601, 12264], [15599, 12267]]) {
    const [{ h }, o] = await Promise.all([quadrado(15, x, y), original(15, x, y)]);
    let pior = 0; for (let i = 0; i < o.length; i++) pior = Math.max(pior, Math.abs(h[i] - o[i]));
    assert.ok(pior < 9, `15/${x}/${y} mexe ${pior.toFixed(1)} m`);
  }
});
test('o relevo visto de longe não bloqueia o servidor', async () => {
  for (const [z, x, y] of [[11, 975, 766], [8, 121, 95], [5, 15, 11]]) { await original(z, x, y); const t = performance.now(); await quadrado(z, x, y); assert.ok(performance.now() - t < 1500, `zoom ${z}`); }
});
test('os edifícios têm planta, altura e telhado que fazem sentido', () => {
  const { e, a } = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('../dados/edificios/7800_6133.json.gz', import.meta.url))));
  assert.ok(e.length > 1000 && a.length % 2 === 0);
  for (const [k, base, alto, , , , , andares, , linhas, pontos, aguas] of e) {
    assert.ok(k >= 0 && k <= 15 && alto > base && alto < 1500 && andares >= 1);
    assert.ok(linhas[0].length >= 6);
    if (aguas) for (const f of aguas) assert.ok(f.every((i) => i * 3 + 2 < pontos.length));
  }
});
test('os shoppings e os edifícios grandes têm desenho e letreiro próprios', () => {
  const pasta = new URL('../dados/edificios/', import.meta.url), nomes = new Set(), obras = new Set();
  for (const f of fs.readdirSync(pasta)) for (const b of JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL(f, pasta)))).e) {
    const x = b[12];
    if (x?.l) nomes.add(x.l);
    if (x?.o) { obras.add(x.o); assert.ok(b[0] > 0, x.o); }
  }
  for (const n of ['NorteShopping', 'GaiaShopping', 'ArrábidaShopping', 'El Corte Inglés', 'Hospital de São João']) assert.ok(nomes.has(n), n);
  for (const o of ['cruzeiros', 'bomsucesso', 'corte', 'silo', 'planetario', 'oval']) assert.ok(obras.has(o), o);
});
test('o relevo e as casas só respondem para o Porto', async (t) => {
  const s = app.listen(0); t.after(() => s.close());
  await new Promise((f) => s.once('listening', f));
  const pede = (u) => fetch(`http://127.0.0.1:${s.address().port}${u}`);
  assert.equal((await pede('/mapa/relevo/15/15600/12268.png')).headers.get('content-type'), 'image/png');
  for (const u of ['/mapa/relevo/15/1/1.png', '/mapa/relevo/x/1/1.png', '/mapa/casas/1/1', '/mapa/casas/..%2f/1']) assert.equal((await pede(u)).status, 404, u);
  assert.ok((await (await pede('/mapa/casas/7800/6133')).json()).e.length);
});
