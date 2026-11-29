// Testes dos fluxos principais, contra a aplicação a correr numa porta livre. Correr com: npm test
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { app } from '../src/app.js';
import { addDays, today } from '../src/utils/dates.js';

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
const client = async () => (await login('cliente@cume.exemplo', 'cume-cliente-2026')).data.accessToken;
const staff = async () => (await login('equipa@cume.exemplo', 'cume-equipa-2026')).data.accessToken;
const person = (name, birth = '1990-05-10', experience = 'trilhos') => ({ name, birth, experience, emergency: '+351 910 000 111' });
const openOf = async (slug, minFree = 2) => (await call(`/api/saidas?expedicao=${slug}`)).data.departures.find((d) => d.bookable && d.free >= minFree);

test('páginas públicas com SEO, JSON-LD e cabeçalhos de segurança', async () => {
  for (const path of ['/', '/expedicoes', '/expedicoes/pico-acores', '/expedicoes/mont-blanc', '/calendario', '/guias', '/preparacao']) {
    const r = await call(path);
    assert.equal(r.status, 200, path);
    assert.match(r.data, /<link rel="canonical"/, path);
    assert.match(r.data, /application\/ld\+json/, path);
    assert.match(r.headers.get('content-security-policy'), /script-src 'self'/);
  }
  assert.match((await call('/')).data, /"@type":"TravelAgency"/);
  assert.match((await call('/expedicoes/grossglockner')).data, /"@type":"TouristTrip"/);
  assert.match((await call('/preparacao')).data, /"@type":"FAQPage"/);
  assert.equal((await call('/expedicoes/everest')).status, 404);
  assert.match((await call('/sitemap.xml')).data, /\/expedicoes\/gran-paradiso<\/loc>/);
  assert.match((await call('/robots.txt')).data, /Disallow: \/equipa/);
  assert.equal((await call('/conta')).headers.get('x-robots-tag'), 'noindex, nofollow');
  assert.equal((await call('/reservar?saida=nao-existe')).status, 302);
});

test('reservar com participantes, calcular o total e cancelar', async () => {
  const token = await client();
  const d = await openOf('picos-da-europa');
  assert.ok(d, 'há uma saída aberta');
  assert.equal((await call('/api/reservas', { method: 'POST', body: { departureId: d.id, people: [person('Ana Silva')] } })).status, 401);

  const ok = await call('/api/reservas', { method: 'POST', token, body: { departureId: d.id, people: [person('Ana Silva'), person('João Silva')], rental: 1, singleRoom: 0 } });
  assert.equal(ok.status, 201);
  const b = ok.data.booking;
  assert.match(b.code, /^CM-[A-Z2-9]{4}$/);
  assert.equal(b.total, 2 * 690 + 90);
  assert.equal(b.deposit, Math.round(b.total * 0.3));
  assert.equal(b.status, 'pendente');
  const after = (await call(`/api/saidas/${d.id}`)).data.departure;
  assert.equal(after.taken, d.taken + 2);

  // lista de preparação
  const lista = await call(`/api/reservas/${b.id}/lista`, { method: 'PATCH', token, body: { seguro: true } });
  assert.equal(lista.data.booking.checklist.seguro, true);

  const c = await call(`/api/reservas/${b.id}/cancelar`, { method: 'POST', token });
  assert.equal(c.status, 200);
  assert.equal(c.data.booking.status, 'cancelada');
  assert.equal((await call(`/api/saidas/${d.id}`)).data.departure.taken, d.taken);
});

test('regras dos participantes: idade, experiência e lugares', async () => {
  const token = await client();
  const gp = await openOf('gran-paradiso', 1);
  const young = await call('/api/reservas', { method: 'POST', token, body: { departureId: gp.id, people: [person('Miúdo', addDays(today(), -365 * 15))] } });
  assert.equal(young.status, 400);
  assert.match(young.data.details[0].message, /18 anos/);

  const mb = await openOf('mont-blanc', 1);
  const novice = await call('/api/reservas', { method: 'POST', token, body: { departureId: mb.id, people: [person('Sem glaciar', '1985-01-01', 'trilhos')] } });
  assert.equal(novice.status, 400);
  assert.match(novice.data.details[0].message, /glaciar/);

  const bad = await call('/api/reservas', { method: 'POST', token, body: { departureId: gp.id, people: [{ name: 'X', birth: 'ontem', experience: 'muita', emergency: 'abc' }] } });
  assert.equal(bad.status, 400);
  assert.ok(bad.data.details.length >= 3);

  const tooMany = await call('/api/reservas', { method: 'POST', token, body: { departureId: gp.id, people: Array.from({ length: 5 }, (_, i) => person(`P${i}`)) } });
  assert.equal(tooMany.status, 400);
});

