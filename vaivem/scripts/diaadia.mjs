// Recolhe do OpenStreetMap os sítios do dia a dia e os números de porta do Porto: dados/diaadia.json e dados/portas.json.
// Uso: node scripts/diaadia.mjs [sitios.json portas.json, se já estiverem descarregados]
import fs from 'node:fs';
import { ruas } from '../src/data/porto.js';
import { ateRua, ruaMaisPerto } from '../src/services/mapa.service.js';
import { palavras, LIGACAO } from '../src/utils/texto.js';

const AREA = '[out:json][timeout:80];area["boundary"="administrative"]["admin_level"="7"]["name"="Porto"]->.p;';
const pedir = async (q) => (await (await fetch('https://overpass-api.de/api/interpreter', { method: 'POST', headers: { 'User-Agent': 'mapa-3d/0.1' }, body: new URLSearchParams({ data: AREA + q }) })).json()).elements;
const [, , f1, f2] = process.argv, ler = (f) => JSON.parse(fs.readFileSync(f, 'utf8')).elements;
const sitios = f1 ? ler(f1) : await pedir('(nwr(area.p)["shop"~"^(supermarket|mall)$"];nwr(area.p)["amenity"~"^(pharmacy|toilets|drinking_water)$"];);out center tags;');
const moradas = f2 ? ler(f2) : await pedir('nwr(area.p)["addr:housenumber"]["addr:street"];out center tags;');
const centro = (e) => [e.lon ?? e.center?.lon, e.lat ?? e.center?.lat].map((v) => Math.round(v * 1e6) / 1e6);
const recolhido = new Date().toISOString().slice(0, 10), fonte = '© OpenStreetMap contributors (ODbL)';

const TIPOS = { supermarket: 'Supermercado', mall: 'Centro comercial', pharmacy: 'Farmácia', toilets: 'Casa de banho', drinking_water: 'Bebedouro' };
const lista = [];
for (const e of sitios) {
  const t = e.tags, tipo = TIPOS[t.shop] ?? TIPOS[t.amenity], c = centro(e);
  if (!tipo || /^(private|customers|no|permit)$/.test(t.access ?? '')) continue;
  const anonimo = tipo === 'Casa de banho' || tipo === 'Bebedouro', n = anonimo ? tipo : t.name?.trim() ?? (tipo === 'Farmácia' ? tipo : null);
  if (!n || lista.some((o) => o.t === tipo && o.n === n && Math.hypot((o.c[0] - c[0]) * 83830, (o.c[1] - c[1]) * 111195) < (anonimo ? 4 : 30))) continue;
  const rua = ruaMaisPerto(c, 90);
  lista.push({ n, t: tipo, c, ...(t.opening_hours && { h: t.opening_hours }), ...(rua && { r: rua.nome, f: rua.freguesias[0] }), ...(tipo === 'Casa de banho' && { ...(/^(yes|no)$/.test(t.fee ?? '') && { paga: t.fee === 'yes' }), ...(/^(yes|no)$/.test(t.wheelchair ?? '') && { rodas: t.wheelchair === 'yes' }) }) });
}
fs.writeFileSync(new URL('../dados/diaadia.json', import.meta.url), JSON.stringify({ recolhido, fonte, lista }));

// Cada número fica na rua com esse nome que lhe passa mais perto
const chave = (n) => palavras(n).filter((p) => !LIGACAO.has(p)).join(' '), porNome = Map.groupBy(ruas, (r) => chave(r.nome)), portas = {};
let fora = 0, n = 0;
for (const e of moradas) {
  const c = centro(e), r = (porNome.get(chave(e.tags['addr:street'])) ?? []).map((x) => [ateRua(c, x), x]).sort((a, b) => a[0] - b[0])[0];
  if (!r || r[0] > 120) { fora++; continue; }
  for (const x of e.tags['addr:housenumber'].split(/[;,/-]/)) {
    const num = +/^\s*(\d{1,4})\b|^\s*(\d{1,4})[a-z]?\s*$/i.exec(x)?.slice(1).find(Boolean);
    const l = (portas[r[1].id] ??= []);
    if (num && !l.some((p) => p[0] === num)) { l.push([num, ...c]); n++; }
  }
}
for (const l of Object.values(portas)) l.sort((a, b) => a[0] - b[0]);
fs.writeFileSync(new URL('../dados/portas.json', import.meta.url), JSON.stringify({ recolhido, fonte, portas }));
const q = {}; for (const o of lista) q[o.t] = [(q[o.t]?.[0] ?? 0) + 1, (q[o.t]?.[1] ?? 0) + !!o.h]; console.log(q, `${n} portas em ${Object.keys(portas).length} ruas, ${fora} sem rua`);
