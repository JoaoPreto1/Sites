import test from 'node:test';
import assert from 'node:assert/strict';
import { app } from '../src/app.js';
import { horarioLocal } from '../public/js/ficha-local.js';

const com = async (f) => { const s = app.listen(0); await new Promise((r) => s.once('listening', r)); try { await f(`http://localhost:${s.address().port}`); } finally { s.close(); s.closeAllConnections(); } };
const horas = (html) => [...html.matchAll(/<span>([^<]*)<small>Horário, (\d\d:\d\d)/g)].map((m) => `${m[1]} ${m[2]}`);

test('sem o servidor, as fichas feitas no aparelho dizem o mesmo que ele', () => com(async (u) => {
  const h = horarioLocal(await (await fetch(`${u}/api/horarios`)).json());
  for (const s of ['estacao/marques', 'estacao/trindade', 'gare/porto-campanha']) {
    const dele = await (await fetch(`${u}/ficha/${s}`)).json(), meu = h.ficha(s);
    assert.equal(meu.nome, dele.nome); assert.deepEqual(meu.centro, dele.centro);
    // Pode passar um segundo entre as duas contas: compara-se o miolo da lista
    const a = horas(dele.html).slice(1, 8); for (const x of a) assert.ok(horas(meu.html).includes(x), `${s}: falta ${x}`);
  }
  for (const s of ['paragem/mpl4', 'paragem/cord7', 'linha/500', 'metro/d', 'comboio/braga']) {
    const dele = await (await fetch(`${u}/ficha/${s}`)).json(), meu = h.ficha(s);
    assert.equal(meu.nome, dele.nome, s); assert.equal(meu.tipo, dele.tipo, s);
    const ligacoes = (x) => new Set([...x.matchAll(/data-ir="([^"]+)"/g)].map((m) => m[1]));
    assert.deepEqual([...ligacoes(meu.html)].sort(), [...ligacoes(dele.html)].sort(), s);
  }
  assert.equal(h.ficha('paragem/nao-existe'), null);
  assert.equal(h.ficha('paragem/mpl4', { quando: Date.now() + 40 * 864e5 }), null);
}));

test('todas as paragens abrem no aparelho, e um autocarro em direto ocupa a passagem do horário', () => com(async (u) => {
  const cru = await (await fetch(`${u}/api/horarios`)).json(), h = horarioLocal(cru), dia = cru.dia, meio = Date.parse(`${dia.slice(0, 4)}-${dia.slice(4, 6)}-${dia.slice(6)}T10:00:00Z`);
  const serve = new Set(cru.paragem.padroes.flatMap((p) => p.p));
  for (const i of serve) assert.ok(h.ficha(`paragem/${cru.paragem.sitios[i][0]}`, { quando: meio })?.html.includes('ficha-nome'));
  const antes = h.ficha('paragem/mpl4', { quando: meio }).html, n = (x) => (x.match(/<strong>/g) ?? []).length;
  const p = cru.paragem.padroes.find((q) => q.p.some((k, i) => cru.paragem.sitios[k][0] === 'mpl4' && i < q.p.length - 1) && antes.includes(q.d));
  const com1 = h.ficha('paragem/mpl4', { quando: meio, vivos: [{ id: '1', linha: p.l, traco: p.t, destino: p.d, em: 120 }] }).html;
  assert.match(com1, /class="direto"/); assert.ok(n(com1) <= n(antes) + 1);
}));
