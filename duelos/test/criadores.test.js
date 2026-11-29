// Testes da comunidade de criadores: conta, duelos, revisão, comissões, certificação e levantamentos. Correr com: npm test
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { app } from '../src/app.js';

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
const client = async () => (await login('cliente@duelos.exemplo', 'duelos-cliente-2026')).data.accessToken;
const staff = async () => (await login('equipa@duelos.exemplo', 'duelos-equipa-2026')).data.accessToken;
const criadora = async () => (await login('criador@duelos.exemplo', 'duelos-criador-2026')).data.accessToken;
const compra = (extra = {}) => ({ slug: 'nata-vs-berlim', lado: 'a', qtd: 1, metodo: 'mbway', telefone: '912 345 678', maior18: true, semPremio: true, ...extra });
const duelo = (extra = {}) => ({ pergunta: 'Qual é o melhor herói?', categoria: 'series', tipo: 'semanal', aNome: 'Batman', bNome: 'Super-Homem', regras: true, ...extra });

// Cada teste cria uma conta nova de cliente, para não depender dos outros
let n = 0;
async function novaConta() {
  n++;
  const r = await call('/api/auth/registar', { method: 'POST', body: { name: `Pessoa ${n}`, email: `pessoa${n}@exemplo.pt`, nascimento: '1995-05-05', aceito: true, password: 'palavra-passe-longa', startedAt: Date.now() - 5000 } });
  return r.data.accessToken;
}

test('ativar conta de criador: só clientes, nome único e regras aceites', async () => {
  const token = await novaConta();
  assert.equal((await call('/api/criador', { token })).data.criador, null);
  assert.equal((await call('/api/criador', { method: 'POST', token, body: { handle: 'rita', nome: 'Rita', aceito: false } })).status, 400);
  assert.equal((await call('/api/criador', { method: 'POST', token, body: { handle: 'debatesdaines', nome: 'Rita', aceito: true } })).status, 409, 'nome ocupado');
  assert.equal((await call('/api/criador', { method: 'POST', token, body: { handle: 'com espaço', nome: 'Rita', aceito: true } })).status, 400);
  const r = await call('/api/criador', { method: 'POST', token, body: { handle: 'RitaDuela', nome: 'Rita Duela', bio: 'Só polémicas boas.', aceito: true } });
  assert.equal(r.status, 201);
  assert.equal(r.data.criador.handle, 'ritaduela');
  assert.equal(r.data.criador.certificado, false);
  assert.equal((await call('/api/criador', { method: 'POST', token, body: { handle: 'outra', nome: 'Outra', aceito: true } })).status, 409, 'já é criador');
  assert.equal((await call('/api/criador', { method: 'POST', token: await staff(), body: { handle: 'equipa', nome: 'Equipa', aceito: true } })).status, 403);
});

test('duelo de criador sem certificação espera pela revisão; o certificado abre logo', async () => {
  const token = await novaConta();
  await call('/api/criador', { method: 'POST', token, body: { handle: 'ritarevisao', nome: 'Rita', aceito: true } });
  assert.equal((await call('/api/criador/duelos', { method: 'POST', token, body: duelo({ regras: false }) })).status, 400);
  const r = await call('/api/criador/duelos', { method: 'POST', token, body: duelo() });
  assert.equal(r.status, 201);
  assert.equal(r.data.duelo.estado, 'revisao');
  assert.equal(r.data.duelo.a.foto, null);
  const slug = r.data.duelo.slug;
  assert.equal((await call(`/duelos/${slug}`)).status, 404, 'por rever não tem página');
  assert.ok(!(await call('/api/duelos')).data.duelos.some((d) => d.slug === slug), 'nem aparece nas listas');
  assert.equal((await call(`/api/duelos/${slug}/votos`, { method: 'POST', body: { lado: 'a' } })).status, 409, 'nem recebe votos');

  // Limite de 3 duelos ativos sem certificação
  assert.equal((await call('/api/criador/duelos', { method: 'POST', token, body: duelo({ aNome: 'Thor', bNome: 'Hulk' }) })).status, 201);
  assert.equal((await call('/api/criador/duelos', { method: 'POST', token, body: duelo({ aNome: 'Goku', bNome: 'Vegeta' }) })).status, 201);
  assert.equal((await call('/api/criador/duelos', { method: 'POST', token, body: duelo({ aNome: 'Ash', bNome: 'Gary' }) })).status, 409);

  // A equipa aprova: abre já e aparece na comunidade, com o criador
  const eq = await staff();
  const meu = (await call('/api/equipa/revisao', { token: eq })).data.duelos.find((d) => d.slug === slug);
  assert.ok(meu);
  const ap = await call(`/api/equipa/revisao/${meu.id}`, { method: 'POST', token: eq, body: { decisao: 'aprovar' } });
  assert.equal(ap.data.duelo.estado, 'aberto');
  assert.equal((await call(`/api/equipa/revisao/${meu.id}`, { method: 'POST', token: eq, body: { decisao: 'aprovar' } })).status, 409);
  const pagina = (await call(`/duelos/${slug}`)).data;
  assert.match(pagina, /Criado por <a href="\/criadores\/ritarevisao">@ritarevisao<\/a>/);
  assert.match(pagina, /60 % dos super-votos vão para quem criou/);
  assert.match((await call('/comunidade')).data, new RegExp(slug));

  // A criadora certificada publica sem revisão
  const c = await call('/api/criador/duelos', { method: 'POST', token: await criadora(), body: duelo({ aNome: 'Frodo', bNome: 'Harry Potter' }) });
  assert.equal(c.data.duelo.estado, 'aberto');
  assert.equal(c.data.duelo.criador.certificado, true);
});

