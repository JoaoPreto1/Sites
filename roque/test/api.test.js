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
const entrar = (quem) => pedir('/api/auth/login', { method: 'POST', body: { email: `${quem}@roque.exemplo`, password: 'roque-demo-2026' } });
const token = async (quem) => (await entrar(quem)).dados.accessToken;
const humano = { startedAt: Date.now() - 10000 };

test('login errado não diz se o email existe e o refresh token só serve uma vez', async () => {
  const r = await pedir('/api/auth/login', { method: 'POST', body: { email: 'ines@roque.exemplo', password: 'errada-123456' } });
  assert.equal(r.status, 401);
  assert.equal(r.dados.error, 'Email ou palavra-passe incorretos');
  const ok = await entrar('ines');
  assert.equal(ok.dados.user.passwordHash, undefined);
  const cookie = ok.res.headers.get('set-cookie').split(';')[0];
  assert.match(ok.res.headers.get('set-cookie'), /HttpOnly/i);
  assert.equal((await pedir('/api/auth/refresh', { method: 'POST', cookie })).status, 200);
  assert.equal((await pedir('/api/auth/refresh', { method: 'POST', cookie })).status, 401);
});

test('cada perfil só chega ao que é seu', async () => {
  const [ines, helena] = [await token('ines'), await token('direcao')];
  assert.equal((await pedir('/api/direcao')).status, 401);
  assert.equal((await pedir('/api/direcao', { token: ines })).status, 403);
  assert.equal((await pedir('/api/eu', { token: helena })).status, 403);
  assert.equal((await pedir('/api/direcao', { token: helena })).status, 200);
});

test('o resultado precisa dos dois jogadores, e o último faz nascer a ronda 5', async () => {
  const { rondaAtual } = (await pedir('/api/torneios/inverno')).dados;
  const [m1, m2] = rondaAtual;
  const [b, p, fora] = [await token(m1.brancas.id), await token(m1.pretas.id), await token(m2.brancas.id)];
  const dizer = (id, resultado, t) => pedir(`/api/jogos/${id}/resultado`, { method: 'POST', body: { resultado }, token: t });
  assert.equal((await dizer(m1.id, '1-0', fora)).status, 403);
  assert.equal((await dizer(m1.id, '1-0', b)).dados.confirmado, false);
  assert.equal((await dizer(m1.id, '1-0', b)).dados.confirmado, false, 'a mesma pessoa não confirma sozinha');
  assert.equal((await dizer(m1.id, '0-1', p)).dados.confirmado, false, 'um resultado diferente é uma nova proposta');
  const fim = await dizer(m1.id, '0-1', b);
  assert.equal(fim.dados.confirmado, true);
  assert.ok(fim.dados.variacao < 0);
  assert.equal((await dizer(m1.id, '1-0', b)).status, 409);

  const helena = await token('direcao');
  let ultimo;
  for (const j of rondaAtual.slice(1)) ultimo = await dizer(j.id, '½-½', helena);
  assert.equal(ultimo.dados.rondaNova, 5);
  const t = (await pedir('/api/torneios/inverno')).dados;
  assert.equal(t.ronda, 5);
  assert.equal(t.rondaAtual.length, 6);
  const pares = t.jogos.map((j) => [j.brancas.id, j.pretas.id].sort().join());
  assert.equal(new Set(pares).size, pares.length, 'ninguém repete adversário');
  assert.equal(t.tabela.reduce((s, x) => s + x.pontos, 0), 24);
  assert.equal(t.tabela.reduce((s, x) => s + x.variacao, 0), 0, 'o Elo que um ganha o outro perde');
});

test('inscrever num torneio e começá-lo, com folga em número ímpar', async () => {
  const [ines, helena] = [await token('ines'), await token('direcao')];
  assert.equal((await pedir('/api/torneios/primavera/inscricao', { method: 'POST', token: ines })).dados.inscrito, true);
  assert.equal((await pedir('/api/torneios/primavera/inscricao', { method: 'POST', token: ines })).dados.inscrito, false);
  assert.equal((await pedir('/api/torneios/inverno/inscricao', { method: 'POST', token: ines })).status, 409);
  assert.equal((await pedir('/api/torneios/primavera/comecar', { method: 'POST', token: ines })).status, 403);
  assert.equal((await pedir('/api/torneios/primavera/comecar', { method: 'POST', token: helena })).dados.ronda, 1);
  const t = (await pedir('/api/torneios/primavera')).dados;
  assert.equal(t.rondaAtual.length, 3);
  assert.equal(t.rondaAtual.at(-1).resultado, 'folga');
});

