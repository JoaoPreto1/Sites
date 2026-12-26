import test from 'node:test';
import assert from 'node:assert/strict';
import { app } from '../src/app.js';
import { livre, vista, salaEm, Caminhos, TRANCADAS, trancar, destrancar } from '../mundo/mapa.js';
import { ESCONDERIJOS, esconder } from '../mundo/esconderijos.js';
import { DOCUMENTOS, PECAS, VOLTAS, COTOS, NOMES, NOME_CERTO, OBJETIVOS, MELODIA, HORA_CERTA } from '../mundo/historia.js';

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
  for (const [x, z] of [[0, -16], [0, -31], [4, -7.5], [8, -14], [4.5, -22], [15, -3], [15, -14], [12, -31], [24, -4], [24, -13], [21, -25], [28, -31.5]]) assert.ok(c.distancia(x, z) < 90, `${x}, ${z}`);
});
test('as portas trancadas fecham mesmo o caminho até serem abertas', () => {
  TRANCADAS.forEach(trancar); const c = new Caminhos(0.27); c.apontar(0, 5.5); assert.equal(c.distancia(15, -17) < 200, false); assert.equal(c.distancia(12, -31) < 200, false); assert.ok(c.distancia(15, -3) < 90);
  destrancar(TRANCADAS[0]); c.refazer(); c.apontar(0, 5.5); assert.ok(c.distancia(15, -17) < 90); assert.equal(c.distancia(12, -31) < 200, false);
  TRANCADAS.slice(1).forEach(destrancar);
});
test('as chaves e os enigmas não ficam atrás da porta que abrem', () => {
  assert.equal(salaEm(...[DOCUMENTOS.relojoeiro, DOCUMENTOS.ementa].map((d) => d.pos)[0].filter((_, i) => i !== 1)), 'musica'); assert.equal(salaEm(DOCUMENTOS.ementa.pos[0], DOCUMENTOS.ementa.pos[2]), 'jantar');
  assert.match(DOCUMENTOS.ementa.texto.join(' '), /dez para as três/); assert.deepEqual(HORA_CERTA, { h: 2, m: 50 }); assert.equal(MELODIA.length, 5);
  for (const id of ['irma']) assert.equal(salaEm(DOCUMENTOS[id].pos[0], DOCUMENTOS[id].pos[2]), 'espelhos');
});
test('cada objeto está dentro de uma sala e ao alcance', () => {
  const pos = [...Object.values(DOCUMENTOS).map((d) => d.pos), ...Object.values(COTOS), ...PECAS[3].map((p) => p.pos), ...Object.values(ESCONDERIJOS).map((e) => e.pos)];
  for (const [x, , z] of pos) { assert.ok(salaEm(x, z), `${x}, ${z}`); let perto = false; for (let a = 0; a < 6.3 && !perto; a += 0.3) for (const r of [0.6, 0.9, 1.2, 1.5]) if (livre(x + Math.cos(a) * r, z + Math.sin(a) * r, 0.27)) perto = true; assert.ok(perto, `inalcançável: ${x}, ${z}`); }
});
test('os azulejos calham em sítios diferentes e sempre na sala certa', () => {
  for (let i = 0; i < 300; i++) { const { onde, surpresas } = esconder(), l = Object.values(onde); assert.equal(l.length, 16); assert.equal(new Set(l).size, 16); for (const k of l) assert.ok(ESCONDERIJOS[k] && !surpresas[k]); }
  for (const [k, e] of Object.entries(ESCONDERIJOS)) assert.equal(salaEm(e.pos[0], e.pos[2]), e.sala, k);
});
test('as torneiras batem certo com o caderno do jardineiro', () => { assert.equal(VOLTAS[0] + VOLTAS[1] + VOLTAS[2], 5); assert.equal(VOLTAS[1], 0); assert.equal(VOLTAS[2], VOLTAS[0] + 1); });
test('as paredes tapam a vista e as portas deixam ver', () => {
  assert.equal(vista(0, -14, 5, -6), false); assert.equal(vista(0, -6, 5, -6), true); assert.equal(vista(0, -1, 0, -31), true);
});
test('a Dama não consegue entrar no atelier', () => {
  const c = new Caminhos(0.34, (x, z) => z < 0.05); c.apontar(0, -0.5); const s = c.seguinte(0, -2);
  assert.ok(s[1] < 0.05); for (let i = 0; i < c.ok.length; i++) if (c.ok[i]) assert.ok(c.centro(i % Caminhos.NX, (i / Caminhos.NX) | 0)[1] < 0.05);
});
test('a história está completa', () => {
  for (const n of Object.values(NOME_CERTO)) assert.ok(NOMES.includes(n)); assert.equal(Object.keys(OBJETIVOS).length, 7);
  assert.match(DOCUMENTOS.irma.texto.join(' '), /Leonor/); assert.match(DOCUMENTOS.menina.texto.join(' '), /Mariana/); assert.match(DOCUMENTOS.razao.texto.join(' '), /Constança/);
  for (const n of [2, 3, 5, 7]) assert.equal(new Set(PECAS[n].map((p) => p.celula)).size, PECAS[n].length);
});

