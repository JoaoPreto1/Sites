import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { app } from '../src/app.js';
import { repositorio } from '../src/data/projetos.js';
import { zonas } from '../src/data/zonas.js';

let servidor, base;
before(async () => { servidor = app.listen(0); await new Promise((r) => servidor.once('listening', r)); base = `http://localhost:${servidor.address().port}`; });
after(() => servidor.close());
const abrir = async (caminho, opcoes) => { const r = await fetch(base + caminho, opcoes); return { r, t: await r.text() }; };

test('o início traz as zonas e a lista traz todos os projetos', async () => {
  const { r, t } = await abrir('/');
  assert.equal(r.status, 200);
  for (const z of zonas) assert.ok(t.includes(`<strong>${repositorio.findByZona(z.id)[0].nome}</strong>`), z.area);
  const lista = (await abrir('/projetos')).t;
  for (const p of repositorio.findAll()) assert.ok(lista.includes(`href="/projetos/${p.slug}"`), p.nome);
  assert.equal(t.match(/<h1/g).length, 1);
});
test('o modo guardado muda a página que sai do servidor', async () => {
  assert.match((await abrir('/', { headers: { cookie: 'modo=vidro' } })).t, /data-modo="vidro"/);
  assert.match((await abrir('/')).t, /data-modo="fios"/);
});
test('um modo inventado é ignorado e não chega ao HTML', async () => {
  const { r, t } = await abrir('/', { headers: { cookie: 'modo="><script>' } });
  assert.equal(r.status, 200);
  assert.match(t, /data-modo="fios"/);
  assert.ok(!t.includes('"><script>'));
});
test('o projeto aberto tem página própria e dados estruturados válidos', async () => {
  const { r, t } = await abrir('/projetos/vaivem');
  assert.equal(r.status, 200);
  assert.equal(JSON.parse(t.match(/ld\+json">(.*?)<\/script>/s)[1])[0].name, 'Vaivém');
});
test('todos os projetos abrem, com as imagens todas e um só título', async () => {
  for (const p of repositorio.findAll()) {
    const { r, t } = await abrir(`/projetos/${p.slug}`);
    assert.equal(r.status, 200, p.slug);
    assert.equal(t.match(/<h1/g).length, 1);
    for (let n = 1; n <= p.legendas.length; n++) for (const l of [960, 1300]) assert.equal((await fetch(`${base}/img/${p.slug}-${n}-${l}.webp`, { method: 'HEAD' })).status, 200, `${p.slug}-${n}-${l}`);
  }
});
test('cada projeto está numa zona que existe e nenhum se repete', () => {
  const todos = repositorio.findAll();
  assert.equal(new Set(todos.map((p) => p.slug)).size, todos.length);
  for (const p of todos) assert.ok(zonas.some((z) => z.id === p.zona), p.slug);
});
test('a página sobre mim abre e não mostra nenhum email', async () => {
  const { r, t } = await abrir('/sobre');
  assert.equal(r.status, 200);
  assert.ok(!/[\w.]+@[\w-]+\.\w/.test(t));
});
test('endereços errados dão 404 e não vão para o Google', async () => {
  for (const c of ['/nada', '/projetos/nao-existe', '/projetos/%3Cscript%3E']) {
    const { r, t } = await abrir(c);
    assert.equal(r.status, 404, c);
    assert.match(t, /noindex/);
  }
  assert.equal((await abrir('/projetos/%E0%A4%A')).r.status, 400);
});
test('o sitemap só tem páginas que abrem', async () => {
  const { t } = await abrir('/sitemap.xml');
  const locais = [...t.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  assert.equal(locais.length, 3 + repositorio.findAll().length);
  for (const l of locais) assert.equal((await abrir(l)).r.status, 200, l);
});
test('as imagens e os ficheiros do cérebro existem', async () => {
  const { t } = await abrir('/');
  const ficheiros = new Set([...t.matchAll(/\/img\/[\w-]+\.\w+/g)].map((m) => m[0]));
  for (const f of ['malha-5', 'malha-6', 'vasos', 'fios']) ficheiros.add(`/dados/${f}.bin`);
  for (const f of ficheiros) assert.equal((await fetch(base + f, { method: 'HEAD' })).status, 200, f);
});
test('não há scripts nem estilos dentro do HTML', async () => {
  const { r, t } = await abrir('/');
  assert.match(r.headers.get('content-security-policy'), /script-src 'self'/);
  assert.ok(!/ style="| onclick=/.test(t));
});
