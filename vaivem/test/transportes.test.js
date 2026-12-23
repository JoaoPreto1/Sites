import test from 'node:test';
import assert from 'node:assert/strict';
import { app } from '../src/app.js';
import { padroes, paragens, tracos, servicoDe, relogio } from '../src/data/stcp.js';
import { porFrota, frotaAgora, situar } from '../src/services/frota.service.js';
import { proximos, fichaAutocarro } from '../src/services/paragens.service.js';
import { percurso } from '../src/services/percurso.service.js';
import { projetar, pedaco } from '../src/utils/geo.js';
import { medir, transitoAgora, limpar } from '../src/services/transito.service.js';
import { entreLeituras } from '../src/services/frota.service.js';
import { historia } from '../src/data/historia.js';
import { lugares } from '../src/data/porto.js';

const p = padroes.find((x) => x.linha.id === '200' && x.total > 20), meio = p.paragens.length >> 1;
const noTraco = (s) => pedaco(tracos[p.traco], s, s + 1)[0];
const falso = (s, mais = {}) => ({ id: '9999', linha: p.linha, viagem: `${p.codigos[0]}|x|y`, sentido: p.sentido, centro: noTraco(s), rumo: null, kmh: 20, visto: Date.now() - 60_000, ...mais });
porFrota([]);

