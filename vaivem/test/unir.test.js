import test from 'node:test';
import assert from 'node:assert/strict';
import { linhas, padroes, paragens, tracos, unicos, tipoDeDia, partidasDoDia } from '../src/data/unir.js';
import { redeUnir } from '../src/services/unir.service.js';
import { distanciaEm, naRuaAgora } from '../public/js/unir.js';

const as = (dia, hora) => Date.parse(`${dia.slice(0, 4)}-${dia.slice(4, 6)}-${dia.slice(6)}T${hora}:00Z`);

test('cada percurso da UNIR anda sempre para a frente e tem paragens, horas e traçado', () => {
  assert.ok(linhas.length > 100);
  for (const p of padroes) {
    assert.equal(p.paragens.length, p.dist.length);
    for (const t of p.tempos) assert.equal(t.length, p.dist.length);
    for (let k = 1; k < p.dist.length; k++) assert.ok(p.dist[k] >= p.dist[k - 1] && p.tempos.every((t) => t[k] >= t[k - 1]), `${p.linha.nome} para ${p.destino}`);
    const fim = tracos[p.traco].reduce((s, v, i) => (i % 3 === 2 ? s + v : s), 0) / 10;
    assert.ok(p.dist.at(-1) <= fim + 2, `${p.linha.nome}: ${p.dist.at(-1)} de ${fim}`);
    assert.equal(unicos[p.traco].length, tracos[p.traco].length / 3);
    assert.ok(p.paragens.every((n) => paragens[n]));
  }
});
test('o tipo de dia segue o calendário da UNIR', () => {
  const espera = { 20261218: 'util', 20261221: 'ferias', 20261226: 'sabado', 20261227: 'domingo', 20261225: 'festa', 20261231: 'vespera', 20270101: 'festa', 20270104: 'util', 20270322: 'ferias', 20270326: 'domingo', 20270405: 'util', 20270527: 'domingo', 20270614: 'util', 20270705: 'ferias', 20270810: 'ferias' };
  for (const [d, t] of Object.entries(espera)) assert.equal(tipoDeDia(d), t, d);
});
test('num dia útil às 8h30 há muitos mais autocarros do que num domingo à noite', () => {
  const quantos = (dia, hora) => { const r = redeUnir(as(dia, hora)); return naRuaAgora(r.padroes, r.seg).length; };
  assert.ok(quantos('20270112', '08:30') > 150);
  assert.ok(quantos('20270110', '22:30') < quantos('20270112', '08:30') / 3);
});
test('a rede que vai para o telemóvel só leva o que usa', () => {
  const r = redeUnir(as('20270112', '18:00')), l = new Set(r.linhas.map((x) => x[0]));
  for (const p of r.padroes) { assert.ok(l.has(p.linha)); assert.ok(r.tracos[p.traco] && r.unicos[p.traco]); assert.ok(p.paragens.every((n) => r.paragens[n])); }
  for (const { id, s, p } of naRuaAgora(r.padroes, r.seg)) assert.ok(s >= p.dist[0] && s <= p.dist.at(-1), id);
});
test('de madrugada contam as viagens que começaram na véspera', () => {
  const dia = partidasDoDia('20270113').flat();
  assert.ok(dia.some(([h]) => h < 0) && dia.some(([h]) => h > 86400));
});
test('entre duas paragens o autocarro vai a meio quando passou metade do tempo', () => {
  assert.equal(distanciaEm([0, 400, 1000], [0, 60, 120], 90), 700);
  assert.equal(distanciaEm([5, 400], [0, 60], -10), 5);
  assert.equal(distanciaEm([5, 400], [0, 60], 900), 400);
});
