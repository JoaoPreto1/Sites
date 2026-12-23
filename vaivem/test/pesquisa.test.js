import test from 'node:test';
import assert from 'node:assert/strict';
import { pesquisar, ficha, doGrupo } from '../src/services/mapa.service.js';
import { missas, fichaHtml } from '../src/views/pagina.js';
import { doDia } from '../public/js/aberto.js';

const primeiro = (q, perto) => pesquisar(q, 12, perto).resultados.find((r) => r.classe !== 'grupo');
test('encontra pelas siglas e pelos nomes que as pessoas usam', () => {
  for (const [q, nome] of [['fpceup', /^Faculdade de Psicologia e Ciências da Educação/], ['feup', /^Faculdade de Engenharia/], ['isep', /^Instituto Superior de Engenharia/], ['fep', /^Faculdade de Economia/], ['igreja do marques', /^Igreja de Nossa Senhora da Conceição/]]) assert.match(primeiro(q).nome, nome, q);
});
test('sugere enquanto se escreve', () => {
  for (const [q, g] of [['igre', 'igrejas'], ['univ', 'universidades'], ['shop', 'shoppings'], ['loja', 'lojas'], ['farm', 'farmacias']]) assert.equal(pesquisar(q).resultados[0].id, g, q);
  assert.equal(primeiro('rua santa cat').nome, 'Rua de Santa Catarina');
  assert.equal(primeiro('rua').classe, 'rua');
});
test('uma marca com muitas lojas mostra primeiro a que está mais perto', () => {
  const d = (r, c) => Math.hypot(r.centro[0] - c[0], r.centro[1] - c[1]), baixa = [-8.61, 41.148], foz = [-8.67, 41.157];
  assert.ok(d(primeiro('pingo doce', baixa), baixa) < d(primeiro('pingo doce', foz), baixa));
});
test('uma pesquisa demora pouco', () => { pesquisar('aquecer'); const t = performance.now(); for (const q of ['univercidade', 'restaurante japones', 'rua do almada']) pesquisar(q); assert.ok(performance.now() - t < 400); });
test('as fichas trazem o que se sabe', () => {
  const f = ficha('lugar', primeiro('igreja do marques').id), h = fichaHtml(f);
  assert.match(h, /href="tel:\+351225072190"/); assert.match(h, /Missas e celebrações/); assert.match(h, /Praça do Marquês de Pombal, 111/);
  assert.deepEqual(missas('Mo-Fr 08:00,19:15; Su 11:00'), [['Segunda a sexta', '08:00, 19:15'], ['Domingo', '11:00']]);
  assert.deepEqual(missas('quando calha'), []);
});
test('nenhum endereço de página é perigoso', () => { for (const g of ['lojas', 'restaurantes', 'igrejas']) for (const { id } of doGrupo(g).slice(0, 400)) { const s = ficha('lugar', id).site; if (s) assert.match(s, /^https?:\/\//); } });
test('horários com vírgulas e notas', () => {
  const seg = new Date(Date.UTC(2026, 1, 2));
  assert.deepEqual(doDia('Mo-Fr 08:30-12:00, Mo-Fr 13:00-15:00; Sa,Su,PH off', seg), [[510, 720], [780, 900]]);
  assert.deepEqual(doDia('Mo-Su 10:00-23:00; PH -1 day 10:00-22:00', seg), [[600, 1380]]);
});
