import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { app } from '../src/app.js';

let base;
let server;
before(async () => {
  server = app.listen(0);
  await new Promise((r) => server.once('listening', r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

async function pedir(path, { method = 'GET', body, token, cookie } = {}) {
  const res = await fetch(base + path, { method, headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }), ...(cookie && { Cookie: cookie }) }, body: body && JSON.stringify(body) });
  const texto = await res.text();
  let dados;
  try { dados = JSON.parse(texto); } catch { dados = texto; }
  return { status: res.status, dados, res };
}
const entrar = async (email) => (await pedir('/api/auth/login', { method: 'POST', body: { email, password: 'turno-demo-2026' } }));

test('páginas públicas, robots e sitemap respondem', async () => {
  for (const p of ['/', '/entrar', '/experimentar', '/privacidade', '/robots.txt', '/sitemap.xml']) assert.equal((await pedir(p)).status, 200, p);
  const nf = await pedir('/nao-existe');
  assert.equal(nf.status, 404);
  const inicio = await pedir('/');
  assert.match(inicio.dados, /<link rel="canonical"/);
  assert.match(inicio.dados, /"@type":"SoftwareApplication"/);
  assert.match(inicio.res.headers.get('content-security-policy'), /script-src 'self'/);
});

test('login errado não diz se o email existe', async () => {
  const r = await pedir('/api/auth/login', { method: 'POST', body: { email: 'gerente@turno.exemplo', password: 'errada-123456' } });
  assert.equal(r.status, 401);
  assert.equal(r.dados.error, 'Email ou palavra-passe incorretos');
});

test('o refresh token roda e o antigo deixa de servir', async () => {
  const r = await entrar('rui@turno.exemplo');
  const cookie = r.res.headers.get('set-cookie').split(';')[0];
  assert.match(r.res.headers.get('set-cookie'), /HttpOnly/i);
  const r2 = await pedir('/api/auth/refresh', { method: 'POST', cookie });
  assert.equal(r2.status, 200);
  const reusado = await pedir('/api/auth/refresh', { method: 'POST', cookie });
  assert.equal(reusado.status, 401);
});

test('cada perfil só vê o que é seu', async () => {
  const marta = (await entrar('marta@turno.exemplo')).dados.accessToken;
  assert.equal((await pedir('/api/escala', { token: marta })).status, 403);
  assert.equal((await pedir('/api/horas', { token: marta })).status, 403);
  assert.equal((await pedir('/api/escala')).status, 401);
});

test('troca completa: pedido, aceitação e aprovação mudam a escala', async () => {
  const gerente = (await entrar('gerente@turno.exemplo')).dados.accessToken;
  const tiago = (await entrar('tiago@turno.exemplo')).dados.accessToken;
  // O Tiago aceitou a sexta da Marta: a gerente aprova
  const lista = (await pedir('/api/trocas', { token: gerente })).dados.trocas;
  const x1 = lista.find((x) => x.id === 'x-1');
  assert.equal(x1.estado, 'aceite');
  const ap = await pedir('/api/trocas/x-1/decidir', { method: 'POST', body: { aprovar: true }, token: gerente });
  assert.equal(ap.status, 200);
  const semana = (await pedir(`/api/escala?semana=${x1.turno.inicio.slice(0, 10)}`, { token: gerente })).dados;
  assert.equal(semana.turnos.find((t) => t.id === x1.turno.id).pessoaId, 'u-tiago');
  // Decidir outra vez já não é possível
  assert.equal((await pedir('/api/trocas/x-1/decidir', { method: 'POST', body: { aprovar: true }, token: gerente })).status, 409);
  // A Marta ficou avisada
  const marta = (await entrar('marta@turno.exemplo')).dados.accessToken;
  const avisos = (await pedir('/api/avisos', { token: marta })).dados.avisos;
  assert.match(avisos[0].texto, /Troca aprovada/);
  assert.ok(tiago);
});

test('a gerência não consegue pôr um turno que quebra o descanso', async () => {
  const gerente = (await entrar('gerente@turno.exemplo')).dados.accessToken;
  const { dados } = await pedir('/api/escala', { token: gerente });
  const rui = dados.turnos.find((t) => t.pessoaId === 'u-rui');
  const dia = rui.fim.slice(0, 10);
  const r = await pedir('/api/turnos', { method: 'POST', token: gerente, body: { pessoaId: 'u-rui', dia, horaInicio: '06:00', horaFim: '10:00', equipa: 'bar' } });
  assert.equal(r.status, 422);
  assert.match(r.dados.error, /descanso|Sobrepõe/);
});

test('entradas inválidas são recusadas campo a campo', async () => {
  const gerente = (await entrar('gerente@turno.exemplo')).dados.accessToken;
  const r = await pedir('/api/turnos', { method: 'POST', token: gerente, body: { pessoaId: 'u-rui', dia: 'amanhã', horaInicio: '25:00', horaFim: '10:00', equipa: 'terraço' } });
  assert.equal(r.status, 400);
  assert.deepEqual(r.dados.details.map((d) => d.field).sort(), ['dia', 'equipa', 'horaInicio']);
});

test('juntar uma pessoa dá uma palavra-passe provisória que serve para entrar', async () => {
  const gerente = (await entrar('gerente@turno.exemplo')).dados.accessToken;
  const r = await pedir('/api/equipa', { method: 'POST', token: gerente, body: { name: 'Nuno Teste', email: 'nuno@turno.exemplo', equipas: ['bar'], horasContrato: 20, custoHora: 9 } });
  assert.equal(r.status, 201);
  const login = await pedir('/api/auth/login', { method: 'POST', body: { email: 'nuno@turno.exemplo', password: r.dados.provisoria } });
  assert.equal(login.status, 200);
  assert.equal(login.dados.user.role, 'funcionario');
});

test('exporta as horas em CSV', async () => {
  const gerente = (await entrar('gerente@turno.exemplo')).dados.accessToken;
  const r = await pedir('/api/horas.csv', { token: gerente });
  assert.equal(r.status, 200);
  assert.match(r.res.headers.get('content-type'), /text\/csv/);
  assert.match(r.dados, /Nome;Horas na escala;Horas feitas/);
});
