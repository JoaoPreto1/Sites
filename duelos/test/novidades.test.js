// Testes das funções da segunda versão: ao vivo, evolução, argumentos, sugestões, contacto, conta e painel. Correr com: npm test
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
const compra = (extra = {}) => ({ slug: 'nata-vs-berlim', lado: 'a', qtd: 1, metodo: 'mbway', telefone: '912 345 678', maior18: true, semPremio: true, ...extra });
const anos = (n) => {
  const d = new Date();
  d.setFullYear(d.getFullYear() - n);
  return d.toISOString().slice(0, 10);
};

test('ao vivo e evolução: cada voto entra na atividade e o gráfico acaba nos pontos de agora', async () => {
  const v = await call('/api/duelos/nata-vs-berlim/votos', { method: 'POST', body: { lado: 'a' } });
  assert.equal(v.status, 201);
  const at = (await call('/api/atividade?limite=20')).data.atividade;
  assert.equal(at[0].slug, 'nata-vs-berlim');
  assert.equal(at[0].tipo, 'gratis');
  assert.equal(at[0].nome, 'Pastel de nata');
  const h = (await call('/api/duelos/nata-vs-berlim/historico')).data.pontos;
  assert.ok(h.length >= 2);
  assert.equal(h.at(-1).a, v.data.duelo.a.pontos);
  assert.equal((await call('/api/atividade?limite=500')).status, 400);
  // O duelo aberto traz o gráfico e o "ao vivo"
  const pagina = (await call('/duelos/nata-vs-berlim')).data;
  assert.match(pagina, /<figure class="graf">/);
  assert.match(pagina, /data-vivo/);
});

test('argumentos: só com conta e um por pessoa; apoiar e denunciar sem conta', async () => {
  const slug = 'messi-vs-ronaldo';
  const novo = { lado: 'b', texto: 'Golos em Inglaterra, Espanha e Itália: ninguém se adaptou assim.' };
  assert.equal((await call(`/api/duelos/${slug}/argumentos`, { method: 'POST', body: novo })).status, 401);
  const token = await client();
  assert.equal((await call(`/api/duelos/${slug}/argumentos`, { method: 'POST', token, body: { lado: 'b', texto: 'curto' } })).status, 400);
  const r = await call(`/api/duelos/${slug}/argumentos`, { method: 'POST', token, body: novo });
  assert.equal(r.status, 201);
  assert.equal(r.data.argumento.autor, 'Rita');
  assert.equal(r.data.argumento.meu, true);
  assert.equal((await call(`/api/duelos/${slug}/argumentos`, { method: 'POST', token, body: novo })).status, 409);
  assert.equal((await call(`/api/duelos/${slug}/argumentos`, { method: 'POST', token: await staff(), body: novo })).status, 403);
  assert.equal((await call('/api/duelos/francesinha-vs-bifana/argumentos', { method: 'POST', token, body: novo })).status, 409, 'duelo fechado');

  const id = r.data.argumento.id;
  const cookie = (await call(`/api/duelos/${slug}`)).cookie;
  assert.deepEqual((await call(`/api/argumentos/${id}/apoiar`, { method: 'POST', cookie })).data, { apoios: 1, apoiei: true });
  assert.deepEqual((await call(`/api/argumentos/${id}/apoiar`, { method: 'POST', cookie })).data, { apoios: 0, apoiei: false });

  // Cinco denúncias de pessoas diferentes escondem o argumento; a mesma pessoa só conta uma vez
  const c1 = (await call(`/api/duelos/${slug}`)).cookie;
  await call(`/api/argumentos/${id}/denunciar`, { method: 'POST', cookie: c1 });
  await call(`/api/argumentos/${id}/denunciar`, { method: 'POST', cookie: c1 });
  for (let i = 0; i < 4; i++) {
    const c = (await call(`/api/duelos/${slug}`)).cookie;
    assert.equal((await call(`/api/argumentos/${id}/denunciar`, { method: 'POST', cookie: c })).status, 200);
  }
  assert.ok(!(await call(`/api/duelos/${slug}/argumentos`)).data.b.some((a) => a.id === id), 'escondido depois de 5 denúncias');
  const eq = await staff();
  const mod = (await call('/api/equipa/argumentos', { token: eq })).data.argumentos.find((a) => a.id === id);
  assert.equal(mod.oculto, true);
  assert.equal(mod.denuncias, 5);
  assert.equal((await call(`/api/equipa/argumentos/${id}`, { method: 'PATCH', token: eq, body: { oculto: false } })).data.argumento.oculto, false);
  assert.equal((await call(`/api/argumentos/${id}`, { method: 'DELETE', token: eq })).status, 404, 'só quem escreveu apaga');
  assert.equal((await call(`/api/argumentos/${id}`, { method: 'DELETE', token })).status, 204);
});

