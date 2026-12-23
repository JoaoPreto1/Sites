import test from 'node:test';
import assert from 'node:assert/strict';
import { pesquisar, ficha, ruaMaisPerto, doGrupo } from '../src/services/mapa.service.js';
import { app } from '../src/app.js';

const nomes = (q) => pesquisar(q).resultados.map((r) => r.nome);

test('encontra ruas sem acentos e com abreviaturas', () => {
  assert.equal(nomes('av boavista')[0], 'Avenida da Boavista');
  assert.equal(nomes('r. sta catarina')[0], 'Rua de Santa Catarina');
  assert.ok(nomes('clerigos').includes('Torre dos Clérigos'));
});
test('perdoa erros de escrita', () => assert.ok(nomes('boavsta').includes('Avenida da Boavista')));
test('com um número que não existe mostra a rua e avisa', () => {
  const r = pesquisar('rua das flores 9999');
  assert.equal(r.resultados[0].nome, 'Rua das Flores');
  assert.equal(r.porta, true);
});
test('não inventa resultados', () => assert.deepEqual(nomes('xyzxyz'), []));
test('cada resultado abre uma ficha', () => {
  for (const q of ['aliados', 'foz', 'bolhao', 'sao bento']) for (const r of pesquisar(q).resultados.filter((x) => x.classe === 'rua' || x.classe === 'lugar')) assert.equal(ficha(r.classe, r.id).nome, r.nome);
});
test('as duas faixas de uma avenida contam uma vez', () => {
  const m = ficha('rua', 'avenida-da-boavista').metros;
  assert.ok(m > 4700 && m < 6500, `${m} m`);
});
test('um toque na Rua de Cedofeita dá essa rua', () => {
  const [l] = ficha('rua', 'rua-de-cedofeita').linhas;
  assert.equal(ruaMaisPerto(l[l.length >> 1]).nome, 'Rua de Cedofeita');
  assert.equal(ruaMaisPerto([-8.76, 41.1]), null);
});
test('o elétrico não aparece como metro', () => assert.ok(!doGrupo('metro').some((e) => e.nome === 'Ponte da Arrábida')));
test('páginas e pedidos', async (t) => {
  const s = app.listen(0);
  t.after(() => s.close());
  const u = `http://localhost:${s.address().port}`;
  const st = async (c) => (await fetch(u + c)).status;
  assert.equal(await st('/'), 200);
  assert.match(await (await fetch(`${u}/rua/rua-das-flores`)).text(), /<h2[^>]*>Rua das Flores/);
  assert.equal(await st('/rua/nao-existe'), 404);
  assert.equal(await st('/api/pesquisa?q=a'), 400);
  assert.equal(await st('/api/perto?lng=2&lat=48'), 400);
  assert.equal(await st('/api/grupos/outro'), 400);
  assert.equal(await st('/sitemap.xml'), 200);
});
