// Testes dos fluxos principais, contra a aplicação a correr numa porta livre. Correr com: npm test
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

test('páginas públicas com SEO, JSON-LD e cabeçalhos de segurança', async () => {
  for (const path of ['/', '/duelos', '/duelos?categoria=musica', '/duelos/messi-vs-ronaldo', '/duelos/francesinha-vs-bifana', '/duelos/breaking-bad-vs-game-of-thrones', '/arquivo', '/arquivo?categoria=desporto', '/como-funciona', '/sugerir', '/contacto', '/termos', '/privacidade', '/cookies']) {
    const r = await call(path);
    assert.equal(r.status, 200, path);
    assert.match(r.data, /<link rel="canonical"/, path);
    assert.match(r.data, /<meta property="og:image"/, path);
    assert.match(r.data, /application\/ld\+json/, path);
    assert.match(r.headers.get('content-security-policy'), /script-src 'self'/);
  }
  assert.match((await call('/')).data, /"@type":"WebSite"/);
  assert.match((await call('/duelos/messi-vs-ronaldo')).data, /"@type":"DiscussionForumPosting"/);
  assert.match((await call('/como-funciona')).data, /"@type":"FAQPage"/);
  const fechado = (await call('/duelos/francesinha-vs-bifana')).data;
  assert.match(fechado, /<span>Venceu<\/span> <strong>Francesinha<\/strong>/);
  assert.match(fechado, /foto--venceu/);
  assert.match(fechado, /<figure class="graf">/, 'o duelo fechado tem o gráfico da evolução');
  assert.match((await call('/contacto')).data, /"@type":"ContactPage"/);
  assert.match((await call('/')).data, /data-hd/, 'a pastilha da hora dupla está no cabeçalho');
  assert.equal((await call('/duelos/nao-existe')).status, 404);
  assert.match((await call('/sitemap.xml')).data, /\/duelos\/messi-vs-ronaldo<\/loc>/);
  assert.match((await call('/robots.txt')).data, /Disallow: \/conta\$\n/);
  assert.equal((await call('/conta')).headers.get('x-robots-tag'), 'noindex, nofollow');
  // Um duelo que ainda não abriu não deixa comprar super-votos
  assert.equal((await call('/super-voto/breaking-bad-vs-game-of-thrones')).status, 302);
});

test('voto grátis: um por pessoa em cada duelo, e só em duelos abertos', async () => {
  const antes = (await call('/api/duelos/messi-vs-ronaldo')).data;
  const cookie = antes.cookie ?? (await call('/api/duelos/messi-vs-ronaldo')).cookie;
  const primeiro = await call('/api/duelos/messi-vs-ronaldo', { cookie });
  const v = await call('/api/duelos/messi-vs-ronaldo/votos', { method: 'POST', body: { lado: 'b' }, cookie: primeiro.cookie ?? cookie });
  assert.equal(v.status, 201);
  assert.equal(v.data.meuVoto, 'b');
  assert.equal(v.data.duelo.b.gratis, primeiro.data.duelo.b.gratis + 1);
  assert.equal(v.data.duelo.b.pontos, primeiro.data.duelo.b.pontos + 1);
  const outra = await call('/api/duelos/messi-vs-ronaldo/votos', { method: 'POST', body: { lado: 'a' }, cookie: primeiro.cookie ?? cookie });
  assert.equal(outra.status, 409);
  assert.equal((await call('/api/duelos/messi-vs-ronaldo/votos', { method: 'POST', body: { lado: 'c' } })).status, 400);
  assert.equal((await call('/api/duelos/francesinha-vs-bifana/votos', { method: 'POST', body: { lado: 'a' } })).status, 409);
  assert.equal((await call('/api/duelos/breaking-bad-vs-game-of-thrones/votos', { method: 'POST', body: { lado: 'a' } })).status, 409);
});

test('super-voto: precisa de conta, confirmações e respeita o preço e os pontos', async () => {
  assert.equal((await call('/api/super-votos', { method: 'POST', body: compra() })).status, 401);
  const token = await client();
  const semChecks = await call('/api/super-votos', { method: 'POST', token, body: compra({ maior18: false, semPremio: false, telefone: '12' }) });
  assert.equal(semChecks.status, 400);
  assert.deepEqual(semChecks.data.details.map((d) => d.field).sort(), ['maior18', 'semPremio', 'telefone']);

  const antes = (await call('/api/duelos/nata-vs-berlim')).data.duelo;
  const r = await call('/api/super-votos', { method: 'POST', token, body: compra({ qtd: 3 }) });
  assert.equal(r.status, 201);
  const mult = r.data.order.multiplicador;
  assert.equal(r.data.order.euros, 3);
  assert.equal(r.data.order.pontos, 3 * 10 * mult);
  assert.equal(r.data.order.teste, true);
  assert.equal(r.data.duelo.a.super, antes.a.super + 3);
  assert.equal(r.data.duelo.a.pontos, antes.a.pontos + 30 * mult);
  assert.equal(r.data.order.telefone, undefined, 'o telefone não volta para o browser');

  const hist = await call('/api/conta/resumo', { token });
  assert.ok(hist.data.compras.some((c) => c.numero === r.data.order.numero));
  // A equipa não compra super-votos
  assert.equal((await call('/api/super-votos', { method: 'POST', token: await staff(), body: compra() })).status, 403);
  // Um duelo fechado não recebe super-votos
  assert.equal((await call('/api/super-votos', { method: 'POST', token, body: compra({ slug: 'federer-vs-nadal' }) })).status, 409);
});

