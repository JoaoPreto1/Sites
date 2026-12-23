import test from 'node:test';
import assert from 'node:assert/strict';
import { app } from '../src/app.js';
import { padroes, partidasDoDia, servicosDe, estacoes, tracos } from '../src/data/metro.js';
import { proximosMetro, fichaMetro } from '../src/services/metro.service.js';
import { interpretar } from '../src/services/tempo.service.js';
import { registar, atrasos, esquecer } from '../src/services/atrasos.service.js';
import { lugar, avanco } from '../public/js/metros.js';
import { sol, nascerEPor, PORTO } from '../public/js/sol.js';
import { aEscuta, frase } from '../public/js/avisos.js';

test('cada percurso do metro segue os carris e as paragens vêm por ordem', () => {
  for (const p of padroes) {
    let total = 0; for (let i = 2; i < tracos[p.i].length; i += 3) total += tracos[p.i][i];
    assert.ok(Math.abs(total / 10 - p.dist.at(-1)) < 80, `${p.linha.nome} para ${p.destino}`);
    for (let i = 1; i < p.dist.length; i++) assert.ok(p.dist[i] > p.dist[i - 1] + 100);
    for (const t of p.tempos) for (let i = 1; i < t.length; i++) assert.ok(t[i] > t[i - 1]);
  }
});
test('dia útil, fim de semana e feriado têm horários diferentes, e o expresso só anda em dias úteis', () => {
  const quantos = (dia, linha) => partidasDoDia(dia).reduce((s, l, i) => s + (linha && padroes[i].linha.id !== linha ? 0 : l.filter(([h]) => h >= 14400 && h < 86400).length), 0);
  assert.ok(quantos('20261222') > quantos('20261220'));
  assert.equal(quantos('20261225'), quantos('20261220'));
  assert.ok(quantos('20261222', 'bexp') > 0);
  assert.equal(quantos('20261225', 'bexp'), 0);
  assert.equal(servicosDe('20261222').certo, true);
  assert.equal(servicosDe('20270105').certo, false);
  assert.ok(servicosDe('20270105').servicos.length > 0);
});
test('as próximas passagens vêm por ordem e nunca se dizem em direto', () => {
  assert.equal(proximosMetro('nao-existe'), null);
  const { passagens } = proximosMetro('trindade', { janela: 86400 });
  assert.ok(passagens.length > 5 && passagens.every((p, i) => !p.direto && (!i || p.em >= passagens[i - 1].em)));
  assert.ok(proximosMetro('trindade', { janela: 86400, linha: 'd' }).passagens.every((p) => p.linha === 'd'));
  assert.equal(fichaMetro('d').sentidos.length, 2);
});
test('o metro arranca, trava, para nas estações e nunca anda para trás', () => {
  assert.equal(avanco(0), 0); assert.equal(avanco(1), 1); assert.ok(Math.abs(avanco(0.5) - 0.5) < 1e-9);
  let vmax = 0;
  for (const p of padroes) {
  const t = p.tempos[0];
  let antes = -1;
  for (let s = 0; s <= t.at(-1); s++) { const l = lugar(p.dist, t, s); assert.ok(l.s >= antes); if (antes >= 0) vmax = Math.max(vmax, l.s - antes); antes = l.s; }
  assert.equal(antes, p.dist.at(-1));
  t.slice(1).forEach((x, i) => assert.equal(lugar(p.dist, t, x - 1).s, p.dist[i + 1]));
  }
  assert.ok(vmax < 25, `chega a ${Math.round(vmax * 3.6)} km/h`);
});
test('lê chuva, nevoeiro e nuvens das observações do aeroporto', () => {
  const ler = (rawOb) => interpretar({ rawOb, temp: 10, wspd: 10, wdir: 200, obsTime: 1 });
  assert.deepEqual([ler('METAR LPPR 222200Z 02004KT 9999 BKN040 11/08 Q1029')].map((t) => [t.chuva, t.nevoeiro, t.texto])[0], [0, 0, 'céu nublado']);
  assert.equal(ler('METAR LPPR 220700Z 20015KT 4000 -RA BR OVC010 10/10 Q1009').chuva, 1);
  assert.equal(ler('METAR LPPR 220700Z 20015KT 4000 +SHRA OVC010 10/10 Q1009').chuva, 3);
  assert.equal(ler('METAR LPPR 220700Z 00000KT 0200 FG VV001 10/10 Q1009').nevoeiro, 2);
  assert.equal(ler('METAR LPPR 220700Z 00000KT 9999 FEW020 10/10 Q1009 TEMPO 0300 FG').nevoeiro, 0);
  assert.equal(ler('METAR LPPR 220700Z 00000KT CAVOK 10/10 Q1009').texto, 'céu limpo');
});
test('os atrasos somam-se por linha, dia e hora', () => {
  esquecer();
  // Terça, 22 de dezembro, às 18h: a 500 demora o dobro e a 200 cumpre
  const as18 = Date.UTC(2026, 11, 22, 18, 10), as9 = Date.UTC(2026, 11, 22, 9, 10);
  for (let i = 0; i < 30; i++) { registar('500', 120, 60, as18 + i * 1000); registar('200', 60, 60, as18 + i * 1000); registar('500', 60, 60, as9 + i * 1000); }
  registar('500', 5000, 60, as18);
  const r = atrasos({ dia: 2, hora: 18 });
  assert.deepEqual(r.linhas.map((l) => [l.id, l.pct]), [['500', 100]]);
  assert.equal(r.medidas, 2);
  assert.equal(r.linhas[0].mais, r.linhas[0].viagem);
  assert.deepEqual([r.horas[9], r.horas[18], r.horas[3]], [0, 50, null]);
  assert.equal(atrasos({ dia: 0 }).medidas, 0);
  assert.equal(atrasos({ hora: 9 }).linhas.length, 0);
  esquecer();
});
test('o sol nasce e põe-se à hora certa no Porto', () => {
  const { nasce, poe } = nascerEPor(Date.UTC(2026, 11, 22), ...PORTO), min = (t) => (t - Date.UTC(2026, 11, 22)) / 60000;
  assert.ok(Math.abs(min(nasce) - 477) < 4 && Math.abs(min(poe) - 1030) < 4);
  const m = sol(Date.UTC(2026, 11, 22, 12, 33), ...PORTO);
  assert.ok(Math.abs(m.az - 180) < 1 && Math.abs(m.alt - 25.4) < 0.3);
});
test('os avisos escutam quando devem e dizem a verdade sobre a fonte', () => {
  const as = (h, m, dia = 22) => new Date(2026, 11, dia, h, m), a = { tipo: 'hora', as: '08:15', dias: 'uteis' };
  assert.equal(aEscuta({ tipo: 'proximo' }, as(3, 0)), true);
  assert.equal(aEscuta(a, as(8, 14)), false);
  assert.equal(aEscuta(a, as(8, 20)), true);
  assert.equal(aEscuta(a, as(8, 20, 20)), false);
  assert.equal(aEscuta({ ...a, ultimo: '2026-12-22' }, as(8, 20)), false);
  assert.equal(aEscuta({ ...a, dias: 'uma', dia: '2026-12-23' }, as(8, 20)), false);
  const p = { sitio: 'paragem/x', nome: 'Trindade', antes: 3 };
  assert.equal(frase(p, [{ em: 400 }]), null);
  assert.deepEqual(frase(p, [{ em: 190, nome: '500', destino: 'Matosinhos', direto: true }]) ?? frase(p, [{ em: 180, nome: '500', destino: 'Matosinhos', direto: true }]), { titulo: 'O 500 para Matosinhos está a 3 minutos', corpo: 'Paragem Trindade, em direto' });
  assert.match(frase({ ...p, sitio: 'estacao/trindade' }, [{ em: 65, nome: 'D', destino: 'Santo Ovídio', direto: false, hora: '08:20' }]).corpo, /pelo horário das 08:20/);
});
test('a API do metro, do tempo e dos atrasos responde e recusa pedidos errados', async () => {
  const s = app.listen(0), base = `http://127.0.0.1:${s.address().port}`, estado = async (u) => (await fetch(base + u)).status;
  try {
    const r = await (await fetch(`${base}/api/metro`)).json();
    assert.equal(r.estacoes.length, estacoes.length);
    assert.equal(await estado('/api/estacoes/trindade/proximos?linha=d'), 200);
    assert.equal(await estado('/api/estacoes/nada/proximos'), 404);
    assert.equal(await estado('/api/atrasos?dia=9'), 400);
    assert.equal(await estado('/api/atrasos?dia=&hora=25'), 400);
    assert.equal(await estado('/api/atrasos?dia=hoje&hora='), 200);
    for (const u of ['/estacao/trindade', '/metro/d', '/linha/500']) { const h = await (await fetch(base + u)).text(); assert.match(h, /data-avisar/); assert.match(h, /rel="canonical"/); }
    assert.equal(await estado('/metro/z'), 404);
  } finally { s.close(); }
});
test('os números das linhas leem-se bem em cima de todas as cores', async () => {
  const { tinta } = await import('../public/js/cor.js'), { linhas } = await import('../src/data/metro.js'), stcp = await import('../src/data/stcp.js');
  const luz = (cor) => { const n = parseInt(cor.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255].reduce((s, v, i) => { const x = v / 255; return s + [0.2126, 0.7152, 0.0722][i] * (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); }, 0); };
  const cores = new Set([...linhas, ...stcp.linhas].map((l) => l.cor));
  assert.ok(cores.size > 5);
  for (const c of cores) { const [a, b] = [luz(c), luz(tinta(c))].sort((x, y) => y - x); assert.ok((a + 0.05) / (b + 0.05) >= 4.5, c); }
});
