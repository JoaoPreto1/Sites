import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { app } from '../src/app.js';
import { PONTOS } from '../src/data/pontos.js';
import { SITES } from '../src/data/sites.js';
import { mensagens } from '../src/repositories/index.js';

let base;
let server;
before(async () => {
  server = app.listen(0);
  await new Promise((r) => server.once('listening', r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

async function pedir(path, { method = 'GET', body, token, cookie } = {}) {
  const res = await fetch(base + path, { method, redirect: 'manual', headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }), ...(cookie && { Cookie: cookie }) }, body: body && JSON.stringify(body) });
  const texto = await res.text();
  let dados;
  try { dados = JSON.parse(texto); } catch { dados = texto; }
  return { status: res.status, dados, res };
}
const entrar = async () => (await pedir('/api/auth/login', { method: 'POST', body: { email: 'dono@margem.exemplo', password: 'margem-demo-2026' } })).dados.accessToken;
const humano = () => ({ startedAt: Date.now() - 5000 });

test('todas as páginas abrem, com título, descrição e um só h1', async () => {
  for (const p of ['/', '/sites', '/creditos', '/privacidade', '/entrar', '/atelier', ...PONTOS.map((x) => `/descobrir/${x.id}`)]) {
    const { status, dados } = await pedir(p);
    assert.equal(status, 200, p);
    assert.match(dados, /<title>[^<]{8,}<\/title>/, p);
    assert.match(dados, /<meta name="description" content="[^"]{20,}"/, p);
    assert.equal(dados.match(/<h1/g).length, 1, p);
  }
  assert.equal((await pedir('/descobrir/nada')).status, 404);
  assert.match((await pedir('/sitemap.xml')).dados, /descobrir\/galeria/);
  assert.match((await pedir('/robots.txt')).dados, /Disallow: \/atelier/);
});

test('todos os sites têm imagem nos dois tamanhos', async () => {
  for (const s of SITES) for (const w of [480, 960]) assert.equal((await fetch(`${base}/img/sites/${s.slug}-${w}.webp`)).status, 200, s.slug);
});

test('uma mensagem só aparece no livro depois de aprovada', async () => {
  const texto = 'Vim ver o lago <b>hoje</b>.';
  const r = await pedir('/api/livro', { method: 'POST', body: { nome: 'Ana', texto, ...humano() } });
  assert.equal(r.status, 201, JSON.stringify(r.dados));
  const noLivro = async () => (await pedir('/api/livro')).dados.mensagens.some((m) => m.texto === texto);
  assert.equal(await noLivro(), false);
  const token = await entrar();
  const m = (await pedir('/api/atelier', { token })).dados.mensagens.find((x) => x.texto === texto);
  assert.equal((await pedir(`/api/atelier/mensagens/${m.id}`, { method: 'PATCH', token, body: { estado: 'publicada' } })).status, 200);
  assert.equal(await noLivro(), true);
  assert.match((await pedir('/descobrir/cais')).dados, /&lt;b&gt;hoje/);
  assert.equal((await pedir(`/api/atelier/mensagens/${m.id}`, { method: 'DELETE', token })).status, 204);
  assert.equal(await noLivro(), false);
});

test('o livro público não mostra mensagens por aprovar nem o estado', async () => {
  const { mensagens: lista } = (await pedir('/api/livro')).dados;
  assert.ok(lista.length && lista.every((m) => !('estado' in m)));
  assert.ok(!lista.some((m) => m.nome === 'Rita'));
});

test('recusa robôs e mensagens inválidas', async () => {
  const antes = (await mensagens.findAll()).length;
  for (const mau of [{ nome: 'Bot', texto: 'compra já isto', startedAt: Date.now() }, { nome: 'Bot', texto: 'compra já isto', website: 'x', ...humano() }, { nome: 'A', texto: 'olá', ...humano() }, { nome: 'Ana', texto: 'x'.repeat(181), ...humano() }]) {
    assert.ok((await pedir('/api/livro', { method: 'POST', body: mau })).status >= 400);
  }
  assert.equal((await mensagens.findAll()).length, antes);
});

test('só o dono troca a ordem dos quadros, e só com os quadros da sala', async () => {
  const obras = ['folego', 'rotacao', 'arriba'];
  assert.equal((await pedir('/api/atelier')).status, 401);
  assert.equal((await pedir('/api/atelier/paredes', { method: 'PATCH', body: { sala: 'cubo', obras } })).status, 401);
  const token = await entrar();
  assert.equal((await pedir('/api/atelier/paredes', { method: 'PATCH', token, body: { sala: 'cubo', obras } })).status, 200);
  assert.deepEqual((await pedir('/api/paredes')).dados.paredes.cubo, obras);
  for (const mau of [['folego', 'folego', 'arriba'], ['folego'], ['x', 'y', 'z']]) assert.ok((await pedir('/api/atelier/paredes', { method: 'PATCH', token, body: { sala: 'cubo', obras: mau } })).status >= 400);
  assert.ok((await pedir('/api/atelier/paredes', { method: 'PATCH', token, body: { sala: 'cave', obras: [] } })).status >= 400);
});

test('cada refresh token só serve uma vez', async () => {
  const r = await pedir('/api/auth/login', { method: 'POST', body: { email: 'dono@margem.exemplo', password: 'margem-demo-2026' } });
  const cookie = r.res.headers.get('set-cookie').split(';')[0];
  assert.match(r.res.headers.get('set-cookie'), /HttpOnly/);
  assert.equal((await pedir('/api/auth/refresh', { method: 'POST', cookie })).status, 200);
  assert.equal((await pedir('/api/auth/refresh', { method: 'POST', cookie })).status, 401);
  assert.equal((await pedir('/api/auth/login', { method: 'POST', body: { email: 'dono@margem.exemplo', password: 'errada' } })).status, 401);
});