test('comissão: o criador recebe 60 % (70 % certificado), o site o resto; levantamentos a partir de 20 €', async () => {
  const ines = await criadora();
  const antes = (await call('/api/criador', { token: ines })).data.ganhos;
  const comprador = await client();
  const r = await call('/api/super-votos', { method: 'POST', token: comprador, body: compra({ slug: 'tom-holland-vs-tobey-maguire', qtd: 10 }) });
  assert.equal(r.status, 201);
  assert.equal(r.data.order.parteCriador, 7);
  assert.equal(r.data.order.partePlataforma, 3);
  assert.equal(r.data.order.criadorId, 'u-criador');
  const depois = (await call('/api/criador', { token: ines })).data.ganhos;
  assert.equal(depois.parte, antes.parte + 7);
  assert.equal(depois.saldo, antes.saldo + 7);

  // Duelo oficial: tudo fica para o site
  const oficial = await call('/api/super-votos', { method: 'POST', token: comprador, body: compra({ slug: 'messi-vs-ronaldo', qtd: 2 }) });
  assert.equal(oficial.data.order.parteCriador, 0);
  assert.equal(oficial.data.order.partePlataforma, 2);

  assert.equal((await call('/api/criador/levantamentos', { method: 'POST', token: ines, body: { euros: 5 } })).status, 400, 'abaixo do mínimo');
  assert.equal((await call('/api/criador/levantamentos', { method: 'POST', token: ines, body: { euros: depois.saldo + 1 } })).status, 409, 'acima do saldo');
  const lev = await call('/api/criador/levantamentos', { method: 'POST', token: ines, body: { euros: 20 } });
  assert.equal(lev.status, 201);
  assert.equal((await call('/api/criador', { token: ines })).data.ganhos.saldo, Math.round((depois.saldo - 20) * 100) / 100);
  const eq = await staff();
  assert.equal((await call(`/api/equipa/levantamentos/${lev.data.levantamento.id}/pagar`, { method: 'POST', token: eq })).data.levantamento.estado, 'pago');
  assert.equal((await call(`/api/equipa/levantamentos/${lev.data.levantamento.id}/pagar`, { method: 'POST', token: eq })).status, 409);
  const painel = (await call('/api/equipa/painel', { token: eq })).data;
  assert.equal(Math.round((painel.partePlataforma + painel.parteCriadores) * 100) / 100, painel.receitaTotal);
});

test('certificação: pede-se depois de um duelo aprovado e a equipa decide', async () => {
  const token = await novaConta();
  await call('/api/criador', { method: 'POST', token, body: { handle: 'ritacert', nome: 'Rita C', aceito: true } });
  assert.equal((await call('/api/criador/certificacao', { method: 'POST', token, body: { motivo: 'Quero publicar mais duelos.' } })).status, 409, 'sem duelo aprovado');
  const eq = await staff();
  const d = (await call('/api/criador/duelos', { method: 'POST', token, body: duelo({ aNome: 'Lisboa', bNome: 'Madrid', categoria: 'cidades' }) })).data.duelo;
  await call(`/api/equipa/revisao/${d.id}`, { method: 'POST', token: eq, body: { decisao: 'aprovar' } });
  const p = await call('/api/criador/certificacao', { method: 'POST', token, body: { motivo: 'Tenho um canal de debates e quero publicar mais.' } });
  assert.equal(p.status, 201);
  assert.equal((await call('/api/criador/certificacao', { method: 'POST', token, body: { motivo: 'Outra vez, por favor.' } })).status, 409);
  const eu = (await call('/api/equipa/criadores', { token: eq })).data.criadores.find((c) => c.handle === 'ritacert');
  assert.equal(eu.pedidoCertificacao.estado, 'pendente');
  const c = await call(`/api/equipa/criadores/${eu.id}`, { method: 'PATCH', token: eq, body: { certificado: true } });
  assert.equal(c.data.criador.certificado, true);
  // O selo passa logo para os duelos dela
  assert.match((await call(`/duelos/${d.slug}`)).data, /70 % dos super-votos vão para quem criou/);
  assert.match((await call('/criadores/ritacert')).data, /"@type":"ProfilePage"/);
  assert.equal((await call('/criadores/nao-existe-xyz')).status, 404);
  assert.equal((await call('/api/equipa/criadores', { token })).status, 403);
});
