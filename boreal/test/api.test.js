import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { app } from '../src/app.js';
import { PONTOS } from '../src/data/pontos.js';
import { lanternas } from '../src/repositories/index.js';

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
const entrar = async (email) => (await pedir('/api/auth/login', { method: 'POST', body: { email, password: 'boreal-demo-2026' } })).dados.accessToken;
const humano = () => ({ startedAt: Date.now() - 5000 });

test('todas as páginas públicas abrem, com título, descrição e um só h1', async () => {
  for (const p of ['/', '/creditos', '/privacidade', '/entrar', '/criar-conta', '/caderno', '/guarda', ...PONTOS.map((x) => `/descobrir/${x.id}`)]) {
    const { status, dados } = await pedir(p);
    assert.equal(status, 200, p);
    assert.match(dados, /<title>[^<]{8,}<\/title>/, p);
    assert.match(dados, /<meta name="description" content="[^"]{20,}"/, p);
    assert.equal(dados.match(/<h1/g).length, 1, p);
  }
  assert.equal((await pedir('/descobrir/nada')).status, 404);
  assert.match((await pedir('/sitemap.xml')).dados, /descobrir\/aurora/);
  assert.match((await pedir('/robots.txt')).dados, /Disallow: \/guarda/);
});

test('uma lanterna nova só aparece depois de aprovada', async () => {
  const r = await pedir('/api/lanternas', { method: 'POST', body: { nome: 'Ana', texto: 'Cheguei com frio.', ...humano() } });
  assert.equal(r.status, 201);
  const ver = async () => (await pedir('/api/lanternas')).dados.lanternas.some((l) => l.id === r.dados.lanterna.id);
  assert.equal(await ver(), false);
  const token = await entrar('guarda@boreal.exemplo');
  const m = await pedir(`/api/guarda/lanternas/${r.dados.lanterna.id}`, { method: 'PATCH', token, body: { estado: 'acesa' } });
  assert.equal(m.status, 200, JSON.stringify(m.dados));
  assert.equal(await ver(), true);
  assert.equal((await pedir(`/api/guarda/lanternas/${r.dados.lanterna.id}`, { method: 'DELETE', token })).status, 204);
  assert.equal(await ver(), false);
});

test('recusa robôs, mensagens inválidas e código nas mensagens', async () => {
  const antes = (await lanternas.findAll()).length;
  assert.equal((await pedir('/api/lanternas', { method: 'POST', body: { nome: 'Bot', texto: 'compra já', startedAt: Date.now() } })).status, 400);
  assert.equal((await pedir('/api/lanternas', { method: 'POST', body: { nome: 'Bot', texto: 'compra já', website: 'x', ...humano() } })).status, 400);
  const curta = await pedir('/api/lanternas', { method: 'POST', body: { nome: 'A', texto: 'x', ...humano() } });
  assert.ok([400, 422].includes(curta.status));
  assert.ok(curta.dados.details.length >= 1);
  assert.equal((await lanternas.findAll()).length, antes);
});

test('o painel da guarda é só para a guarda', async () => {
  assert.equal((await pedir('/api/guarda/lanternas')).status, 401);
  assert.equal((await pedir('/api/guarda/lanternas', { token: await entrar('marta@boreal.exemplo') })).status, 403);
  assert.equal((await pedir('/api/guarda/lanternas', { token: await entrar('guarda@boreal.exemplo') })).status, 200);
});

test('conta nova: caderno, notas e sítios visitados são só dela', async () => {
  const r = await pedir('/api/auth/registar', { method: 'POST', body: { name: 'Nuno', email: 'nuno@teste.exemplo', password: 'uma-frase-comprida', ...humano() } });
  assert.equal(r.status, 201, JSON.stringify(r.dados));
  assert.equal(r.dados.user.passwordHash, undefined);
  const token = r.dados.accessToken;
  assert.deepEqual((await pedir('/api/caderno', { token })).dados, { vistos: [], notas: [] });
  assert.deepEqual((await pedir('/api/caderno/vistos', { method: 'POST', token, body: { vistos: ['lago', 'lago'] } })).dados.vistos, ['lago']);
  assert.ok((await pedir('/api/caderno/vistos', { method: 'POST', token, body: { vistos: ['marte'] } })).status >= 400);
  const nota = (await pedir('/api/caderno/notas', { method: 'POST', token, body: { pontoId: 'lago', texto: 'Parece um laser.' } })).dados.nota;
  const outra = await entrar('marta@boreal.exemplo');
  assert.equal((await pedir(`/api/caderno/notas/${nota.id}`, { method: 'DELETE', token: outra })).status, 404);
  assert.equal((await pedir(`/api/caderno/notas/${nota.id}`, { method: 'DELETE', token })).status, 204);
  assert.equal((await pedir('/api/auth/registar', { method: 'POST', body: { name: 'Nuno', email: 'nuno@teste.exemplo', password: 'uma-frase-comprida', ...humano() } })).status, 409);
});

test('cada refresh token só serve uma vez', async () => {
  const r = await pedir('/api/auth/login', { method: 'POST', body: { email: 'marta@boreal.exemplo', password: 'boreal-demo-2026' } });
  const cookie = r.res.headers.get('set-cookie').split(';')[0];
  assert.match(r.res.headers.get('set-cookie'), /HttpOnly/);
  assert.equal((await pedir('/api/auth/refresh', { method: 'POST', cookie })).status, 200);
  assert.equal((await pedir('/api/auth/refresh', { method: 'POST', cookie })).status, 401);
  assert.equal((await pedir('/api/auth/login', { method: 'POST', body: { email: 'marta@boreal.exemplo', password: 'errada' } })).status, 401);
});
