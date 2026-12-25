// Põe cada lugar com área mesmo dentro dela. O OpenStreetMap só dá o meio da caixa à volta, que num parque
// comprido ou num edifício em L calha na rua ao lado ou no vizinho. Correr depois de dados.mjs e sitios.mjs.
// Uso: node scripts/pontos.mjs caminho/para/areas.json  (vias e relações com nome, pedidas com "out geom")
import fs from 'node:fs';
const MX = 83830, MY = 111195, chave = (n, p) => `${n}|${p.map((v) => v.toFixed(4)).join()}`;
const dentro = (p, aneis) => { let d = false; for (const r of aneis) for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > p[1] !== r[j][1] > p[1] && p[0] < ((r[j][0] - r[i][0]) * (p[1] - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) d = !d; return d; };
const area = (r) => { let s = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) s += r[j][0] * r[i][1] - r[i][0] * r[j][1]; return s / 2; };
const meio = (r) => { let x = 0, y = 0; const a = area(r); for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const c = r[j][0] * r[i][1] - r[i][0] * r[j][1]; x += (r[j][0] + r[i][0]) * c; y += (r[j][1] + r[i][1]) * c; } return [x / (6 * a), y / (6 * a)]; };
const folga = (p, aneis) => { let m = Infinity; for (const r of aneis) for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const dx = r[i][0] - r[j][0], dy = r[i][1] - r[j][1], t = Math.max(0, Math.min(1, ((p[0] - r[j][0]) * dx + (p[1] - r[j][1]) * dy) / (dx * dx + dy * dy || 1))); m = Math.min(m, Math.hypot(p[0] - r[j][0] - dx * t, p[1] - r[j][1] - dy * t)); } return m; };
/** O meio da área em metros; se cair fora dela, o ponto de dentro mais longe das bordas. */
export function pontoDentro(aneis) {
  const maior = aneis.reduce((a, b) => (Math.abs(area(b)) > Math.abs(area(a)) ? b : a)), c = meio(maior);
  if (dentro(c, aneis) && folga(c, aneis) > 1.5) return c;
  const xs = maior.map((p) => p[0]), ys = maior.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  let m = null;
  for (let i = 1; i < 40; i++) for (let j = 1; j < 40; j++) { const p = [x0 + ((x1 - x0) * i) / 40, y0 + ((y1 - y0) * j) / 40]; if (!dentro(p, aneis)) continue; const f = folga(p, aneis); if (!m || f > m.f) m = { p, f }; }
  return m?.p ?? c;
}
// Uma relação vem em pedaços: junta-os pelas pontas até fechar
function fechar(vias) {
  const partes = vias.map((g) => g.map((p) => [p.lon * MX, p.lat * MY])), aneis = [], k = (p) => p.map((v) => v.toFixed(1)).join();
  while (partes.length) { let a = partes.pop(); for (let i = 0; i < partes.length && k(a[0]) !== k(a.at(-1)); i++) { const b = partes[i], l = k(a.at(-1)) === k(b[0]) ? [...a, ...b.slice(1)] : k(a.at(-1)) === k(b.at(-1)) ? [...a, ...b.slice(0, -1).reverse()] : null; if (l) { a = l; partes.splice(i, 1); i = -1; } } if (a.length > 3 && k(a[0]) === k(a.at(-1))) aneis.push(a); }
  return aneis;
}
if (process.argv[2]) {
  const certos = new Map();
  for (const e of JSON.parse(fs.readFileSync(process.argv[2], 'utf8')).elements) {
    if (!e.bounds || !e.tags?.name) continue;
    const vias = e.type === 'way' ? [e.geometry] : e.members.filter((m) => m.type === 'way' && m.geometry).map((m) => m.geometry.filter(Boolean)), aneis = fechar(vias), b = e.bounds;
    let p;
    if (aneis.length) p = pontoDentro(aneis);
    // Uma muralha é uma linha: serve o meio dela
    else if (e.type === 'way') { const l = vias[0].map((g) => [g.lon * MX, g.lat * MY]); p = l[l.length >> 1]; } else continue;
    const velho = [(b.minlon + b.maxlon) / 2, (b.minlat + b.maxlat) / 2], novo = [p[0] / MX, p[1] / MY];
    certos.set(chave(e.tags.name.trim().replace(/\s+/g, ' '), velho), { velho, novo });
  }
  for (const [f, casas] of [['porto', 5], ['sitios', 6]]) {
    const u = new URL(`../dados/${f}.json`, import.meta.url), d = JSON.parse(fs.readFileSync(u, 'utf8')), longe = [];
    for (const o of d.lugares ?? d.lista) { const q = certos.get(chave(o.n, o.c)); if (!q) continue; const m = Math.hypot((q.novo[0] - o.c[0]) * MX, (q.novo[1] - o.c[1]) * MY); if (m < 4) continue; o.c = q.novo.map((v) => +v.toFixed(casas)); longe.push([Math.round(m), o.n]); }
    fs.writeFileSync(u, JSON.stringify(d));
    console.log(f, longe.length, 'pontos mudados;', longe.filter((x) => x[0] > 25).length, 'mais de 25 m;', longe.sort((a, b) => b[0] - a[0]).slice(0, 14).map((x) => x.join(' m ')).join('; '));
  }
}
