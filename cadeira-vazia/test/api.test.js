import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { app } from '../src/app.js';
import { espera, marcacoes, ofertas, vagas } from '../src/repositories/index.js';
import { motivoParaNaoCaber } from '../src/services/encaixe.service.js';
import { agoraLocal, deMinutos, minutos, relogio, somarDias } from '../src/utils/tempo.js';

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
const post = (path, token, body) => pedir(path, { method: 'POST', token, body });
let n = 0;
// Cada teste usa um negócio novo, para não mexer nos dados dos outros
async function novoNegocio() {
  const r = await post('/api/auth/registar', null, { name: 'Rosa Teste', negocio: `Casa ${++n}`, tipo: 'barbearia', email: `rosa${n}@teste.exemplo`, password: 'segredo-comprido', startedAt: Date.now() - 5000 });
  assert.equal(r.status, 201, JSON.stringify(r.dados));
  const token = r.dados.accessToken;
  await pedir('/api/negocio', { method: 'PATCH', token, body: { respostaMin: 10, abre: 0, fecha: 1440, dias: [1, 2, 3, 4, 5, 6, 7] } });
  const casa = (await pedir('/api/negocio', { token })).dados;
  const dia = somarDias(agoraLocal(), 3);
  let k = 0;
  const marcar = async (nome, d, hora, s = 0) => {
    const x = await post('/api/marcacoes', token, { nome, telemovel: `91000${n}${String(++k).padStart(3, '0')}`, servicoId: casa.servicos[s].id, profissionalId: casa.profissionais[0].id, dia: somarDias(dia, d), hora });
    assert.equal(x.status, 201, JSON.stringify(x.dados));
    return x.dados;
  };
  const esperar = (nome, s = 0, extra = {}) => post('/api/espera', token, { nome, telemovel: `92000${n}${String(++k).padStart(3, '0')}`, servicoId: casa.servicos[s].id, periodo: 'qualquer', dias: [1, 2, 3, 4, 5, 6, 7], avisoMin: 15, ...extra });
  const viva = async () => ofertas.findOne((o) => o.negocioId === casa.id && o.estado === 'enviada');
  return { token, casa, dia, marcar, esperar, viva };
}

test('as regras de quem cabe', () => {
  const vaga = { inicio: '2026-12-24T11:30', fim: '2026-12-24T12:00' }; // quinta
  const p = { dias: [4], periodo: 'qualquer', avisoMin: 30 };
  const ctx = { agora: '2026-12-24T08:42', servico: { duracao: 30 } };
  assert.equal(motivoParaNaoCaber(vaga, p, ctx), null);
  assert.match(motivoParaNaoCaber(vaga, p, { ...ctx, servico: { duracao: 45 } }), /45 minutos/);
  assert.match(motivoParaNaoCaber(vaga, { ...p, periodo: 'tarde' }, ctx), /tarde/);
  assert.match(motivoParaNaoCaber(vaga, { ...p, dias: [5] }, ctx), /dia da semana/);
  assert.match(motivoParaNaoCaber(vaga, p, { ...ctx, agora: '2026-12-24T11:10' }), /mais tempo/);
  assert.match(motivoParaNaoCaber(vaga, p, { ...ctx, marcacao: { id: 'a', inicio: '2026-12-23T10:00' } }), /mais cedo/);
});

test('desmarcar oferece à primeira pessoa da fila e a recusa passa à seguinte', async () => {
  const t = await novoNegocio();
  const m = await t.marcar('Hugo', 0, '11:30');
  await t.esperar('Rafael', 1); // 45 minutos, não cabe
  await t.esperar('Tomás');
  await t.esperar('Elias');
  assert.equal((await post(`/api/marcacoes/${m.id}/desmarcar`, t.token)).status, 200);
  const o = await t.viva();
  assert.equal(o.nome, 'Tomás');
  const r = await post(`/api/publico/vaga/${o.token}`, null, { aceita: false });
  assert.equal(r.status, 200);
  assert.equal((await t.viva()).nome, 'Elias');
});

