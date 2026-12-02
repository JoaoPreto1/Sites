// Testes dos fluxos principais, contra a aplicação a correr numa porta livre. Correr com: npm test
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { app } from '../src/app.js';
import { bookableDays } from '../src/services/atelier.service.js';

let server;
let base;
before(async () => {
  server = app.listen(0);
  await new Promise((r) => server.once('listening', r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

async function call(path, { method = 'GET', body, token, cookie } = {}) {
  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;
  if (cookie) headers.Cookie = cookie;
  const res = await fetch(base + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body), redirect: 'manual' });
  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    data = text;
  }
  return { status: res.status, data, cookie: res.headers.get('set-cookie')?.split(';')[0], headers: res.headers };
}
const login = (email, password) => call('/api/auth/login', { method: 'POST', body: { email, password } });
const client = async () => (await login('cliente@linha.exemplo', 'linha-cliente-2026')).data.accessToken;
const staff = async () => (await login('atelier@linha.exemplo', 'linha-atelier-2026')).data.accessToken;

test('páginas públicas com SEO, JSON-LD e cabeçalhos de segurança', async () => {
  for (const path of ['/', '/tecidos', '/tecidos/risca-carvao', '/desenhar', '/marcar', '/como-funciona']) {
    const r = await call(path);
    assert.equal(r.status, 200, path);
    assert.match(r.data, /<link rel="canonical"/, path);
    assert.match(r.data, /application\/ld\+json/, path);
    assert.match(r.headers.get('content-security-policy'), /script-src 'self'/);
  }
  assert.match((await call('/')).data, /"@type":"ClothingStore"/);
  assert.match((await call('/tecidos/tweed-tabaco')).data, /"@type":"Product"/);
  assert.match((await call('/como-funciona')).data, /"@type":"FAQPage"/);
  assert.match((await call('/tecidos?padrao=risca')).data, /1 tecido</);
  assert.equal((await call('/tecidos/seda-crua')).status, 404);
  assert.match((await call('/sitemap.xml')).data, /\/tecidos\/linho-cru<\/loc>/);
  assert.match((await call('/robots.txt')).data, /Disallow: \/atelier/);
  assert.equal((await call('/conta')).headers.get('x-robots-tag'), 'noindex, nofollow');
});

test('orçamento soma o tecido e as opções, e as calças ignoram opções de casaco', async () => {
  const q = (await call('/api/orcamento', { method: 'POST', body: { garment: 'fato', fabric: 'seda-noite', options: { lapela: 'xaile', botoes: 'trespassado' } } })).data.quote;
  assert.equal(q.total, 1150 + 420 + 60 + 90);
  assert.equal(q.deposit, Math.round(q.total * 0.4));
  const c = (await call('/api/orcamento', { method: 'POST', body: { garment: 'calcas', fabric: 'la-fria-marinho', options: { lapela: 'xaile' } } })).data.quote;
  assert.equal(c.total, 340);
  assert.deepEqual(c.options, {});
  assert.equal((await call('/api/orcamento', { method: 'POST', body: { garment: 'kilt', fabric: 'la-fria-marinho' } })).status, 400);
});

test('encomendar gasta metros e recusa quando o tecido não chega', async () => {
  const token = await client();
  const body = { garment: 'casaco', fabric: 'tweed-tabaco', options: { bolsos: 'peito' } };
  assert.equal((await call('/api/encomendas', { method: 'POST', body })).status, 401);
  const before = (await call('/api/tecidos')).data.fabrics.find((f) => f.slug === 'tweed-tabaco').metres;
  const r = await call('/api/encomendas', { method: 'POST', token, body });
  assert.equal(r.status, 201);
  assert.equal(r.data.order.stageLabel, 'Medidas tiradas');
  assert.equal(r.data.order.price, 790 + 180 + 30);
  const after = (await call('/api/tecidos')).data.fabrics.find((f) => f.slug === 'tweed-tabaco').metres;
  assert.equal(Math.round((before - after) * 10) / 10, 2);
  // Flanela verde-garrafa: 3,1 m não chegam para um três peças (3,8 m)
  const short = await call('/api/encomendas', { method: 'POST', token, body: { garment: 'fato-colete', fabric: 'verde-garrafa' } });
  assert.equal(short.status, 409);
  assert.ok((await call('/api/encomendas', { token })).data.orders.some((o) => o.id === r.data.order.id));
});

test('marcar uma prova, não deixar marcar a mesma hora duas vezes e desmarcar', async () => {
  const token = await client();
  const day = bookableDays(21)[5];
  const { slots } = (await call(`/api/horas?data=${day}&tipo=prova`)).data;
  assert.ok(slots.length > 0);
  // Prova sem encomenda é recusada
  assert.equal((await call('/api/marcacoes', { method: 'POST', token, body: { type: 'prova', date: day, time: slots[0].time } })).status, 400);
  const first = await call('/api/marcacoes', { method: 'POST', token, body: { type: 'prova', date: day, time: '15:00', tailorId: 't-teresa', orderId: 'o-2041' } });
  assert.equal(first.status, 201);
  assert.equal(first.data.appointment.tailorName, 'Teresa Varela');
  // A mesma hora com a Teresa passa para o Vasco; à terceira já não há ninguém
  const second = await call('/api/marcacoes', { method: 'POST', token, body: { type: 'prova', date: day, time: '15:00', tailorId: 't-teresa', orderId: 'o-2041' } });
  assert.equal(second.data.appointment.tailorId, 't-vasco');
  assert.equal((await call('/api/marcacoes', { method: 'POST', token, body: { type: 'prova', date: day, time: '15:00', orderId: 'o-2041' } })).status, 409);
  // Levantar uma peça que ainda não está pronta é recusado
  assert.equal((await call('/api/marcacoes', { method: 'POST', token, body: { type: 'entrega', date: day, time: '11:00', orderId: 'o-2041' } })).status, 409);
  const off = await call(`/api/marcacoes/${first.data.appointment.id}/desmarcar`, { method: 'POST', token });
  assert.equal(off.data.appointment.status, 'cancelada');
  assert.equal((await call(`/api/marcacoes/${first.data.appointment.id}/desmarcar`, { method: 'POST', token })).status, 409);
});

test('medidas: guardar e validar os limites', async () => {
  const token = await client();
  const ok = await call('/api/medidas', { method: 'PUT', token, body: { peito: 104, manga: 64.5 } });
  assert.equal(ok.status, 200);
  assert.equal(ok.data.measures.peito, 104);
  assert.equal(ok.data.measures.cintura, 88);
  const bad = await call('/api/medidas', { method: 'PUT', token, body: { manga: 120 } });
  assert.equal(bad.status, 400);
  assert.equal(bad.data.details[0].field, 'manga');
});

test('painel do atelier: só para o atelier, muda a fase, o pagamento e os metros', async () => {
  assert.equal((await call('/api/atelier/resumo', { token: await client() })).status, 403);
  const token = await staff();
  const d = (await call('/api/atelier/resumo', { token })).data;
  assert.ok(d.agenda.length > 0, 'abre num dia com marcações');
  assert.ok(d.lowStock.some((f) => f.slug === 'verde-garrafa'));
  const stage = await call('/api/atelier/encomendas/o-2052/fase', { method: 'PATCH', token, body: { stage: 1 } });
  assert.equal(stage.data.order.stageLabel, 'Molde e corte');
  assert.equal((await call('/api/atelier/encomendas/o-2052/fase', { method: 'PATCH', token, body: { stage: 9 } })).status, 400);
  assert.equal((await call('/api/atelier/encomendas/o-2052/pagamento', { method: 'PATCH', token, body: { paid: 'total' } })).data.order.paid, 'total');
  assert.equal((await call('/api/atelier/tecidos/verde-garrafa', { method: 'PATCH', token, body: { metres: 40 } })).data.stock.metres, 40);
  assert.ok(!(await call('/api/atelier/resumo', { token })).data.lowStock.some((f) => f.slug === 'verde-garrafa'));
});

test('criar conta e rodar o refresh token', async () => {
  const email = `teste${Date.now()}@exemplo.pt`;
  const reg = await call('/api/auth/registar', { method: 'POST', body: { name: 'Teste Silva', email, password: 'palavra-passe-longa', startedAt: Date.now() - 5000 } });
  assert.equal(reg.status, 201);
  assert.ok(reg.cookie);
  const r1 = await call('/api/auth/refresh', { method: 'POST', cookie: reg.cookie });
  assert.equal(r1.status, 200);
  // O cookie antigo já não serve: foi rodado
  assert.equal((await call('/api/auth/refresh', { method: 'POST', cookie: reg.cookie })).status, 401);
  assert.equal((await call('/api/auth/registar', { method: 'POST', body: { name: 'X', email: 'mau', password: 'curta', startedAt: Date.now() - 5000 } })).status, 400);
});
