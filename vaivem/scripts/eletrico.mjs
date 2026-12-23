// O percurso do elétrico 1 pelos carris verdadeiros, em dados/eletrico.json. Fonte: OpenStreetMap (ODbL).
// node scripts/eletrico.mjs                       pede à Overpass
// node scripts/eletrico.mjs linha.json paragens.json  usa ficheiros que já estão no disco
import fs from 'node:fs';

const pedir = async (q) => (await fetch('https://overpass-api.de/api/interpreter', { method: 'POST', headers: { 'User-Agent': 'mapa-3d/0.1' }, body: new URLSearchParams({ data: `[out:json][timeout:60];${q}` }) })).json();
const [a, b] = process.argv.slice(2);
const linhas = (a ? JSON.parse(fs.readFileSync(a)) : await pedir('relation(id:6077696,1649744);out geom;')).elements;
const nos = (b ? JSON.parse(fs.readFileSync(b)) : await pedir('node[railway=tram_stop](41.13,-8.69,41.16,-8.595);out;')).elements.filter((e) => e.type === 'node' && e.tags?.['gtfs:stop_code']);

const KX = Math.cos(41.145 * Math.PI / 180) * 111320, KY = 111195, longe = (p, q) => Math.hypot((p[0] - q[0]) * KX, (p[1] - q[1]) * KY);
const sentidos = linhas.sort((x, y) => +x.tags['gtfs:direction_id'] - +y.tags['gtfs:direction_id']).map((r) => {
  const partes = r.members.filter((m) => m.type === 'way' && !/platform|stop/.test(m.role)).map((m) => m.geometry.map((g) => [g.lon, g.lat]));
  // Cada troço vira-se para o lado que encosta ao seguinte
  if (Math.min(longe(partes[0][0], partes[1][0]), longe(partes[0][0], partes[1].at(-1))) < Math.min(longe(partes[0].at(-1), partes[1][0]), longe(partes[0].at(-1), partes[1].at(-1)))) partes[0].reverse();
  const p = [...partes[0]];
  for (const q of partes.slice(1)) { if (longe(p.at(-1), q.at(-1)) < longe(p.at(-1), q[0])) q.reverse(); if (longe(p.at(-1), q[0]) > 5) throw new Error('percurso partido'); p.push(...q.slice(1)); }
  const s = [0]; for (let i = 1; i < p.length; i++) s.push(s[i - 1] + longe(p[i - 1], p[i]));
  const paragens = [];
  for (const n of nos) {
    let m = 12, onde = null;
    for (let i = 1; i < p.length; i++) { const dx = (p[i][0] - p[i - 1][0]) * KX, dy = (p[i][1] - p[i - 1][1]) * KY, x = (n.lon - p[i - 1][0]) * KX, y = (n.lat - p[i - 1][1]) * KY, t = Math.max(0, Math.min(1, (x * dx + y * dy) / (dx * dx + dy * dy))), d = Math.hypot(x - t * dx, y - t * dy); if (d < m) { m = d; onde = s[i - 1] + t * (s[i] - s[i - 1]); } }
    if (onde !== null && !paragens.some((x) => x[0] === n.tags.name)) paragens.push([n.tags.name, Math.round(onde)]);
  }
  paragens.sort((x, y) => x[1] - y[1]);
  console.log(r.tags.name, Math.round(s.at(-1)), 'm', paragens.map((x) => x.join(' ')).join(', '));
  return { destino: r.tags.to, pontos: p.map((q) => q.map((v) => +v.toFixed(6))), dist: s.map((v) => +v.toFixed(1)), paragens };
});
// A STCP não põe os elétricos nos dados abertos: as horas são redondas, de 20 em 20 minutos, com a duração por alto
fs.writeFileSync('dados/eletrico.json', JSON.stringify({ sentidos, intervalo: 1200, partidas: [[32400, 70800], [34800, 72600]], duracao: 2040 }));