test('a vaga em cadeia: quem vem mais cedo deixa a sua hora para outro', async () => {
  const t = await novoNegocio();
  const hoje = await t.marcar('Hugo', 0, '11:30');
  const sexta = await t.marcar('Miguel', 1, '17:00');
  assert.equal((await post(`/api/marcacoes/${sexta.id}/antecipar`, t.token)).status, 201);
  await t.esperar('Tomás');
  await post(`/api/marcacoes/${hoje.id}/desmarcar`, t.token);
  const o1 = await t.viva();
  assert.equal(o1.nome, 'Miguel');
  const r = await post(`/api/publico/vaga/${o1.token}`, null, { aceita: true });
  assert.ok(r.dados.trocou);
  assert.equal((await marcacoes.findById(sexta.id)).estado, 'desmarcada');
  const o2 = await t.viva();
  assert.equal(o2.nome, 'Tomás');
  assert.equal((await vagas.findById(o2.vagaId)).inicio, sexta.inicio);
  await post(`/api/publico/vaga/${o2.token}`, null, { aceita: true });
  const [c] = (await pedir('/api/cadeias', { token: t.token })).dados;
  assert.deepEqual(c.elos.map((e) => [e.saiu, e.ficou]), [['Hugo', 'Miguel'], ['Miguel', 'Tomás']]);
  assert.equal(c.aberta, false);
});

test('duas respostas ao mesmo tempo: só uma conta', async () => {
  const t = await novoNegocio();
  const m = await t.marcar('Hugo', 0, '11:30');
  await t.esperar('Tomás');
  await post(`/api/marcacoes/${m.id}/desmarcar`, t.token);
  const o = await t.viva();
  const rs = await Promise.all([1, 2, 3].map(() => post(`/api/publico/vaga/${o.token}`, null, { aceita: true })));
  assert.deepEqual(rs.map((r) => r.status).sort(), [200, 410, 410]);
  assert.equal((await marcacoes.findAll((x) => x.negocioId === t.casa.id && x.estado === 'marcada')).length, 1);
});

test('sem resposta a tempo, a hora passa para a pessoa seguinte', async () => {
  const t = await novoNegocio();
  const m = await t.marcar('Hugo', 0, '11:30');
  await t.esperar('Tomás');
  await t.esperar('Elias');
  await post(`/api/marcacoes/${m.id}/desmarcar`, t.token);
  const o = await t.viva();
  const real = relogio.agora;
  relogio.agora = () => new Date(Date.now() + 11 * 60000);
  try {
    const r = await post(`/api/publico/vaga/${o.token}`, null, { aceita: true });
    assert.equal(r.status, 410);
    assert.match(r.dados.error, /seguinte/);
    assert.equal((await t.viva()).nome, 'Elias');
  } finally {
    relogio.agora = real;
  }
});

test('o tempo que sobra volta a ser oferecido', async () => {
  const t = await novoNegocio();
  const m = await t.marcar('Hugo', 0, '11:30', 1); // 45 minutos
  await t.esperar('Elias', 2); // barba, 20 minutos
  await t.esperar('Bento', 2);
  await post(`/api/marcacoes/${m.id}/desmarcar`, t.token);
  await post(`/api/publico/vaga/${(await t.viva()).token}`, null, { aceita: true });
  const o = await t.viva();
  assert.equal(o.nome, 'Bento');
  assert.equal((await vagas.findById(o.vagaId)).inicio, deMinutos(minutos(m.inicio) + 20));
});

