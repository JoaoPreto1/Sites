import assert from 'node:assert/strict';
import { test } from 'node:test';
import { verificar } from '../src/services/regras.service.js';
import { minutosNoturnos, turnoDeHoras } from '../src/utils/tempo.js';

const pessoa = { name: 'Rui Santos', equipas: ['bar'], horasContrato: 30 };
const t = (dia, a, b, equipa = 'bar') => ({ ...turnoDeHoras(dia, a, b), equipa });

test('um turno que passa da meia-noite acaba no dia seguinte', () => {
  assert.deepEqual(turnoDeHoras('2026-12-14', '18:00', '02:00'), { inicio: '2026-12-14T18:00', fim: '2026-12-15T02:00' });
});

test('menos de 11 horas de descanso é erro', () => {
  const { erros } = verificar(t('2026-12-15', '10:00', '16:00'), [t('2026-12-14', '17:00', '01:00')], pessoa);
  assert.match(erros[0], /Só 9 h de descanso/);
});

test('11 horas certas de descanso cumprem', () => {
  const { erros } = verificar(t('2026-12-15', '12:00', '18:00'), [t('2026-12-14', '17:00', '01:00')], pessoa);
  assert.deepEqual(erros, []);
});

test('turnos sobrepostos, equipa errada e turnos longos são recusados', () => {
  assert.match(verificar(t('2026-12-14', '20:00', '23:00'), [t('2026-12-14', '17:00', '01:00')], pessoa).erros[0], /Sobrepõe-se/);
  assert.match(verificar(t('2026-12-14', '10:00', '14:00', 'sala'), [], pessoa).erros[0], /não trabalha na sala/);
  assert.match(verificar(t('2026-12-14', '08:00', '21:00'), [], pessoa).erros[0], /12 horas/);
});

test('ao sétimo dia seguido dá erro', () => {
  const seis = ['14', '15', '16', '17', '18', '19'].map((d) => t(`2026-12-${d}`, '12:00', '16:00'));
  assert.match(verificar(t('2026-12-20', '12:00', '16:00'), seis, pessoa).erros[0], /7 dias seguidos/);
});

test('passar das horas do contrato é só aviso', () => {
  const r = verificar(t('2026-12-18', '12:00', '20:00'), ['14', '15', '16'].map((d) => t(`2026-12-${d}`, '12:00', '20:00')), pessoa);
  assert.deepEqual(r.erros, []);
  assert.match(r.avisos[0], /32 h nesta semana, acima das 30 h/);
});

test('horas noturnas contam das 22h às 7h', () => {
  assert.equal(minutosNoturnos('2026-12-14T18:00', '2026-12-15T02:00'), 4 * 60);
  assert.equal(minutosNoturnos('2026-12-14T05:00', '2026-12-14T09:00'), 2 * 60);
  assert.equal(minutosNoturnos('2026-12-14T09:00', '2026-12-14T17:00'), 0);
});
