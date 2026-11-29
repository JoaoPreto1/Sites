// Testes dos fluxos principais, contra a aplicação a correr numa porta livre.
// Correr com: npm test
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { app } from '../src/app.js';
import { addDays, today } from '../src/utils/dates.js';
import { moonOn, nextFullMoon, nextNewMoon } from '../src/utils/moon.js';
import { reservations, sessions } from '../src/repositories/index.js';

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
  let data = null;
  try {
    data = JSON.parse(text);
  } catch {
    data = text;
  }
  return { status: res.status, data, cookie: res.headers.get('set-cookie')?.split(';')[0], headers: res.headers };
}

const login = (email, password) => call('/api/auth/login', { method: 'POST', body: { email, password } });
const visitor = async () => (await login('visitante@zenite.exemplo', 'zenite-visita-2026')).data.accessToken;
const staff = async () => (await login('equipa@zenite.exemplo', 'zenite-equipa-2026')).data.accessToken;

// Uma sessão da cúpula com lugares, daqui a uns dias (para não depender da hora a que o teste corre)
async function futureSession(kind = 'cupula', from = 3) {
  for (let i = from; i < from + 7; i++) {
    const { data } = await call(`/api/sessoes?dia=${addDays(today(), i)}`);
    const s = data.sessions.find((x) => x.kind === kind && x.bookable);
    if (s) return (await call(`/api/sessoes/${s.id}`)).data.session;
  }
  throw new Error('sem sessões');
}

test('páginas públicas com SEO, JSON-LD e cabeçalhos de segurança', async () => {
  for (const path of ['/', '/sessoes', '/sessoes/andromeda', '/sessoes/observacao', '/ceu', '/observatorio', '/escolas', '/visitar']) {
    const r = await call(path);
    assert.equal(r.status, 200, path);
    assert.match(r.data, /<link rel="canonical"/, path);
    assert.match(r.data, /<meta property="og:image"/, path);
    assert.match(r.data, /application\/ld\+json/, path);
    assert.match(r.headers.get('content-security-policy'), /script-src 'self'/);
    assert.doesNotMatch(r.data, /<script>(?!<)/, `${path} sem scripts inline`);
  }
  assert.match((await call('/')).data, /"@type":\["TouristAttraction","LocalBusiness"\]/);
  assert.match((await call('/sessoes/lua')).data, /"@type":"Event"/);
  assert.equal((await call('/sessoes/nao-existe')).status, 404);
  assert.match((await call('/sitemap.xml')).data, /<loc>.*\/sessoes\/andromeda<\/loc>/);
  assert.match((await call('/robots.txt')).data, /Disallow: \/equipa/);
  assert.equal((await call('/conta')).headers.get('x-robots-tag'), 'noindex, nofollow');
  assert.equal((await call('/reservar?sessao=nao-existe')).status, 302);
});

test('a fase da Lua bate certo com datas conhecidas', () => {
  // Lua cheia a 24 de novembro de 2026 e lua nova a 9 de dezembro de 2026
  assert.equal(moonOn('2026-11-24').name, 'Lua cheia');
  assert.ok(moonOn('2026-11-24').illumination >= 99);
  assert.equal(moonOn('2026-12-09').name, 'Lua nova');
  assert.equal(nextNewMoon('2026-11-29'), '2026-12-09');
  assert.ok(['2026-12-23', '2026-12-24'].includes(nextFullMoon('2026-11-29')));
  // Crescente acesa à direita (a crescer), minguante à esquerda
  assert.equal(moonOn('2026-12-14').waxing, true);
  assert.equal(moonOn('2026-12-01').waxing, false);
});