test('sugestões e contacto: anti-robô, um pedido por pessoa e decisão da equipa', async () => {
  const s = { pergunta: 'Qual é a melhor praia?', aNome: 'Comporta', bNome: 'Algarve', categoria: 'comida' };
  assert.equal((await call('/api/sugestoes', { method: 'POST', body: { ...s, startedAt: Date.now() } })).status, 400, 'enviado depressa demais');
  const r = await call('/api/sugestoes', { method: 'POST', body: { ...s, startedAt: Date.now() - 5000 } });
  assert.equal(r.status, 201);
  assert.equal((await call('/api/sugestoes', { method: 'POST', body: { ...s, startedAt: Date.now() - 5000 } })).status, 409);
  const cookie = (await call('/api/duelos/messi-vs-ronaldo')).cookie;
  assert.equal((await call(`/api/sugestoes/${r.data.sugestao.id}/votos`, { method: 'POST', cookie })).data.sugestao.votos, 2);
  assert.equal((await call(`/api/sugestoes/${r.data.sugestao.id}/votos`, { method: 'POST', cookie })).status, 409);
  const eq = await staff();
  assert.equal((await call(`/api/equipa/sugestoes/${r.data.sugestao.id}`, { method: 'PATCH', token: eq, body: { estado: 'aceite' } })).data.sugestao.estado, 'aceite');
  assert.ok(!(await call('/api/sugestoes')).data.sugestoes.some((x) => x.id === r.data.sugestao.id), 'aceite sai da lista pública');

  const msg = { nome: 'Ana', email: 'ana@exemplo.pt', assunto: 'pagamento', mensagem: 'Paguei duas vezes o mesmo super-voto, fatura DL-2026-000003.' };
  assert.equal((await call('/api/contacto', { method: 'POST', body: { ...msg, email: 'nao-e-email', startedAt: Date.now() - 5000 } })).status, 400);
  assert.equal((await call('/api/contacto', { method: 'POST', body: { ...msg, startedAt: Date.now() - 5000 } })).status, 201);
  const m = (await call('/api/equipa/mensagens', { token: eq })).data.mensagens.find((x) => x.email === 'ana@exemplo.pt');
  assert.ok(m && !m.lida);
  assert.equal((await call(`/api/equipa/mensagens/${m.id}`, { method: 'PATCH', token: eq, body: { lida: true } })).data.mensagem.lida, true);
  assert.equal((await call('/api/equipa/mensagens', { token: await client() })).status, 403);
});

test('conta: votos guardados na conta, nome, dados para descarregar e apagar a conta', async () => {
  const novo = await call('/api/auth/registar', { method: 'POST', body: { name: 'Bruno Teste', email: 'bruno@exemplo.pt', nascimento: anos(40), aceito: true, password: 'palavra-passe-longa', startedAt: Date.now() - 5000 } });
  assert.equal(novo.status, 201);
  const token = novo.data.accessToken;
  // O voto com sessão fica na conta: noutro aparelho (outra cookie) já não se vota de novo
  assert.equal((await call('/api/duelos/messi-vs-ronaldo/votos', { method: 'POST', token, body: { lado: 'a' } })).status, 201);
  assert.equal((await call('/api/duelos/messi-vs-ronaldo/votos', { method: 'POST', token, body: { lado: 'b' } })).status, 409);
  const votos = (await call('/api/conta/votos', { token })).data.votos;
  assert.equal(votos.length, 1);
  assert.equal(votos[0].duelo.slug, 'messi-vs-ronaldo');

  assert.equal((await call('/api/conta/perfil', { method: 'PATCH', token, body: { name: 'B' } })).status, 400);
  assert.equal((await call('/api/conta/perfil', { method: 'PATCH', token, body: { name: 'Bruno Silva' } })).data.user.name, 'Bruno Silva');
  assert.equal((await call('/api/super-votos', { method: 'POST', token, body: compra({ qtd: 2 }) })).status, 201);

  const dados = await call('/api/conta/dados', { token });
  assert.match(dados.headers.get('content-disposition'), /attachment/);
  assert.equal(dados.data.conta.email, 'bruno@exemplo.pt');
  assert.equal(dados.data.conta.passwordHash, undefined);
  assert.equal(dados.data.superVotos.length, 1);
  assert.equal(dados.data.superVotos[0].telefone, undefined);
  assert.equal(dados.data.votosGratis.length, 1);

  assert.equal((await call('/api/conta', { method: 'DELETE', token, body: { password: 'errada-errada' } })).status, 400);
  assert.equal((await call('/api/conta', { method: 'DELETE', token, body: { password: 'palavra-passe-longa' } })).status, 204);
  assert.equal((await login('bruno@exemplo.pt', 'palavra-passe-longa')).status, 401);
  assert.equal((await call('/api/conta/votos', { token })).status, 401);
  // A fatura continua no painel, sem ligação à pessoa
  assert.ok((await call('/api/equipa/painel', { token: await staff() })).data.receitaTotal >= 2);
});

