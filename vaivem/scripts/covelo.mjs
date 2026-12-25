// Tira de um extrato do OpenStreetMap o que falta ao Parque do Covelo: caminhos, relvados, parque infantil, muros e bancos.
// Uso: node scripts/covelo.mjs caminho/para/osm.json   Depois: pormenor.mjs, edificios.mjs, monumentos.mjs e vendor.mjs.
import fs from 'node:fs';
import { altitude } from '../src/services/relevo.service.js';
import { xz } from '../public/js/metrico.js';

const { elements } = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const p = (g) => [+g.lon.toFixed(6), +g.lat.toFixed(6)], via = (id) => { const w = elements.find((e) => e.type === 'way' && e.id === id); if (!w) throw new Error(`falta a via ${id}`); return w.geometry.map(p); };
const alto = async (q) => [...q, +(await altitude(...q)).toFixed(2)], todos = (l) => Promise.all(l.map(alto));
const parque = via(35540964), dentro = ([x, y]) => { let d = false; for (let i = 0, j = parque.length - 1; i < parque.length; j = i++) if (parque[i][1] > y !== parque[j][1] > y && x < ((parque[j][0] - parque[i][0]) * (y - parque[i][1])) / (parque[j][1] - parque[i][1]) + parque[i][0]) d = !d; return d; };
const meio = (l) => { const q = l.slice(0, -1); return [0, 1].map((k) => +(q.reduce((s, v) => s + v[k], 0) / q.length).toFixed(6)); };
const infantis = [818895030, 818895031, 818895034, 818895035, 818895036, 818895038, 547689847].map(via), areia = via(818895528), esplanada = via(818895044);

const linhas = [
  ...[310305518, 474621150, 818895037].map((i) => ['pedra', i === 310305518 ? 4.2 : 2.4, via(i)]),
  ...[310305684, 310305685, 310305686, 310305687, 334456299, 818895026].map((i) => ['passeio', 2.6, via(i)]),
];
const areas = [['praca', esplanada], ...infantis.map((l) => ['saibro', l]), ['saibro', areia]];
const casa = via(310838323), anexo = via(310307078), cafe = via(818895032);
const objetos = {
  casa: await todos(casa), anexo: await todos(anexo), cafe: await todos(cafe),
  infantis: await todos(infantis.map(meio)), areia: await alto(meio(areia)), anfiteatro: await alto(meio(via(818895029))),
  muros: await Promise.all([[1447758268, 2.2], [310838318, 2], [310838320, 2]].map(async ([i, h]) => [h, await todos(via(i))])),
  bancos: await todos(elements.filter((e) => e.tags?.amenity === 'bench' && e.lat && dentro(p(e))).map(p)),
  candeeiros: await todos(elements.filter((e) => e.tags?.highway === 'street_lamp' && e.lat && dentro(p(e))).map(p)),
};
// Onde não podem nascer árvores ao acaso: x, z e raio em metros
const vaga = (q, r) => [...xz(q).map(Math.round), r];
const vagas = [vaga(meio(casa), 15), vaga(meio(anexo), 9), vaga(meio(cafe), 8), ...infantis.map((l) => vaga(meio(l), 9)), vaga(meio(areia), 6), vaga(objetos.anfiteatro, 9)];
fs.writeFileSync(new URL('./covelo.json', import.meta.url), JSON.stringify({ linhas, areas, vagas, objetos }));
console.log({ linhas: linhas.length, areas: areas.length, bancos: objetos.bancos.length, candeeiros: objetos.candeeiros.length });