test('reservar lugares, não deixar repetir o mesmo lugar e cancelar', async () => {
  const token = await visitor();
  const s = await futureSession();
  const free = (await call(`/api/sessoes/${s.id}`)).data.session;
  const all = ['C', 'D', 'B'].flatMap((row) => Array.from({ length: 40 }, (_, i) => `${row}${i + 1}`));
  const seats = all.filter((x) => !free.takenSeats.includes(x)).slice(0, 2);

  // Sem sessão não se reserva
  assert.equal((await call('/api/reservas', { method: 'POST', body: { sessionId: s.id, seats, tickets: { adulto: 2 } } })).status, 401);

  // Bilhetes e lugares têm de bater certo
  const wrong = await call('/api/reservas', { method: 'POST', token, body: { sessionId: s.id, seats: [seats[0]], tickets: { adulto: 2 } } });
  assert.equal(wrong.status, 400);

  const ok = await call('/api/reservas', { method: 'POST', token, body: { sessionId: s.id, seats, tickets: { adulto: 1, crianca: 1 } } });
  assert.equal(ok.status, 201);
  const r = ok.data.reservation;
  assert.match(r.code, /^ZN-[A-Z2-9]{4}$/);
  assert.equal(r.total, s.prices.adulto + s.prices.crianca);
  assert.deepEqual(r.seats.sort(), [...seats].sort());

  // O mesmo lugar não pode ser vendido duas vezes
  const again = await call('/api/reservas', { method: 'POST', token, body: { sessionId: s.id, seats: [seats[0]], tickets: { adulto: 1 } } });
  assert.equal(again.status, 409);
  assert.match(again.data.error, new RegExp(seats[0]));

  // Lugar que não existe na sala
  assert.equal((await call('/api/reservas', { method: 'POST', token, body: { sessionId: s.id, seats: ['Z99'], tickets: { adulto: 1 } } })).status, 400);

  const mine = await call('/api/reservas/minhas', { token });
  assert.ok(mine.data.reservations.some((x) => x.id === r.id && x.cancelable));

  const cancel = await call(`/api/reservas/${r.id}/cancelar`, { method: 'POST', token });
  assert.equal(cancel.status, 200);
  assert.equal(cancel.data.reservation.status, 'cancelada');
  // Os lugares voltam a ficar livres
  const after = (await call(`/api/sessoes/${s.id}`)).data.session;
  assert.ok(!after.takenSeats.includes(seats[0]));
});

test('no telhado não há lugares marcados e respeita os vinte lugares', async () => {
  const token = await visitor();
  const s = await futureSession('telhado', 1);
  assert.equal(s.seated, false);
  const ok = await call('/api/reservas', { method: 'POST', token, body: { sessionId: s.id, tickets: { adulto: 1 } } });
  assert.equal(ok.status, 201);
  assert.deepEqual(ok.data.reservation.seats, []);
  const tooMany = await call('/api/reservas', { method: 'POST', token, body: { sessionId: s.id, tickets: { adulto: 10 } } });
  if (s.free - 1 < 10) assert.equal(tooMany.status, 409);
});

test('só visitantes reservam e só a equipa abre o painel', async () => {
  const s = await futureSession();
  const st = await staff();
  assert.equal((await call('/api/reservas', { method: 'POST', token: st, body: { sessionId: s.id, seats: ['A1'], tickets: { adulto: 1 } } })).status, 403);
  assert.equal((await call('/api/equipa/dia', { token: await visitor() })).status, 403);
  assert.equal((await call('/api/equipa/dia')).status, 401);
  assert.equal((await login('equipa@zenite.exemplo', 'errada-errada')).status, 401);
});