test('equipa: editar um duelo e ver a receita dos últimos 14 dias', async () => {
  const token = await staff();
  const p = (await call('/api/equipa/painel', { token })).data;
  assert.equal(p.receitaPorDia.length, 14);
  const d = p.duelos.find((x) => x.slug === 'breaking-bad-vs-game-of-thrones');
  const fim = new Date(Date.parse(d.fim) + 86400000).toISOString();
  const r = await call(`/api/equipa/duelos/${d.id}`, { method: 'PATCH', token, body: { pergunta: 'Qual é o prato mais português de todos?', fim } });
  assert.equal(r.status, 200);
  assert.equal(r.data.duelo.pergunta, 'Qual é o prato mais português de todos?');
  assert.equal(r.data.duelo.fim, fim);
  assert.equal((await call(`/api/equipa/duelos/${d.id}`, { method: 'PATCH', token, body: { fim: new Date(Date.now() - 1000).toISOString() } })).status, 400);
  const fechado = p.duelos.find((x) => x.estado === 'fechado');
  assert.equal((await call(`/api/equipa/duelos/${fechado.id}`, { method: 'PATCH', token, body: { pergunta: 'Outra pergunta qualquer' } })).status, 409);
});

test('temas novos: cartaz para quem não tem fotografia livre, novas categorias e duelos sem foto', async () => {
  const pagina = (await call('/duelos/stableronaldo-vs-jasontheween')).data;
  assert.match(pagina, /class="cartaz cartaz--a"[^>]*aria-label="Cartaz de StableRonaldo"/);
  assert.match(pagina, /cartaz__i" aria-hidden="true">SR</);
  assert.match(pagina, /Sem fotografias com licença livre/);
  assert.match(pagina, /<meta property="og:image" content="[^"]*\/img\/og\.jpg">/, 'sem foto, a partilha usa a imagem geral');
  const criadores = (await call('/api/duelos?categoria=criadores')).data.duelos.map((d) => d.slug).sort();
  assert.deepEqual(criadores, ['kai-cenat-vs-ishowspeed', 'mrbeast-vs-pewdiepie', 'stableronaldo-vs-jasontheween', 'wuant-vs-numeiro']);
  assert.equal((await call('/api/duelos?categoria=nao-existe')).status, 400);
  // O duelo da semana continua a ser o marcado como destaque
  assert.match((await call('/')).data, /id="t-messi-vs-ronaldo"/);

  const token = await staff();
  const novo = { slug: 'ninja-vs-xqc', categoria: 'criadores', tipo: 'diario', pergunta: 'Qual é o melhor streamer de sempre?', inicio: new Date().toISOString(), aNome: 'Ninja Blevins', aFoto: '', bNome: 'xQc', bFoto: '' };
  const r = await call('/api/equipa/duelos', { method: 'POST', token, body: novo });
  assert.equal(r.status, 201);
  assert.equal(r.data.duelo.a.foto, null);
  assert.match((await call('/duelos/ninja-vs-xqc')).data, /cartaz__i" aria-hidden="true">NB</);
});
