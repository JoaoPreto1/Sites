// Testes dos fluxos principais, contra a aplicação a correr numa porta livre. Correr com: npm test
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { app } from '../src/app.js';
import * as P from '../src/services/plan.service.js';
import { bySlug } from '../src/data/catalogo.js';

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
const tiago = async () => (await login('tiago@pulso.exemplo', 'pulso-tiago-2026')).data.accessToken;
const equipa = async () => (await login('equipa@pulso.exemplo', 'pulso-equipa-2026')).data.accessToken;

const perfil = (extra = {}) => ({ peso: 72, condicao: 'algum', esforco: 'moderado', objetivo: 'forca', limitacoes: [], material: [], dias: [1, 3, 5], minutos: 30, semanas: 6, ...extra });

test('páginas públicas com SEO, JSON-LD e cabeçalhos de segurança', async () => {
  for (const path of ['/', '/exercicios', '/exercicios/81', '/criar', '/sincronizar', '/creditos']) {
    const r = await call(path);
    assert.equal(r.status, 200, path);
    assert.match(r.data, /<link rel="canonical"/, path);
    assert.match(r.data, /<meta property="og:image"/, path);
    assert.match(r.data, /application\/ld\+json/, path);
    assert.match(r.headers.get('content-security-policy'), /script-src 'self'/);
    assert.doesNotMatch(r.data, /<script>(?!<\/script>)/, `script inline em ${path}`);
  }
  assert.match((await call('/')).data, /"@type":"WebApplication"/);
  assert.match((await call('/exercicios/81')).data, /"@type":"HowTo"/);
  assert.match((await call('/sincronizar')).data, /"@type":"FAQPage"/);
  assert.equal((await call('/exercicios/99999999')).status, 404);
  assert.match((await call('/sitemap.xml')).data, /\/exercicios\/81<\/loc>/);
  assert.match((await call('/robots.txt')).data, /Disallow: \/cal\//);
  assert.equal((await call('/hoje')).headers.get('x-robots-tag'), 'noindex, nofollow');
  const m = (await call('/manifest.webmanifest')).data;
  assert.equal(m.display, 'standalone');
  assert.ok(m.icons.some((i) => i.purpose === 'maskable'));
});

test('as imagens da wger só passam para ids que existem', async () => {
  assert.equal((await call('/img/wger/1-320.webp')).status, 404);
  assert.equal((await call('/img/wger/abc.webp')).status, 404);
});

test('o plano respeita o material, as limitações e o tempo', () => {
  const p = P.gerarPlano(perfil({ limitacoes: ['joelho', 'sem-saltos'], minutos: 20 }), { hoje: '2026-12-03' });
  assert.equal(p.dias.length, 3);
  assert.deepEqual(
    p.dias.map((d) => d.diaSemana),
    [1, 3, 5],
  );
  for (const d of p.dias) {
    assert.equal(d.blocos.principal.length, 4);
    for (const it of Object.values(d.blocos).flat()) {
      const ex = bySlug.get(it.slug);
      // Só com o corpo (mais parede e cadeira): nada que precise de halteres, barra ou elástico
      assert.ok(ex.material.some((m) => ['corpo', 'parede', 'cadeira'].includes(m)), `${it.slug} precisa de material`);
      assert.ok(!ex.impacto, `${it.slug} tem saltos`);
      if (ex.carga.includes('joelho')) assert.equal(ex.nivel, 1, `${it.slug} é pesado para o joelho`);
    }
  }
  const com = P.gerarPlano(perfil({ material: ['halteres', 'barra'], condicao: 'ativo' }), { hoje: '2026-12-03' });
  const slugs = com.dias.flatMap((d) => d.blocos.principal.map((i) => i.slug));
  assert.ok(slugs.some((s) => bySlug.get(s).material.includes('halteres') || bySlug.get(s).material.includes('barra')), 'devia usar o material que tem');
  // Começa a uma quinta: na primeira semana só conta a sexta (1 + 5 × 3)
  assert.equal(P.sessoes(com).length, 16);
});

test('mudar um treino de dia não mexe nas semanas que já passaram', () => {
  const p = P.gerarPlano(perfil(), { hoje: '2026-11-16' });
  const antes = P.sessoes(p).filter((s) => s.data < '2026-12-03');
  const a = p.dias[0].id;
  P.mudarDia(p, a, 4, '2026-12-03');
  const depois = P.sessoes(p);
  assert.deepEqual(
    depois.filter((s) => s.data < '2026-12-03'),
    antes,
  );
  // Nesta semana a segunda já passou: o treino A não se repete à quinta
  assert.ok(!depois.some((s) => s.data === '2026-12-03'));
  assert.ok(depois.some((s) => s.data === '2026-12-10' && s.diaId === a));
  assert.throws(() => P.mudarDia(p, a, 3), /Já tens um treino/);
});

test('objetivos novos e regras de segurança', async () => {
  const base = { ...perfil(), limitacoes: [], saude: [], foco: [] };
  // Ganhar massa: pelo menos 3 séries e entre 8 e 12 repetições nos exercícios de repetições
  const massa = P.gerarPlano({ ...base, condicao: 'ativo', objetivo: 'massa' });
  for (const it of massa.dias.flatMap((d) => d.blocos.principal)) {
    assert.ok(it.series >= 3);
    if (it.unidade === 'reps') assert.ok(it.alvo >= 8 && it.alvo <= 12, `${it.slug}: ${it.alvo}`);
  }
  assert.ok(massa.notas.some((n) => n.includes('115 g')), 'proteína calculada a partir do peso (72 × 1,6)');
  // Ganhar peso também fala de comer mais
  assert.ok(P.gerarPlano({ ...base, objetivo: 'ganhar-peso' }).notas.some((n) => n.includes('comer um pouco mais')));
  // Saúde com cautela: plano leve, nível 1, sem saltos e aviso para ir ao médico
  const cuidado = P.gerarPlano({ ...base, condicao: 'ativo', esforco: 'intenso', saude: ['tonturas'] });
  assert.ok(cuidado.alerta?.includes('médico'));
  for (const it of cuidado.dias.flatMap((d) => d.blocos.principal)) {
    const ex = bySlug.get(it.slug);
    assert.ok(ex.nivel === 1 && !ex.impacto && it.series === 2, it.slug);
  }
  // Gravidez: nada deitado de costas ou de barriga para baixo
  const gravida = P.gerarPlano({ ...base, objetivo: 'geral', saude: ['gravidez'] });
  assert.ok(gravida.dias.flatMap((d) => Object.values(d.blocos).flat()).every((it) => !bySlug.get(it.slug).posicao));
  // 65 ou mais: equilíbrio em todos os treinos e sem saltos
  const senior = P.gerarPlano({ ...base, objetivo: 'geral', idade: 70 });
  assert.ok(senior.dias.every((d) => d.blocos.principal.some((it) => bySlug.get(it.slug).equilibrio)));
  // Aquecimento com movimento e alongamentos parados no fim
  for (const d of massa.dias) {
    assert.ok(d.blocos.aquecimento.length >= 3);
    assert.ok(d.blocos.aquecimento.slice(1).every((it) => bySlug.get(it.slug).dinamico));
    assert.ok(d.blocos.alongar.every((it) => !bySlug.get(it.slug).dinamico));
  }
  // Foco: a zona escolhida abre todos os treinos
  const foco = P.gerarPlano({ ...base, foco: ['costas'] });
  assert.ok(foco.dias.every((d) => bySlug.get(d.blocos.principal[0].slug).padrao === 'puxar'));
  // Progressão: adaptação na 1.ª semana, semana leve na 4.ª, travada com esforço 9+ ou dor
  const r = P.ritmo({ semanas: 8 }, [{ semana: 2, esforco: 9 }, { semana: 5, esforco: 6, dor: 'articulacao' }]);
  assert.deepEqual(r.map((x) => x.tipo), ['adaptacao', 'normal', 'normal', 'leve', 'normal', 'normal', 'normal', 'normal']);
  assert.deepEqual(r.map((x) => x.degrau), [0, 1, 1, 1, 2, 2, 3, 4]);
  assert.equal(r[2].travada, 'esforco');
  assert.equal(r[5].travada, 'dor');
  const it = { series: 3, alvo: 10, passo: 1 };
  assert.equal(P.seriesNaSemana(it, r[0]), 2);
  assert.equal(P.seriesNaSemana(it, r[1]), 3);
  assert.equal(P.alvoNaSemana(it, r[7]), 14);
  // Validação das perguntas novas
  const mau = await call('/api/planos/gerar', { method: 'POST', body: { ...base, idade: 12, saude: ['xpto'], foco: ['a', 'b', 'c', 'd'] } });
  assert.equal(mau.status, 400);
  assert.deepEqual([...new Set(mau.data.details.map((d) => d.field.replace(/\[\d+\]/, '')))], ['idade', 'saude', 'foco']);
  const bom = await call('/api/planos/gerar', { method: 'POST', body: { ...base, idade: 40, saude: ['ossos'], foco: ['barriga'], objetivo: 'postura' } });
  assert.equal(bom.status, 200);
  assert.equal(bom.data.ritmo.length, 6);
  const ex = Object.values(bom.data.exercicios).find((e) => e.facil);
  assert.ok(ex.cuidado && ex.facil.nome);
});

test('sem material, nunca entra um exercício que precise dele', async () => {
  const base = { ...perfil(), limitacoes: [], saude: [], foco: [], material: [] };
  const permitido = new Set(['corpo', 'parede', 'cadeira']);
  for (const objetivo of ['massa', 'ganhar-peso', 'forca', 'perder-peso', 'resistencia', 'postura', 'mobilidade', 'equilibrio', 'geral'])
    for (const condicao of ['parado', 'algum', 'ativo'])
      for (const minutos of [15, 45]) {
        const p = P.gerarPlano({ ...base, objetivo, condicao, minutos, foco: ['costas', 'peito'] });
        for (const it of p.dias.flatMap((d) => Object.values(d.blocos).flat()))
          assert.ok(bySlug.get(it.slug).material.some((m) => permitido.has(m)), `${objetivo}/${condicao}: ${it.slug}`);
      }
  // Trocar ou juntar um exercício sem ter o material é recusado
  const reg = await call('/api/auth/registar', { method: 'POST', body: { name: 'Sem Pesos', email: 'sem@teste.exemplo', password: 'palavra-de-teste-2', startedAt: Date.now() - 10000 } });
  const token = reg.data.accessToken;
  const criado = await call('/api/planos', { method: 'POST', token, body: base });
  const dia = criado.data.plano.dias[0];
  const empurrar = dia.blocos.principal.find((i) => bySlug.get(i.slug).padrao === 'empurrar');
  const troca = await call(`/api/plano/dias/${dia.id}/itens/${empurrar.id}/trocar`, { method: 'POST', token, body: { slug: 'supino-chao' } });
  assert.equal(troca.status, 400);
  assert.match(troca.data.error ?? troca.data.message, /precisas de/);
  assert.equal((await call(`/api/plano/dias/${dia.id}/itens`, { method: 'POST', token, body: { slug: 'remada-halter' } })).status, 400);
  // No pacote, os exercícios com objeto dizem o que se usa
  const comPeso = await call('/api/planos/gerar', { method: 'POST', body: { ...base, material: ['garrafas'], objetivo: 'massa' } });
  assert.ok(Object.values(comPeso.data.exercicios).some((e) => e.usa === 'Garrafas de água'));
});

test('pré-visualização sem conta e validação do perfil', async () => {
  const r = await call('/api/planos/gerar', { method: 'POST', body: perfil() });
  assert.equal(r.status, 200);
  assert.equal(r.data.plano.dias.length, 3);
  assert.ok(Object.values(r.data.minutos).every((m) => m > 10 && m < 60));
  const mau = await call('/api/planos/gerar', { method: 'POST', body: perfil({ peso: 12, dias: [], material: ['piano'] }) });
  assert.equal(mau.status, 400);
  assert.ok(mau.data.details.length >= 3);
});

test('entrar, refresh com rotação e sair', async () => {
  const bad = await login('tiago@pulso.exemplo', 'errada-errada');
  assert.equal(bad.status, 401);
  const ok = await login('tiago@pulso.exemplo', 'pulso-tiago-2026');
  assert.equal(ok.status, 200);
  assert.equal(ok.data.user.passwordHash, undefined);
  assert.equal(ok.data.user.calToken, undefined);
  const r1 = await call('/api/auth/refresh', { method: 'POST', cookie: ok.cookie });
  assert.equal(r1.status, 200);
  assert.notEqual(r1.cookie, ok.cookie);
  // O refresh antigo já não serve (rotação)
  assert.equal((await call('/api/auth/refresh', { method: 'POST', cookie: ok.cookie })).status, 401);
  assert.equal((await call('/api/plano')).status, 401);
  const reg = await call('/api/auth/registar', { method: 'POST', body: { name: 'Teste', email: 'novo@pulso.exemplo', password: 'uma-palavra-longa', startedAt: Date.now() } });
  assert.equal(reg.status, 400, 'formulário preenchido depressa demais é recusado');
});

test('criar conta, guardar plano, personalizar e seguir o treino', async () => {
  const reg = await call('/api/auth/registar', { method: 'POST', body: { name: 'Rita Teste', email: 'rita@teste.exemplo', password: 'palavra-de-teste-1', startedAt: Date.now() - 10000 } });
  assert.equal(reg.status, 201);
  const token = reg.data.accessToken;
  assert.equal((await call('/api/plano', { token })).status, 404);

  const criado = await call('/api/planos', { method: 'POST', token, body: perfil({ material: ['mochila', 'elastico'], dias: [2, 4] }) });
  assert.equal(criado.status, 201);
  const dia = criado.data.plano.dias[0];
  const it = dia.blocos.principal[0];

  // Séries e descanso
  const aj = await call(`/api/plano/dias/${dia.id}/itens/${it.id}`, { method: 'PATCH', token, body: { series: 5, descanso: 90 } });
  assert.equal(aj.data.resultado.series, 5);
  assert.equal((await call(`/api/plano/dias/${dia.id}/itens/${it.id}`, { method: 'PATCH', token, body: { series: 20 } })).status, 400);

  // Trocar por uma alternativa do mesmo tipo
  const { alternativas } = (await call(`/api/plano/alternativas/${it.slug}`, { token })).data;
  assert.ok(alternativas.length);
  assert.ok(alternativas.every((a) => bySlug.get(a.slug).padrao === bySlug.get(it.slug).padrao));
  const troca = await call(`/api/plano/dias/${dia.id}/itens/${it.id}/trocar`, { method: 'POST', token, body: { slug: alternativas[0].slug } });
  assert.equal(troca.data.resultado.slug, alternativas[0].slug);

  // Mudar de dia e o conflito com outro treino
  assert.equal((await call(`/api/plano/dias/${dia.id}`, { method: 'PATCH', token, body: { diaSemana: 6 } })).status, 200);
  assert.equal((await call(`/api/plano/dias/${dia.id}`, { method: 'PATCH', token, body: { diaSemana: 4 } })).status, 409);

  // Juntar e tirar exercícios
  const add = await call(`/api/plano/dias/${dia.id}/itens`, { method: 'POST', token, body: { slug: 'prancha' } });
  assert.equal(add.status, 201);
  assert.equal((await call(`/api/plano/dias/${dia.id}/itens`, { method: 'POST', token, body: { slug: 'prancha' } })).status, 409);
  assert.equal((await call(`/api/plano/dias/${dia.id}/itens/${add.data.resultado.id}`, { method: 'DELETE', token })).status, 200);

  // Sem material: os exercícios que precisavam dele são trocados
  const semMat = await call('/api/plano/material', { method: 'PATCH', token, body: { material: [] } });
  for (const d of semMat.data.plano.dias) for (const x of d.blocos.principal) assert.ok(bySlug.get(x.slug).material.some((m) => ['corpo', 'parede', 'cadeira'].includes(m)), x.slug);

  // Registar o primeiro treino (o plano começa hoje ou no próximo dia de treino)
  const sessao = semMat.data.sessoes[0];
  const treino = (await call(`/api/treino?data=${sessao.data}`, { token })).data;
  const itens = treino.treino.dia.blocos.principal.map((x) => ({ itemId: x.id, slug: x.slug, unidade: x.unidade, series: [10, 9] }));
  const futuro = sessao.data > semMat.data.hoje;
  const gravado = await call(`/api/registos/${sessao.data}`, { method: 'PUT', token, body: { diaId: sessao.diaId, itens, esforco: 7, sensacao: 'bem', notas: 'ok', duracao: 25 } });
  if (futuro) assert.equal(gravado.status, 400, 'não se regista um treino do futuro');
  else {
    assert.equal(gravado.status, 201);
    const prog = (await call('/api/progresso', { token })).data;
    assert.equal(prog.total.feitas, 1);
    assert.equal(prog.historico[0].esforco, 7);
  }
  assert.equal((await call('/api/registos/2026-02-30', { method: 'PUT', token, body: { diaId: 'x', itens } })).status, 400);
});

test('registo do Tiago, CSV, calendário, exportar e importar', async () => {
  const token = await tiago();
  const pac = (await call('/api/plano', { token })).data;
  const passada = pac.sessoes.filter((s) => s.data <= pac.hoje).at(-1);
  const treino = (await call(`/api/treino?data=${passada.data}`, { token })).data;
  const itens = treino.treino.dia.blocos.principal.map((x) => ({ itemId: x.id, slug: x.slug, unidade: x.unidade, series: [12, 12, 11] }));
  assert.ok([200, 201].includes((await call(`/api/registos/${passada.data}`, { method: 'PUT', token, body: { diaId: passada.diaId, itens, esforco: 6 } })).status));
  // Uma data fora do plano não aceita registo
  const descanso = '2026-01-01';
  assert.equal((await call(`/api/registos/${descanso}`, { method: 'PUT', token, body: { diaId: passada.diaId, itens } })).status, 400);

  const csv = await call('/api/registos.csv', { token });
  assert.match(csv.headers.get('content-type'), /text\/csv/);
  assert.match(csv.data, /^﻿?data;semana;exercicio;serie;valor/);

  const ics = await call('/api/plano.ics', { token });
  assert.match(ics.data, /BEGIN:VCALENDAR/);
  assert.match(ics.data, /TRIGGER:-PT10M/);
  const { url } = (await call('/api/calendario', { token })).data;
  const caminho = new URL(url).pathname;
  assert.equal((await call(caminho)).status, 200);
  await call('/api/calendario/novo', { method: 'POST', token });
  assert.equal((await call(caminho)).status, 404, 'o link antigo deixa de funcionar');

  const exp = (await call('/api/exportar.json', { token })).data;
  assert.equal(exp.formato, 'pulso');
  assert.equal(exp.plano.userId, undefined);
  const imp = await call('/api/importar', { method: 'POST', token, body: exp });
  assert.equal(imp.status, 201);
  assert.equal(imp.data.importados, exp.registos.length);
  const mau = await call('/api/importar', { method: 'POST', token, body: { ...exp, plano: { ...exp.plano, semanas: 99 } } });
  assert.equal(mau.status, 400);
});

test('equipa: resumo, perfis e desativar uma conta', async () => {
  const token = await equipa();
  assert.equal((await call('/api/plano', { token })).status, 403);
  const r = (await call('/api/equipa/resumo', { token })).data;
  assert.ok(r.wger.total > 400);
  assert.ok(r.pessoas.every((p) => p.passwordHash === undefined));
  const t = r.pessoas.find((p) => p.email === 'tiago@pulso.exemplo');
  assert.equal((await call(`/api/equipa/pessoas/${t.id}`, { method: 'PATCH', token, body: { active: false } })).status, 200);
  assert.equal((await login('tiago@pulso.exemplo', 'pulso-tiago-2026')).status, 401, 'conta desativada não entra');
  await call(`/api/equipa/pessoas/${t.id}`, { method: 'PATCH', token, body: { active: true } });
  assert.equal((await login('tiago@pulso.exemplo', 'pulso-tiago-2026')).status, 200);
  assert.equal((await call('/api/equipa/resumo', { token: await tiago() })).status, 403);
});
