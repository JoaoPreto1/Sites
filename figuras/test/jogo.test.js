import test from 'node:test';
import assert from 'node:assert/strict';
import { app } from '../src/app.js';
import { livre, vista, salaEm, Caminhos } from '../mundo/mapa.js';
import { DOCUMENTOS, PECAS, COTOS, NOMES, NOME_CERTO, OBJETIVOS } from '../mundo/historia.js';

const com = async (f) => { const s = app.listen(0); try { await f(`http://localhost:${s.address().port}`); } finally { s.close(); } };

test('a página inicial tem SEO, dados estruturados e CSP sem scripts inline', () => com(async (u) => {
  const r = await fetch(u), h = await r.text();
  assert.equal(r.status, 200);
  assert.match(h, /<link rel="canonical"/); assert.doesNotMatch(h, /\{\{SITE\}\}/);
  assert.equal(JSON.parse(h.match(/ld\+json">(.*?)<\/script>/s)[1])['@type'], 'VideoGame');
  assert.match(r.headers.get('content-security-policy'), /script-src 'self'(;|$)/);
}));
test('robots, sitemap, jogo e página de erro', () => com(async (u) => {
  assert.match(await (await fetch(`${u}/robots.txt`)).text(), /Sitemap/);
  assert.match(await (await fetch(`${u}/sitemap.xml`)).text(), /<loc>/);
  assert.equal((await fetch(`${u}/jogo/app.js`)).status, 200);
  assert.equal((await fetch(`${u}/nada`)).status, 404);
}));
test('todas as salas se ligam a pé', () => {
  const c = new Caminhos(0.27); c.apontar(0, 5.5);
  for (const [x, z] of [[0, -16], [0, -31], [4, -7.5], [8, -14], [4.5, -22]]) assert.ok(c.distancia(x, z) < 90, `${x}, ${z}`);
});
test('cada objeto está dentro de uma sala e ao alcance', () => {
  const pos = [...Object.values(DOCUMENTOS).map((d) => d.pos), ...Object.values(COTOS), ...PECAS[3].map((p) => p.pos), ...PECAS[7].map((p) => p.pos)];
  for (const [x, , z] of pos) { assert.ok(salaEm(x, z), `${x}, ${z}`); let perto = false; for (let a = 0; a < 6.3 && !perto; a += 0.3) for (const r of [0.6, 0.9, 1.2, 1.5]) if (livre(x + Math.cos(a) * r, z + Math.sin(a) * r, 0.27)) perto = true; assert.ok(perto, `inalcançável: ${x}, ${z}`); }
});
test('as paredes tapam a vista e as portas deixam ver', () => {
  assert.equal(vista(0, -14, 5, -6), false); assert.equal(vista(0, -6, 5, -6), true); assert.equal(vista(0, -1, 0, -31), true);
});
test('a Dama não consegue entrar no atelier', () => {
  const c = new Caminhos(0.34, (x, z) => z < 0.05); c.apontar(0, -0.5); const s = c.seguinte(0, -2);
  assert.ok(s[1] < 0.05); for (let i = 0; i < c.ok.length; i++) if (c.ok[i]) assert.ok(c.centro(i % 43, (i / 43) | 0)[1] < 0.05);
});
test('a história está completa', () => {
  assert.ok(NOMES.includes(NOME_CERTO)); assert.equal(Object.keys(OBJETIVOS).length, 8); assert.match(DOCUMENTOS.irma.texto.join(' '), /Leonor/);
  for (const n of [3, 7]) assert.equal(new Set(PECAS[n].map((p) => p.celula)).size, PECAS[n].length);
});