// Níveis 2 e 3. Cada um troca o mapa inteiro, por isso ficam para o fim.
const alcanca = (c, x, z) => { for (let a = 0; a < 6.3; a += 0.2) for (const r of [0.5, 0.8, 1.1, 1.4]) { const px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r; if (livre(px, pz, 0.27) && c.distancia(px, pz) < 200) return true; } return false; };
test('nas caves chega-se a tudo, e à carvoaria só com a chave', async () => {
  const { definirMapa, TRANCADAS: portas } = await import('../mundo/mapa.js'), { CAVES, SITIOS, ARMARIOS, DOCS, PIPAS, ANO_CERTO, ouvir } = await import('../mundo/caves.js');
  definirMapa(CAVES); const { TRANCADAS: t } = await import('../mundo/mapa.js'); assert.equal(t.length, 2); assert.ok(portas);
  t.forEach(trancar); const c = new Caminhos(0.27); c.apontar(0, 1); assert.equal(c.distancia(8, -30) < 200, false); t.forEach(destrancar); c.refazer(); c.apontar(0, 1);
  for (const p of [...Object.values(SITIOS).map((s) => s.pos), ...Object.values(DOCS).map((d) => d.pos), ...PIPAS.map((p) => p.pos)]) assert.ok(alcanca(c, p[0], p[2]), p.join());
  assert.ok(Object.keys(ARMARIOS).length >= 5); assert.equal(PIPAS.filter((p) => p.ano === ANO_CERTO).length, 1);
  assert.equal(new Set([...Object.keys(SITIOS), ...Object.keys(DOCS)]).size, Object.keys(SITIOS).length + Object.keys(DOCS).length);
  assert.ok(ouvir(3, 9) && !ouvir(30, 9));
});
test('no cemitério há quatro filhos, campas ao alcance e luz que denuncia', async () => {
  const { definirMapa } = await import('../mundo/mapa.js'), { CEMITERIO, LUGARES, DEFUNTOS, DOCS, baralhar, alcanceVista } = await import('../mundo/cemiterio.js');
  definirMapa(CEMITERIO); const c = new Caminhos(0.27); c.apontar(0, 3);
  for (const [x, z] of [...LUGARES, ...Object.values(DOCS).map((d) => [d.pos[0], d.pos[2]])]) assert.ok(alcanca(c, x, z), `${x}, ${z}`);
  assert.equal(LUGARES.length, 12); assert.equal(Object.keys(DEFUNTOS).length, 12); assert.equal(Object.values(DEFUNTOS).filter((d) => d.filho).length, 4);
  assert.deepEqual([...baralhar()].sort(), Object.keys(DEFUNTOS).sort());
  assert.ok(alcanceVista({ luz: true, modo: 'parado' }) > 3 * alcanceVista({ luz: false, modo: 'correr' })); assert.ok(alcanceVista({ luz: false, modo: 'devagar' }) < alcanceVista({ luz: false, modo: 'andar' }));
});