test('contas só para maiores de 18, limite diário e pausa', async () => {
  const novo = (nascimento, email) => call('/api/auth/registar', { method: 'POST', body: { name: 'Teste', email, nascimento, aceito: true, password: 'palavra-passe-longa', startedAt: Date.now() - 5000 } });
  const menor = await novo(anos(16), 'menor@exemplo.pt');
  assert.equal(menor.status, 400);
  assert.equal(menor.data.details[0].field, 'nascimento');
  const semTermos = await call('/api/auth/registar', { method: 'POST', body: { name: 'Teste', email: 'x@exemplo.pt', nascimento: anos(30), aceito: false, password: 'palavra-passe-longa', startedAt: Date.now() - 5000 } });
  assert.equal(semTermos.status, 400);

  const conta = await novo(anos(25), 'adulto@exemplo.pt');
  assert.equal(conta.status, 201);
  const token = conta.data.accessToken;
  assert.equal(conta.data.user.passwordHash, undefined);

  // Limite de 5 €: compra de 5 passa, a seguinte já não
  assert.equal((await call('/api/conta/limite', { method: 'PATCH', token, body: { limiteDiario: 5 } })).status, 200);
  assert.equal((await call('/api/conta/limite', { method: 'PATCH', token, body: { limiteDiario: 500 } })).status, 400);
  assert.equal((await call('/api/super-votos', { method: 'POST', token, body: compra({ qtd: 5 }) })).status, 201);
  const passa = await call('/api/super-votos', { method: 'POST', token, body: compra({ qtd: 1 }) });
  assert.equal(passa.status, 409);
  assert.match(passa.data.error, /limite/);
  assert.equal((await call('/api/super-votos', { method: 'POST', token, body: compra({ qtd: 51 }) })).status, 400);

  // Pausa: bloqueia compras e não deixa subir o limite
  assert.equal((await call('/api/conta/pausa', { method: 'POST', token, body: { confirmo: false } })).status, 400);
  const p = await call('/api/conta/pausa', { method: 'POST', token, body: { confirmo: true } });
  assert.equal(p.status, 200);
  assert.ok(p.data.limites.pausaAte);
  assert.equal((await call('/api/conta/limite', { method: 'PATCH', token, body: { limiteDiario: 50 } })).status, 409);
});

test('equipa: cria duelos, marca horas duplas (super-votos a dobrar) e encerra', async () => {
  const token = await staff();
  assert.equal((await call('/api/equipa/painel', { token: await client() })).status, 403);
  const painel = await call('/api/equipa/painel', { token });
  assert.equal(painel.status, 200);
  assert.ok(painel.data.receitaTotal > 0);

  const novo = { slug: 'federer-vs-messi', categoria: 'futebol', tipo: 'diario', pergunta: 'Quem tem mais classe?', inicio: new Date().toISOString(), aNome: 'Federer', aFoto: 'federer', bNome: 'Messi', bFoto: 'messi' };
  const criado = await call('/api/equipa/duelos', { method: 'POST', token, body: novo });
  assert.equal(criado.status, 201);
  assert.equal(criado.data.duelo.estado, 'aberto');
  assert.equal((await call('/api/equipa/duelos', { method: 'POST', token, body: novo })).status, 409);
  assert.equal((await call('/api/equipa/duelos', { method: 'POST', token, body: { ...novo, slug: 'Mau Endereco', aFoto: 'nao-existe' } })).status, 400);
  assert.equal((await call('/api/equipa/duelos', { method: 'POST', token, body: { ...novo, slug: 'iguais', bFoto: 'federer' } })).status, 400);

  // Hora dupla especial a começar agora: o super-voto passa a valer 20 pontos
  const ev = await call('/api/equipa/horas-duplas', { method: 'POST', token, body: { inicio: new Date().toISOString(), horas: 1, nota: 'Teste' } });
  assert.equal(ev.status, 201);
  assert.equal((await call('/api/hora-dupla')).data.horaDupla.ativa, true);
  const sv = await call('/api/super-votos', { method: 'POST', token: await client(), body: compra({ slug: 'federer-vs-messi', lado: 'b', qtd: 1 }) });
  assert.equal(sv.status, 201);
  assert.equal(sv.data.order.pontos, 20);
  assert.equal(sv.data.duelo.b.pontos, 20);
  assert.equal((await call(`/api/equipa/horas-duplas/${ev.data.evento.id}`, { method: 'DELETE', token })).status, 204);

  const fim = await call(`/api/equipa/duelos/${criado.data.duelo.id}/encerrar`, { method: 'POST', token });
  assert.equal(fim.status, 200);
  assert.equal(fim.data.duelo.estado, 'fechado');
  assert.equal(fim.data.duelo.vencedor, 'b');
});

test('sessão: refresh token roda e um token reutilizado termina a sessão', async () => {
  const r = await login('cliente@duelos.exemplo', 'duelos-cliente-2026');
  assert.match(r.cookie, /^duelos_refresh=/);
  const um = await call('/api/auth/refresh', { method: 'POST', cookie: r.cookie });
  assert.equal(um.status, 200);
  assert.equal((await call('/api/auth/refresh', { method: 'POST', cookie: r.cookie })).status, 401);
  assert.equal((await call('/api/auth/refresh', { method: 'POST', cookie: um.cookie })).status, 401);
  assert.equal((await login('cliente@duelos.exemplo', 'errada-errada')).status, 401);
});
