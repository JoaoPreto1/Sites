import test from 'node:test';
import assert from 'node:assert/strict';
import { gares, garePorId, linhas, padroes, tracos, diaDoHorario, comboiosDoDia } from '../src/data/comboios.js';
import { proximosComboios, fichaComboios, redeComboios } from '../src/services/comboios.service.js';
import { lugar } from '../public/js/metros.js';

test('cada comboio segue os carris: distâncias a crescer e perto da reta entre estações', () => {
  for (const p of padroes) {
    for (let k = 1; k < p.dist.length; k++) assert.ok(p.dist[k] > p.dist[k - 1], `${p.origem} → ${p.destino}`);
    const fim = tracos[p.traco].reduce((s, v, i) => (i % 3 === 2 ? s + v : s), 0) / 10;
    assert.ok(Math.abs(fim - p.dist.at(-1)) < 400, `${p.origem} → ${p.destino}: ${fim} e ${p.dist.at(-1)}`);
  }
});
test('num dia útil há comboios de São Bento para Braga e para Aveiro, e nenhum anda a mais de 230 km/h', () => {
  const dia = comboiosDoDia('20270113'), de = (o, d) => padroes.filter((p) => p.origem === o && p.destino === d).reduce((s, p) => s + dia[p.i].filter((x) => x.h >= 0 && x.h < 86400).length, 0);
  assert.ok(de('Porto São Bento', 'Braga') > 15);
  assert.ok(de('Porto São Bento', 'Aveiro') > 10);
  for (const p of padroes) for (const f of p.perfis) for (let k = 1; k < p.dist.length; k++) { const s = f.sai[k] - f.para[k] - f.sai[k - 1]; assert.ok(s > 0 && ((p.dist[k] - p.dist[k - 1]) / s) * 3.6 < 230, `${p.origem} → ${p.destino}, troço ${k}`); }
});
test('ao domingo há menos comboios do que numa quarta-feira', () => {
  const n = (d) => comboiosDoDia(d).reduce((s, l) => s + l.filter((x) => x.h >= 0 && x.h < 86400).length, 0);
  assert.ok(n('20270117') < n('20270113'));
});
test('depois de o horário acabar, usa o mesmo dia da semana e avisa', () => {
  assert.equal(diaDoHorario('20270113').certo, true);
  const { n, certo } = diaDoHorario('20280119');
  assert.equal(certo, false);
  assert.equal((n - diaDoHorario('20270113').n) % 7, 0);
});
test('fichas e próximas passagens', () => {
  assert.equal(garePorId.get('porto-sao-bento').nome, 'Porto São Bento');
  assert.equal(proximosComboios('nao-existe'), null);
  const p = proximosComboios('porto-campanha').passagens;
  assert.deepEqual(p.map((x) => x.em), p.map((x) => x.em).toSorted((a, b) => a - b));
  for (const l of linhas) { const f = fichaComboios(l.id); assert.ok(f.sentidos.length, l.id); for (const s of f.sentidos) assert.ok(s.paragens.every((x) => garePorId.get(x.id).noMapa)); }
  const r = redeComboios();
  for (const q of r.padroes) assert.ok(r.tracos[q.traco]);
  assert.equal(r.estacoes.length, gares.length);
});
test('o comboio fica na estação o tempo que o horário manda', () => {
  // Chega aos 240 s, parte aos 300
  assert.equal(lugar([0, 3000], [0, 300], 250, [0, 60]).parado, true);
  assert.equal(lugar([0, 3000], [0, 300], 200, [0, 60]).parado, false);
});
