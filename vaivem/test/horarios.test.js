import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { datas, ficheiroDe } from '../src/data/horarios.js';
import { defeito } from '../src/services/atualizar.service.js';

const ler = (n) => JSON.parse(fs.readFileSync(new URL(`../dados/${n}.json`, import.meta.url), 'utf8'));

test('os três horários dizem que dias cobrem', () => {
  for (const n of ['stcp', 'metro', 'comboios']) { const [a, b] = datas(n, ler(n)); assert.match(a, /^20\d{6}$/); assert.ok(b > a, n); }
});

test('um horário publicado antes do tempo só entra no dia em que começa', () => {
  const pasta = fs.mkdtempSync(path.join(os.tmpdir(), 'vaivem-'));
  try {
    for (const d of ['20270102', '20270201']) fs.writeFileSync(path.join(pasta, `stcp-${d}.json`), '{}');
    assert.match(ficheiroDe('stcp', '20270101', pasta), /dados.stcp\.json$/);
    assert.match(ficheiroDe('stcp', '20270102', pasta), /stcp-20270102\.json$/);
    assert.match(ficheiroDe('stcp', '20270315', pasta), /stcp-20270201\.json$/);
    assert.match(ficheiroDe('metro', '20270315', pasta), /dados.metro\.json$/);
  } finally { fs.rmSync(pasta, { recursive: true, force: true }); }
});

test('um horário incompleto ou acabado é recusado', () => {
  for (const n of ['stcp', 'metro', 'comboios']) {
    const j = ler(n), [a] = datas(n, j);
    assert.equal(defeito(n, j, j, a), '', n);
    assert.match(defeito(n, j, j, '20990101'), /acabou/);
    assert.match(defeito(n, { ...j, linhas: j.linhas.slice(0, 1) }, j, a), /linhas/);
    assert.match(defeito(n, { ...j, padroes: j.padroes.map((p) => ({ ...p, partidas: [] })) }, j, a), /viagens/);
    assert.match(defeito(n, { ...j, padroes: j.padroes.map((p, i) => (i ? p : { ...p, dist: [0] })) }, j, a), /incompletos/);
  }
});