test('reservar mesa: ocupada, dia fechado, robô e cancelar com o código', async () => {
  const { noites } = (await pedir('/api/mesas')).dados;
  const livre = noites[0].mesas.find((m) => m.estado === 'livre').mesa;
  const ocupada = noites[0].mesas.find((m) => m.estado !== 'livre').mesa;
  const corpo = { dia: noites[0].dia, mesa: livre, nome: 'Ana Teste', email: 'ana@teste.exemplo', ...humano };
  const enviar = (extra) => pedir('/api/mesas', { method: 'POST', body: { ...corpo, ...extra } });
  assert.equal((await enviar({ mesa: ocupada })).status, 409);
  assert.equal((await enviar({ dia: '2020-01-01' })).status, 400);
  assert.equal((await enviar({ website: 'x' })).status, 400);
  assert.deepEqual((await enviar({ mesa: 99, nome: '' })).dados.details.map((d) => d.field).sort(), ['mesa', 'nome']);
  const r = await enviar({});
  assert.equal(r.status, 201);
  assert.equal((await enviar({})).status, 409);
  assert.equal((await pedir('/api/mesas/cancelar', { method: 'POST', body: { codigo: r.dados.codigo, email: 'outro@teste.exemplo' } })).status, 404);
  assert.equal((await pedir('/api/mesas/cancelar', { method: 'POST', body: { codigo: r.dados.codigo, email: 'ana@teste.exemplo' } })).status, 200);
});

test('partida: recusa lances impossíveis, guarda, e só aparece depois de publicada', async () => {
  const [ines, helena] = [await token('ines'), await token('direcao')];
  const corpo = { titulo: 'Teste', brancas: 'Inês', pretas: 'Rui', resultado: '1-0', lances: '1. e4 e5 2. Dh5 Cc6 3. Bc4 Cf6 4. Dxf7#' };
  const enviar = (extra) => pedir('/api/partidas', { method: 'POST', token: ines, body: { ...corpo, ...extra } });
  assert.match((await enviar({ lances: '1. e4 e5 2. Dh6 Cc6' })).dados.error, /lance 2 das brancas/);
  assert.match((await enviar({ resultado: '0-1' })).dados.error, /1-0/);
  const { id } = (await enviar({})).dados;
  const publicas = async () => (await pedir('/api/partidas')).dados.partidas.some((p) => p.id === id);
  assert.equal(await publicas(), false);
  assert.equal((await pedir(`/api/partidas/${id}/publicar`, { method: 'POST', token: helena })).status, 200);
  assert.equal(await publicas(), true);
  assert.equal((await pedir('/api/partidas/opera-1858', { method: 'DELETE', token: helena })).status, 404, 'as clássicas não se apagam');
});

test('aulas: vagas, repetidos e sair', async () => {
  const [ines, rui] = [await token('ines'), await token('rui')];
  const ir = (t, participante) => pedir('/api/aulas/primeiros-lances/inscricao', { method: 'POST', token: t, body: { participante } });
  const r = await ir(ines, 'Beatriz');
  assert.equal(r.status, 201);
  assert.equal((await ir(ines, 'beatriz')).status, 409);
  assert.match((await ir(rui, 'Tomás')).dados.error, /cheia/);
  assert.equal((await pedir(`/api/inscricoes/${r.dados.id}`, { method: 'DELETE', token: rui })).status, 404);
  assert.equal((await pedir(`/api/inscricoes/${r.dados.id}`, { method: 'DELETE', token: ines })).status, 204);
});

test('fazer-se sócio dá conta com o Elo inicial', async () => {
  const body = { name: 'Nova Pessoa', email: 'nova@teste.exemplo', password: 'palavra-longa-1', quota: 'jovem', ...humano };
  const r = await pedir('/api/auth/registar', { method: 'POST', body });
  assert.equal(r.status, 201);
  assert.equal(r.dados.user.elo, 1200);
  assert.equal((await pedir('/api/auth/registar', { method: 'POST', body })).status, 409);
  assert.equal((await pedir('/api/auth/registar', { method: 'POST', body: { ...body, email: 'x@teste.exemplo', quota: 'rei' } })).status, 400);
});
