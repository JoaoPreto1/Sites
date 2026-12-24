import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { app } from '../src/app.js';
import { PONTOS } from '../src/data/pontos.js';
import { SITES } from '../src/data/sites.js';
import { bilhetes } from '../src/repositories/index.js';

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
const entrar = async () => (await pedir('/api/auth/login', { method: 'POST', body: { email: 'dono@tampo.exemplo', password: 'tampo-demo-2026' } })).dados.accessToken;
const humano = () => ({ startedAt: Date.now() - 5000 });

test('todas as páginas abrem, com título, descrição e um só h1', async () => {
  for (const p of ['/', '/sites', '/creditos', '/privacidade', '/entrar', '/gaveta', ...PONTOS.map((x) => `/descobrir/${x.id}`)]) {
    const { status, dados } = await pedir(p);
    assert.equal(status, 200, p);
    assert.match(dados, /<title>[^<]{8,}<\/title>/, p);
    assert.match(dados, /<meta name="description" content="[^"]{20,}"/, p);
    assert.equal(dados.match(/<h1/g).length, 1, p);
  }
  assert.equal((await pedir('/descobrir/nada')).status, 404);
  assert.match((await pedir('/sitemap.xml')).dados, /descobrir\/tabuleiro/);
  assert.match((await pedir('/robots.txt')).dados, /Disallow: \/gaveta/);
});

test('todos os sites têm imagem nos dois tamanhos', async () => {
  for (const s of SITES) for (const w of [480, 960]) assert.equal((await fetch(`${base}/img/sites/${s.slug}-${w}.webp`)).status, 200, s.slug);
});

test('um bilhete chega à gaveta, marca-se como lido e apaga-se', async () => {
  const r = await pedir('/api/bilhetes', { method: 'POST', body: { nome: 'Ana', email: '', texto: 'Gostei muito do pato.', ...humano() } });
  assert.equal(r.status, 201, JSON.stringify(r.dados));
  assert.deepEqual(r.dados, { ok: true });
  const token = await entrar();
  const b = (await pedir('/api/gaveta', { token })).dados.bilhetes[0];
  assert.equal(b.texto, 'Gostei muito do pato.');
  assert.equal((await pedir(`/api/gaveta/bilhetes/${b.id}`, { method: 'PATCH', token, body: { estado: 'lido' } })).dados.bilhete.estado, 'lido');
  assert.equal((await pedir(`/api/gaveta/bilhetes/${b.id}`, { method: 'DELETE', token })).status, 204);
  assert.equal((await pedir(`/api/gaveta/bilhetes/${b.id}`, { method: 'DELETE', token })).status, 404);
});

test('recusa robôs e bilhetes inválidos', async () => {
  const antes = (await bilhetes.findAll()).length;
  for (const mau of [{ nome: 'Bot', texto: 'compra já isto', startedAt: Date.now() }, { nome: 'Bot', texto: 'compra já isto', website: 'x', ...humano() }, { nome: 'A', texto: 'x', ...humano() }, { nome: 'Ana', texto: 'Olá a todos', email: 'isto-não-é', ...humano() }]) {
    assert.ok((await pedir('/api/bilhetes', { method: 'POST', body: mau })).status >= 400);
  }
  assert.equal((await bilhetes.findAll()).length, antes);
});

test('só o dono abre a gaveta e troca o ecrã do computador', async () => {
  assert.equal((await pedir('/api/gaveta')).status, 401);
  assert.equal((await pedir('/api/gaveta/ecra', { method: 'PATCH', body: { ecra: 'roque' } })).status, 401);
  const token = await entrar();
  assert.equal((await pedir('/api/gaveta/ecra', { method: 'PATCH', token, body: { ecra: 'roque' } })).status, 200);
  assert.equal((await pedir('/api/ecra')).dados.ecra, 'roque');
  assert.ok((await pedir('/api/gaveta/ecra', { method: 'PATCH', token, body: { ecra: 'outro' } })).status >= 400);
});

test('cada refresh token só serve uma vez', async () => {
  const r = await pedir('/api/auth/login', { method: 'POST', body: { email: 'dono@tampo.exemplo', password: 'tampo-demo-2026' } });
  const cookie = r.res.headers.get('set-cookie').split(';')[0];
  assert.match(r.res.headers.get('set-cookie'), /HttpOnly/);
  assert.equal((await pedir('/api/auth/refresh', { method: 'POST', cookie })).status, 200);
  assert.equal((await pedir('/api/auth/refresh', { method: 'POST', cookie })).status, 401);
  assert.equal((await pedir('/api/auth/login', { method: 'POST', body: { email: 'dono@tampo.exemplo', password: 'errada' } })).status, 401);
});