test('os horários avançam sempre e cabem no traçado', () => {
  for (const q of padroes) {
    assert.equal(q.dist.length, q.paragens.length);
    for (const t of q.tempos) for (let i = 1; i < t.length; i++) assert.ok(t[i] >= t[i - 1]);
    assert.ok(q.dist.at(-1) <= tracos[q.traco].total + 60, `${q.linha.nome}: ${q.dist.at(-1)} de ${tracos[q.traco].total}`);
  }
});
test('um dia sem horário publicado usa um dia igual e avisa', () => {
  assert.equal(servicoDe('20261222').certo, true);
  const domingo = servicoDe('20270228');
  assert.equal(domingo.certo, false);
  assert.equal(domingo.servico, servicoDe('20261213').servico);
});
test('a hora é sempre a de Lisboa', () => assert.deepEqual(relogio(Date.UTC(2026, 6, 1, 23, 30)), { dia: '20260702', seg: 1800 }));
test('um autocarro fica em cima do traçado da linha', () => {
  const b = situar(falso(p.dist[meio]));
  assert.ok(b.padrao && Math.abs(b.s - p.dist[meio]) < 60);
  assert.equal(situar(falso(0, { centro: [-8.5, 41.2] })).padrao, null);
  assert.ok(projetar(tracos[p.traco], noTraco(500)).d < 2);
});
test('o autocarro na rua aparece em direto nas paragens da frente e não nas de trás', async () => {
  porFrota([falso(p.dist[meio] + 40)]);
  const [b] = (await frotaAgora()).veiculos;
  assert.ok(b.sAgora > b.s, 'avança o que andou desde a leitura');
  const ve = async (k) => (await proximos(paragens[p.paragens[k]].id)).passagens.some((x) => x.direto && x.autocarro === '9999');
  assert.equal(await ve(meio + 6), true);
  assert.equal(await ve(meio - 3), false);
  assert.ok((await fichaAutocarro('9999')).seguintes.length > 0);
  porFrota([]);
});
test('entre duas leituras sabe-se por que paragens passou e se parou', () => {
  const k = meio, d = p.dist[k], a = situar(falso(d - 200, { visto: 0 })), por = (kmh, seg, s = d + 100) => entreLeituras(a, situar(falso(s, { kmh, visto: seg * 1000 }), a)).find((x) => x.k === k);
  assert.equal(por(20, 60).parou, null);
  assert.equal(por(40, 25).parou, false);
  assert.equal(por(0, 60, d + 10).parou, true);
  assert.deepEqual(entreLeituras(null, a), []);
});
test('trânsito: só há zona lenta quando os autocarros demoram bem mais do que o horário', () => {
  limpar();
  const traco = tracos[p.traco], m = (id, seg) => medir({ id, traco, s1: 1000, s2: 1100, seg, previsto: 20, quando: 1000 });
  assert.equal(transitoAgora(2000).pronto, false);
  m('a', 35); assert.equal(transitoAgora(2000).zonas.length, 0);
  m('a', 100); assert.ok(transitoAgora(2000).zonas.every((z) => z.nivel === 1) && transitoAgora(2000).zonas.length === 2);
  m('b', 100); assert.ok(transitoAgora(2000).zonas.every((z) => z.nivel === 2 && z.autocarros === 2));
  assert.equal(transitoAgora(1000 + 16 * 60_000).zonas.length, 0);
  limpar();
});
test('o percurso junta os troços sem saltos no tempo nem no mapa', async () => {
  const r = await percurso([-8.5838, 41.1618], [-8.6745, 41.1494], { partida: 36000 });
  assert.ok(r.opcoes.length >= 2);
  for (const o of r.opcoes) {
    const bus = o.trocos.filter((t) => t.tipo === 'bus');
    assert.ok(bus.length <= 3);
    for (let i = 1; i < o.trocos.length; i++) assert.ok(o.trocos[i].ini >= o.trocos[i - 1].fim - 1, `${o.trocos[i - 1].fim} e ${o.trocos[i].ini}`);
    for (const t of o.trocos) assert.ok(t.fim >= t.ini && t.pontos.every((q) => q.length === 3 && q.every(Number.isFinite)));
  }
});
test('subir demora mais do que descer', async () => {
  const [ribeira, se] = [[-8.613, 41.1407], [-8.6112, 41.1428]], pe = (r) => r.opcoes.find((o) => o.trocos.length === 1 && o.trocos[0].tipo === 'pe');
  const sobe = pe(await percurso(ribeira, se, { partida: 36000 })), desce = pe(await percurso(se, ribeira, { partida: 36000 }));
  assert.ok(sobe.fim - sobe.ini > desce.fim - desce.ini);
  assert.ok(sobe.sobe > 40);
});
test('evitar escadas dá um caminho sem escadas', async () => {
  const r = await percurso([-8.6125, 41.1375], [-8.6112, 41.1428], { partida: 36000, evitar: true });
  assert.ok(r.opcoes[0].trocos.every((t) => !(t.escadas > 60)));
});
test('cada história aponta para um lugar que existe e tem fonte', () => {
  const ids = new Set(lugares.map((l) => l.id));
  for (const h of historia) { assert.ok(!h.lugar || ids.has(h.lugar), h.id); assert.match(h.fonte, /^https:/); assert.ok(!h.ate || h.ate > h.ano); }
});
test('nenhuma paragem fica fora da ordem nem longe do traçado', () => {
  const longe = padroes.flatMap((q) => q.paragens.map((n, k) => { const [a] = pedaco(tracos[q.traco], q.dist[k], q.dist[k] + 1), c = paragens[n].centro; return Math.hypot((a[0] - c[0]) * 83800, (a[1] - c[1]) * 111195); })).sort((a, b) => a - b);
  assert.ok(longe[Math.floor(longe.length * 0.95)] < 30, `95% a menos de ${longe[Math.floor(longe.length * 0.95)]} m`);
});
test('pedidos dos transportes', async (t) => {
  const s = app.listen(0);
  t.after(() => s.close());
  const u = `http://localhost:${s.address().port}`, estado = async (c) => (await fetch(u + c)).status;
  for (const c of ['/linha/500', '/paragem/aal1', '/historia/clerigos', '/api/rede', '/api/autocarros', '/api/paragens/aal1/proximos', '/api/historia', '/api/transito']) assert.equal(await estado(c), 200, c);
  assert.equal(await estado('/linha/nao'), 404);
  assert.equal(await estado('/api/autocarros/0000'), 404);
  assert.equal(await estado('/api/percurso?de=-9.1,38.7&para=-8.61,41.14'), 400);
  assert.equal(await estado('/api/percurso?de=-8.613,41.1407&para=-8.6112,41.1428&as=25:00'), 400);
});
