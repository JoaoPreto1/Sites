import test from 'node:test';
import assert from 'node:assert/strict';
import { estado, frase, semana, feriado } from '../public/js/aberto.js';
import { gente, carros, barcos } from '../public/js/movimento.js';
import { pesquisar, morada, ficha, doGrupo } from '../src/services/mapa.service.js';
import { fichaNaLingua } from '../src/views/pagina.js';

const em = (t) => Date.parse(`${t}Z`); // no inverno, Lisboa anda pela hora de Greenwich
test('diz se está aberto e quando fecha', () => {
  const h = 'Mo-Fr 09:00-13:00,14:00-19:30; Sa 09:00-13:00';
  assert.equal(frase(estado(h, em('2026-02-03T10:00'))), 'Aberto agora, fecha às 13:00.');
  assert.equal(frase(estado(h, em('2026-02-03T13:30'))), 'Fechado agora, abre às 14:00.');
  assert.equal(frase(estado(h, em('2026-02-03T20:00'))), 'Fechado agora, abre amanhã às 09:00.');
  assert.equal(frase(estado(h, em('2026-02-07T15:00'))), 'Fechado agora, abre segunda às 09:00.');
  assert.deepEqual(semana(h), [['Segunda a sexta', '09:00–13:00, 14:00–19:30'], ['Sábado', '09:00–13:00'], ['Domingo', 'Fechado']]);
});
test('no verão conta a hora de Lisboa', () => assert.equal(estado('Mo-Su 09:00-20:00', em('2026-07-01T08:30')).aberto, true));
test('percebe quem fecha depois da meia-noite, o Natal e os feriados', () => {
  assert.equal(estado('Mo-Su 10:00-02:00', em('2026-02-04T01:00')).aberto, true);
  const h = 'Mo-Sa 08:30-21:00;Su 08:30-14:00;PH 08:30-14:00;Dec 24 08:30-17:00;easter, Dec 25, Jan 01 off';
  assert.equal(estado(h, em('2026-12-24T16:59')).ate, '17:00');
  assert.equal(estado(h, em('2026-12-25T11:00')).aberto, false);
  assert.equal(estado(h, em('2026-12-08T15:00')).aberto, false);
  assert.equal(estado('Mo-Su 09:00-20:00', em('2026-12-08T15:00')).duvida, true);
  assert.ok(feriado(new Date(Date.UTC(2026, 3, 3))), 'Sexta-feira Santa');
});
test('o que não percebe fica desconhecido', () => { for (const h of [undefined, 'PH off', 'by appointment', 'sunrise-sunset']) assert.equal(estado(h), null); });
test('todos os horários recolhidos se leem ou ficam desconhecidos, sem rebentar', () => { for (const g of ['supermercados', 'shoppings', 'farmacias', 'wc']) for (const o of doGrupo(g)) { frase(estado(o.horario)); if (o.horario) semana(o.horario); } });

test('encontra o número da porta, escrito de várias maneiras', () => {
  for (const q of ['Rua das Flores 121', 'r. das flores, nº 121', '121 rua das flores', 'Rua das Flores, 121, 2.º esq., 4050-262 Porto']) assert.equal(pesquisar(q).resultados[0].id, 'rua-das-flores--121', q);
  assert.equal(pesquisar('rua 31 de janeiro 100').resultados[0].nome, 'Rua de 31 de Janeiro, 100');
  assert.equal(morada('rua 31 de janeiro'), null);
  assert.equal(pesquisar('linha 500').resultados[0].classe, 'linha');
});
test('um número entre dois conhecidos fica no meio e diz que é aproximado', () => {
  const f = ficha('porta', 'rua-das-flores--120');
  assert.match(f.tipo, /aproximado/);
  assert.equal(f.rua.id, 'rua-das-flores');
  assert.equal(ficha('porta', 'rua-das-flores--9999'), null);
  assert.equal(ficha('porta', 'nao-existe--1'), null);
});
test('a ficha de um supermercado diz as horas, também em inglês', () => {
  const o = doGrupo('supermercados').find((x) => /^Mo-Su \d\d:\d\d-\d\d:\d\d$/.test(x.horario)), f = ficha('lugar', o.id);
  assert.match(fichaNaLingua(f, false), /Todos os dias/);
  assert.match(fichaNaLingua(f, true), /Every day/);
  assert.doesNotMatch(fichaNaLingua(f, true), /Aberto|Fechado|voluntários/);
});
test('num feriado a ficha avisa, e em inglês não sobra português', (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: em('2026-12-25T11:00') });
  const f = ficha('lugar', doGrupo('supermercados').find((x) => /^Mo-Su \d\d:\d\d-\d\d:\d\d$/.test(x.horario)).id);
  assert.match(fichaNaLingua(f, false), /Hoje é feriado/);
  assert.match(fichaNaLingua(f, true), /public holiday/);
  assert.doesNotMatch(fichaNaLingua(f, true), /feriado|voluntários/);
});
test('o movimento segue a hora, o dia e a chuva', () => {
  assert.ok(carros({ dia: 2, minuto: 510 }) > carros({ dia: 2, minuto: 180 }) * 10);
  assert.ok(gente({ dia: 2, minuto: 1080, chuva: 2 }) < gente({ dia: 2, minuto: 1080 }));
  assert.ok(gente({ dia: 6, minuto: 60, noitada: true }) > gente({ dia: 6, minuto: 60 }));
  assert.equal(gente({ dia: 3, minuto: 60, noitada: true }), gente({ dia: 3, minuto: 60 }));
});
test('os barcos só andam às horas dos cruzeiros e com bom tempo', () => {
  assert.equal(barcos({ mes: 12, minuto: 720 }), 2);
  assert.equal(barcos({ mes: 7, minuto: 720 }), 5);
  assert.equal(barcos({ mes: 12, minuto: 1200 }), 0);
  assert.equal(barcos({ mes: 7, minuto: 720, trovoada: true }), 0);
});