test('quem entra na lista recebe uma hora que ninguém quis', async () => {
  const t = await novoNegocio();
  const m = await t.marcar('Hugo', 0, '11:30');
  assert.equal((await post(`/api/marcacoes/${m.id}/desmarcar`, t.token)).dados.estado, 'sem-resposta');
  const r = await post(`/api/publico/lista/${t.casa.slug}`, null, { nome: 'Nova Pessoa', telemovel: '930 000 001', servicoId: t.casa.servicos[0].id, periodo: 'manha', dias: [1, 2, 3, 4, 5, 6, 7], avisoMin: '15', startedAt: Date.now() - 5000 });
  assert.equal(r.status, 201, JSON.stringify(r.dados));
  assert.equal((await t.viva()).nome, 'Nova Pessoa');
});

test('não se marca por cima, no passado nem numa hora a ser oferecida', async () => {
  const t = await novoNegocio();
  const m = await t.marcar('Hugo', 0, '11:30');
  const tentar = (dia, hora) => post('/api/marcacoes', t.token, { nome: 'Outro', telemovel: '940000001', servicoId: t.casa.servicos[0].id, profissionalId: t.casa.profissionais[0].id, dia, hora });
  assert.equal((await tentar(t.dia, '11:45')).status, 409);
  assert.equal((await tentar(somarDias(t.dia, -5), '11:30')).status, 409);
  await t.esperar('Tomás');
  await post(`/api/marcacoes/${m.id}/desmarcar`, t.token);
  assert.match((await tentar(t.dia, '11:30')).dados.error, /oferecida/);
});

test('cada negócio só chega ao que é seu', async () => {
  const a = await novoNegocio();
  const b = await novoNegocio();
  const m = await a.marcar('Hugo', 0, '11:30');
  assert.equal((await post(`/api/marcacoes/${m.id}/desmarcar`, b.token)).status, 404);
  await a.esperar('Tomás');
  const e = await espera.findOne((x) => x.negocioId === a.casa.id);
  assert.equal((await pedir(`/api/espera/${e.id}`, { method: 'DELETE', token: b.token })).status, 404);
  assert.equal((await pedir('/api/agenda')).status, 401);
});

test('entradas inválidas são recusadas com o campo certo', async () => {
  const t = await novoNegocio();
  const r = await t.esperar('X', 0, { telemovel: '123', dias: [] });
  assert.equal(r.status, 400);
  assert.deepEqual(r.dados.details.map((d) => d.field).sort(), ['dias', 'nome', 'telemovel']);
  assert.equal((await post('/api/publico/vaga/nao-existe-este', null, { aceita: true })).status, 404);
});

test('login: não diz se o email existe e o refresh token só serve uma vez', async () => {
  const mau = await post('/api/auth/login', null, { email: 'duarte@cadeira.exemplo', password: 'errada-123456' });
  assert.equal(mau.dados.error, 'Email ou palavra-passe incorretos');
  const r = await post('/api/auth/login', null, { email: 'duarte@cadeira.exemplo', password: 'cadeira-demo-2026' });
  assert.equal(r.status, 200);
  const cookie = r.res.headers.get('set-cookie').split(';')[0];
  assert.match(r.res.headers.get('set-cookie'), /HttpOnly/i);
  assert.equal((await pedir('/api/auth/refresh', { method: 'POST', cookie })).status, 200);
  assert.equal((await pedir('/api/auth/refresh', { method: 'POST', cookie })).status, 401);
});

test('a demonstração: há hora para desmarcar e gente que cabe nela', async () => {
  const { dados } = await post('/api/auth/login', null, { email: 'duarte@cadeira.exemplo', password: 'cadeira-demo-2026' });
  const ag = (await pedir('/api/agenda', { token: dados.accessToken })).dados;
  const m = ag.profissionais[0].blocos.findLast((b) => b.tipo === 'marcacao' && !b.passou && b.servico === 'Corte');
  assert.ok(m, 'há um corte por acontecer');
  assert.equal((await post(`/api/marcacoes/${m.id}/desmarcar`, dados.accessToken)).dados.estado, 'a-oferecer');
});