test('equipa: entrada por código, cancelar sessão com devolução, escolas e céu', async () => {
  const st = await staff();
  const token = await visitor();

  // Cria uma sessão hoje mais tarde... ou amanhã, se já for tarde, e vende-lhe dois lugares
  const date = addDays(today(), 2);
  const created = await call('/api/equipa/sessoes', { method: 'POST', token: st, body: { show: 'lua', date, time: '20:15' } });
  assert.equal(created.status, 201);
  const sid = created.data.session.id;
  const dup = await call('/api/equipa/sessoes', { method: 'POST', token: st, body: { show: 'andromeda', date, time: '20:15' } });
  assert.equal(dup.status, 409);
  const res = await call('/api/reservas', { method: 'POST', token, body: { sessionId: sid, seats: ['C1', 'C2'], tickets: { adulto: 2 } } });
  assert.equal(res.status, 201);

  // Um bilhete de outro dia não entra hoje
  const early = await call('/api/equipa/entrada', { method: 'POST', token: st, body: { code: res.data.reservation.code } });
  assert.equal(early.status, 409);
  assert.equal((await call('/api/equipa/entrada', { method: 'POST', token: st, body: { code: 'ZN-0000' } })).status, 404);
  assert.equal((await call('/api/equipa/entrada', { method: 'POST', token: st, body: { code: 'x' } })).status, 400);

  const cancel = await call(`/api/equipa/sessoes/${sid}/cancelar`, { method: 'POST', token: st, body: { reason: 'Avaria no projetor' } });
  assert.equal(cancel.status, 200);
  assert.equal(cancel.data.refunded, 1);
  const mine = (await call('/api/reservas/minhas', { token })).data.reservations.find((r) => r.id === res.data.reservation.id);
  assert.equal(mine.status, 'cancelada');
  assert.equal(mine.reason, 'Avaria no projetor');
  assert.equal((await call('/api/reservas', { method: 'POST', token, body: { sessionId: sid, seats: ['C3'], tickets: { adulto: 1 } } })).status, 409);

  // Entrada de um bilhete de hoje: passa uma vez e à segunda já não
  const todayIds = new Set((await sessions.findAll((x) => x.date === today())).map((x) => x.id));
  const ticket = await reservations.findOne((r) => todayIds.has(r.sessionId) && r.status === 'confirmada');
  if (ticket) {
    const inn = await call('/api/equipa/entrada', { method: 'POST', token: st, body: { code: ticket.code.toLowerCase().replace('-', '') } });
    assert.equal(inn.status, 200);
    assert.equal(inn.data.ticket.code, ticket.code);
    assert.equal((await call('/api/equipa/entrada', { method: 'POST', token: st, body: { code: ticket.code } })).status, 409);
  }
  const day = await call('/api/equipa/dia', { token: st });
  assert.equal(day.status, 200);
  assert.ok(Array.isArray(day.data.sessions));

  const schools = await call('/api/equipa/escolas', { token: st });
  const pending = schools.data.requests.find((r) => r.status === 'pendente');
  const upd = await call(`/api/equipa/escolas/${pending.id}`, { method: 'PATCH', token: st, body: { status: 'aprovado', staffNote: 'Confirmado às 10h' } });
  assert.equal(upd.data.request.status, 'aprovado');

  const sky = await call('/api/equipa/ceu', { method: 'PUT', token: st, body: { state: 'tapado', note: 'Chuva a partir das 19h' } });
  assert.equal(sky.data.roof.label, 'Céu tapado');
  assert.match((await call('/observatorio')).data, /Chuva a partir das 19h/);
});

test('pedido de visita de escola com validação e proteção contra robôs', async () => {
  const good = { school: 'Escola Básica do Teste', contact: 'Ana Prof', email: 'ana@escola.exemplo', phone: '239000000', program: '1ciclo', students: 25, date: addDays(today(), 10), notes: '' };
  assert.equal((await call('/api/escolas', { method: 'POST', body: { ...good, startedAt: Date.now() } })).status, 400);
  const bad = await call('/api/escolas', { method: 'POST', body: { ...good, students: 500, date: '2020-01-01', startedAt: Date.now() - 5000 } });
  assert.equal(bad.status, 400);
  assert.deepEqual(bad.data.details.map((d) => d.field).sort(), ['date', 'students']);
  const ok = await call('/api/escolas', { method: 'POST', body: { ...good, startedAt: Date.now() - 5000 } });
  assert.equal(ok.status, 201);
});

test('criar conta, renovar a sessão com rotação do refresh token e sair', async () => {
  const email = `teste${Date.now()}@exemplo.pt`;
  const reg = await call('/api/auth/registar', { method: 'POST', body: { name: 'Teste Silva', email, password: 'palavra-passe-longa', startedAt: Date.now() - 5000 } });
  assert.equal(reg.status, 201);
  assert.equal(reg.data.user.role, 'visitante');
  const first = reg.cookie;
  const r1 = await call('/api/auth/refresh', { method: 'POST', cookie: first });
  assert.equal(r1.status, 200);
  // O refresh antigo já não serve (e invalida a sessão toda)
  assert.equal((await call('/api/auth/refresh', { method: 'POST', cookie: first })).status, 401);
  assert.equal((await call('/api/auth/refresh', { method: 'POST', cookie: r1.cookie })).status, 401);
  assert.equal((await call('/api/auth/registar', { method: 'POST', body: { name: 'Outra', email, password: 'palavra-passe-longa', startedAt: Date.now() - 5000 } })).status, 409);
});
