// Recolhe do OpenStreetMap as estátuas, os bustos, as esculturas e as fontes do Porto e escreve dados/esculturas.json.
// Uso: node scripts/esculturas.mjs [ficheiro já descarregado]
import fs from 'node:fs';
const Q = `[out:json][timeout:60];area["boundary"="administrative"]["admin_level"="7"]["name"="Porto"]->.p;(nwr(area.p)["name"]["historic"~"^(memorial|monument)$"];nwr(area.p)["name"]["tourism"="artwork"];nwr(area.p)["name"]["amenity"="fountain"];);out center tags;`;
const el = process.argv[2] ? JSON.parse(fs.readFileSync(process.argv[2])).elements
  : (await (await fetch('https://overpass-api.de/api/interpreter', { method: 'POST', headers: { 'User-Agent': 'mapa-3d/0.1' }, body: new URLSearchParams({ data: Q }) })).json()).elements;

const metros = (a, b) => Math.hypot((a[0] - b[0]) * 83830, (a[1] - b[1]) * 111195);
const tipo = (t) => {
  const f = `${t.artwork_type ?? ''} ${t.memorial ?? ''}`;
  if (/bust/.test(f)) return 'Busto';
  if (/statue/.test(f)) return t.amenity === 'fountain' && !/Menina Nua/.test(t.name) ? 'Fonte' : 'Estátua';
  if (/sculpture|installation|obelisk/.test(f)) return 'Escultura';
  if (t.amenity === 'fountain' || /^(Fonte|Chafariz) /.test(t.name)) return 'Fonte';
  return null;
};
// Peças de uma fachada ou de um conjunto, e obras sem nome próprio, não contam como sítio
const FORA = /^(sem t[ií]tulo|escultura d|esculturas da|est[áa]tuas e|chafariz$|fonte$|fontes d'art|atalantes|cari[áa]tides|figuras da concha|modelo|ossu[áa]rio|bras[ãa]o|al[çc]ado|balaustrada|a majestade|norteshopping|chamin[ée]$|tanque|espelho|marco$|menina$|meninas$|joão ant)/i;
const limpo = (n) => n.replace(/\s*\([^)]*\d{4}[^)]*\)?/g, '').replace(/^joão/, 'João').replace(/\)\)$/, ')').replace(/\bTrabalhom título$/, 'Trabalho').replace(/Monchique\.$/, 'Monchique').trim();
const NOMES = { 'Dom Pedro IV': 'Monumento a D. Pedro IV', 'Dom Pedro V': 'Monumento a D. Pedro V', 'Heróis da Guerra Peninsular': 'Monumento aos Heróis da Guerra Peninsular', 'Monumento ao Infante Dom Henrique': 'Monumento ao Infante D. Henrique', 'Estátua Equestre de Dom João VI': 'Estátua equestre de D. João VI', 'Vímara Peres': 'Estátua de Vímara Peres', 'Menina Nua - A Juventude': 'A Juventude (Menina Nua)', 'Almeida Garrett': 'Monumento a Almeida Garrett', 'Pela Grei / Monumento aos Tripeiros': 'Monumento aos Tripeiros', 'Dom Afonso Henriques': 'Estátua de D. Afonso Henriques' };
const lista = [];
for (const e of el) {
  const t = e.tags, tp = tipo(t), c = [e.lon ?? e.center?.lon, e.lat ?? e.center?.lat].map((v) => Math.round(v * 1e6) / 1e6);
  if (!tp || FORA.test(t.name)) continue;
  const n = NOMES[t.name] ?? limpo(t.name);
  if (lista.some((o) => o.n === n && metros(o.c, c) < 160)) continue;
  const ano = /^\d{4}/.exec(t.start_date ?? '')?.[0];
  const autor = t.artist_name?.split(';')[0].replace(/\s*\(.*$/, '').trim();
  lista.push({ n, t: tp, c, ...(autor && !/^(desconhecido|unknown|ass\.)/i.test(autor) && { a: autor }), ...(ano && { d: +ano }) });
}
fs.writeFileSync(new URL('../dados/esculturas.json', import.meta.url), JSON.stringify({ recolhido: new Date().toISOString().slice(0, 10), fonte: '© OpenStreetMap contributors (ODbL)', lista }));
// Onde o mapa não planta árvores, para não taparem as estátuas: metros a partir da origem da cena
const RAD = Math.PI / 180, O = [-8.6105, 41.147], R = 6371008.8 * Math.cos(O[1] * RAD), merc = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * RAD) / 2));
fs.writeFileSync(new URL('./clareiras.json', import.meta.url), JSON.stringify(lista.map(({ c }) => [Math.round((c[0] - O[0]) * RAD * R), Math.round(-(merc(c[1]) - merc(O[1])) * R)])));
const q = {}; for (const o of lista) q[o.t] = (q[o.t] ?? 0) + 1; console.log(lista.length, q);