test('só clientes reservam e só a equipa abre o painel', async () => {
  const d = await openOf('pico-acores', 1);
  assert.equal((await call('/api/reservas', { method: 'POST', token: await staff(), body: { departureId: d.id, people: [person('Equipa')] } })).status, 403);
  assert.equal((await call('/api/equipa/resumo', { token: await client() })).status, 403);
  assert.equal((await call('/api/equipa/resumo')).status, 401);
  assert.equal((await login('equipa@cume.exemplo', 'errada-errada')).status, 401);
});

test('equipa: pagamento, condições, nova saída e cancelamento com devolução', async () => {
  const st = await staff();
  const token = await client();
  const d = await openOf('grossglockner', 1);
  const b = (await call('/api/reservas', { method: 'POST', token, body: { departureId: d.id, people: [person('Rita Teste')] } })).data.booking;

  const pay = await call(`/api/equipa/reservas/${b.id}/pagamento`, { method: 'PATCH', token: st, body: { paid: 'sinal' } });
  assert.equal(pay.data.booking.status, 'confirmada');

  const cond = await call(`/api/equipa/saidas/${d.id}/condicoes`, { method: 'PUT', token: st, body: { condition: 'vigiar', note: 'Neve fresca na aresta' } });
  assert.equal(cond.data.departure.conditionLabel, 'A vigiar o tempo');

  const det = await call(`/api/equipa/saidas/${d.id}`, { token: st });
  assert.ok(det.data.bookings.some((x) => x.id === b.id && x.owner === 'Leonor Matos'));

  // nova saída: não pode ser já amanhã nem com um guia ocupado
  assert.equal((await call('/api/equipa/saidas', { method: 'POST', token: st, body: { slug: 'pico-acores', start: addDays(today(), 3), guideId: 'g-miguel' } })).status, 400);
  const start = addDays(today(), 300);
  const created = await call('/api/equipa/saidas', { method: 'POST', token: st, body: { slug: 'pico-acores', start, guideId: 'g-ines' } });
  assert.equal(created.status, 201);
  assert.equal((await call('/api/equipa/saidas', { method: 'POST', token: st, body: { slug: 'picos-da-europa', start: addDays(start, 1), guideId: 'g-ines' } })).status, 409);

  const cancel = await call(`/api/equipa/saidas/${d.id}/cancelar`, { method: 'POST', token: st, body: { reason: 'Risco de avalanche' } });
  assert.equal(cancel.status, 200);
  assert.ok(cancel.data.affected >= 1);
  const mine = (await call('/api/reservas/minhas', { token })).data.bookings.find((x) => x.id === b.id);
  assert.equal(mine.status, 'cancelada');
  assert.equal(mine.refund, Math.round(b.total * 0.3));
  assert.equal((await call('/api/reservas', { method: 'POST', token, body: { departureId: d.id, people: [person('Outra')] } })).status, 409);
});

test('criar conta e rodar o refresh token', async () => {
  const email = `teste${Date.now()}@exemplo.pt`;
  const reg = await call('/api/auth/registar', { method: 'POST', body: { name: 'Teste Silva', email, password: 'palavra-passe-longa', startedAt: Date.now() - 5000 } });
  assert.equal(reg.status, 201);
  assert.equal(reg.data.user.role, 'cliente');
  const r1 = await call('/api/auth/refresh', { method: 'POST', cookie: reg.cookie });
  assert.equal(r1.status, 200);
  assert.equal((await call('/api/auth/refresh', { method: 'POST', cookie: reg.cookie })).status, 401);
});
