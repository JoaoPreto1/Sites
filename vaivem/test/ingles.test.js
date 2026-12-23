import test from 'node:test';
import assert from 'node:assert/strict';
import { app } from '../src/app.js';
import { tr } from '../public/js/ingles.js';
import { historia } from '../src/data/historia.js';
import { historiaEn } from '../src/data/historia-en.js';

const com = async (f) => { const s = app.listen(0); await new Promise((r) => s.once('listening', r)); try { await f(`http://localhost:${s.address().port}`); } finally { s.close(); s.closeAllConnections(); } };
test('traduz frases com números e nomes, e deixa os nomes em paz', () => {
  assert.equal(tr('O 500 para Foz está a 3 minutos'), 'The 500 to Foz is 3 minutes away');
  assert.equal(tr('120 m até à paragem Bolhão, sobe 5 m, tem escadas'), '120 m to the Bolhão stop, 5 m up, has stairs');
  assert.equal(tr('12 °C, chuva fraca e neblina. Medido no aeroporto às 12:30.'), '12 °C, light rain and mist. Measured at the airport at 12:30.');
  assert.equal(tr('Próximas partidas: 10:20, 10:40 (só até Fonte do Cuco)'), 'Next departures: 10:20, 10:40 (only to Fonte do Cuco)');
  for (const n of ['Rua de Cedofeita', 'Estação de São Bento', 'Travessa de São Pedro e São Paulo', 'Campo 24 de Agosto']) assert.equal(tr(n), n);
});
test('todos os monumentos têm texto em inglês, com os mesmos passos', () => {
  for (const h of historia) { const e = historiaEn[h.id]; assert.ok(e, h.id); assert.equal(e.passos.length, h.passos.length, h.id); }
});
test('as páginas em inglês não deixam português por traduzir', () => com(async (u) => {
  for (const p of ['/en', '/en/paragem/cord7', '/en/linha/500', '/en/metro/d', '/en/estacao/trindade', '/en/gare/porto-campanha', '/en/comboio/braga', '/en/historia/clerigos', '/en/rua/rua-de-cedofeita']) {
    const r = await fetch(u + p), h = await r.text();
    assert.equal(r.status, 200, p);
    assert.match(h, /<html lang="en"/); assert.match(h, /hreflang="pt"/);
    const texto = h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/ data-voos="[^"]*"/, '').replace(/<[^>]*?(?:aria-label|placeholder|title|content)="([^"]*)"[^>]*>/g, ' $1 ').replace(/<[^>]+>/g, '\n').replace(/\(Estação\)/g, '');
    const mau = texto.match(/.*\b(não|próxim[ao]s?|estaç(ão|ões)|autocarros?|horário|mostrar|paragens|comboios|quando|onde|tempo|escolher|cerca)\b.*/i);
    assert.equal(mau?.[0], undefined, p);
  }
}));
