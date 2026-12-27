// O desenho do mapa: telha, calçada, jardins e rio azul, de dia e de noite.
export const PALETAS = {
  dia: {
    terra: '#ebe5d6', relva: '#b5d694', jardim: '#c3dda4', mata: '#8fbf78', campo: '#a4cf7f', cemiterio: '#cfdcc0', areia: '#f3dea6', agua: '#4f9fc9', cais: '#d3c9b4', sombra: '#5d5546', luz: '#ffffff',
    passeio: '#d8cfbd', via: '#a3a9ae', viaGrande: '#8f969d', viaRapida: '#7c848c', traco: '#ffffff', calcada: '#e6d5b3', cubo: '#a49e94', lancil: '#eeeae0', asfalto: '#868d94', pedra: '#99938a', praca: '#c9c0af', lugares: '#a0a6ab', saibro: '#e2cfa3', relvado: '#9cc878', branca: '#f1ece0', preta: '#4a4d50', caminho: '#d9c08c', carril: '#6d6259', travessas: '#a89880',
    telhado: '#d98e68', casa: '#d98e68', casaAlta: '#d9d2c4',
    texto: '#2b3036', halo: '#fffdf6', textoAgua: '#0f4766', ceu: '#8fc7ea', horizonte: '#e6f1f4', nevoa: '#dfe9ea', lento: '#ffb000', parado: '#d4152f', selecao: '#1648c8', paragem: '#0b5c8a', historia: '#7a3414',
  },
  noite: {
    terra: '#1d232c', relva: '#1f3530', jardim: '#22392f', mata: '#1a322b', campo: '#28483a', cemiterio: '#243530', areia: '#3b372d', agua: '#0c2338', cais: '#2c3036', sombra: '#04060a', luz: '#33404e',
    passeio: '#2b323b', via: '#4b525b', viaGrande: '#6d5a3c', viaRapida: '#86683b', traco: '#d9c08c', calcada: '#3a3a38', cubo: '#34373b', lancil: '#4a5058', asfalto: '#5a5142', pedra: '#574c3d', praca: '#3b3a39', lugares: '#454b52', saibro: '#4a4434', relvado: '#25422f', branca: '#5a574e', preta: '#23282e', caminho: '#4a4538', carril: '#6d7078', travessas: '#3b4048',
    telhado: '#4a3936', casa: '#4a3936', casaAlta: '#4b5561',
    texto: '#e3e9ee', halo: '#141a21', textoAgua: '#8fbbd8', ceu: '#0a1220', horizonte: '#24303f', nevoa: '#18202a', lento: '#ffc23d', parado: '#ff5468', selecao: '#7fb0ff', paragem: '#8fd0f5', historia: '#f0b48a',
  },
};

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), hex = (c) => `#${c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('')}`;
const entre = (a, b, k) => rgb(a).map((v, i) => v + (rgb(b)[i] - v) * k);
// Letras e sinais não passam pelo meio-termo, onde deixavam de se ler: ou são de dia ou são de noite
// Uma cor por grupo de sítios, de dia e de noite
export const CORES_GRUPO = {'miradouros': ['#0b6e4f', '#5fd3a6'], 'metro': ['#1648c8', '#7fb0ff'], 'museus': ['#7b2d8b', '#d79be6'], 'jardins': ['#2f7d1f', '#8fd47d'], 'igrejas': ['#8a5a00', '#e8bd62'], 'mercados': ['#b3261e', '#ff9a90'], 'estatuas': ['#3f5f52', '#a3cdbb'], 'fontes': ['#00708a', '#6fd3ea'], 'universidades': ['#4a3aa8', '#b1a6ff'], 'teatros': ['#a8175e', '#ff93c4'], 'bibliotecas': ['#7a4a2b', '#dcae8c'], 'praias': ['#a34a00', '#ffb37a'], 'supermercados': ['#b5460f', '#ffa06b'], 'shoppings': ['#8a1f6b', '#f39ad6'], 'farmacias': ['#0a7a3c', '#6fdc9c'], 'wc': ['#34506b', '#a9c4dd'], 'agua': ['#0076a8', '#74cdf5'], 'restaurantes': ['#a3341c', '#ff9d85'], 'cafes': ['#6b4423', '#dcb48c'], 'lojas': ['#8a3c9c', '#dfa0ee'], 'saude': ['#b3123c', '#ff93ac'], 'hoteis': ['#2c4f9e', '#9dbcff']};
// Os menos importantes são pontos pequenos, com nome só de muito perto
const PEQUENOS = ['wc', 'agua'];
const corGrupo = (p) => ['match', ['get', 'grupo'], ...Object.entries(CORES_GRUPO).flatMap(([g, c]) => [g, c[p.halo === '#141a21' ? 1 : 0]]), p.selecao];
const DE_LER = new Set(['texto', 'halo', 'textoAgua', 'lento', 'parado', 'selecao', 'paragem', 'historia']);
const POENTE = { ceu: '#6f86b8', horizonte: '#f3a56b', nevoa: '#e3b08c', agua: '#b98a78' };
/** A paleta para uma luz: k de 0 (dia) a 1 (noite), com o tom do poente e o cinzento das nuvens. */
export function misturar({ k, quente, nuvens, escuro, nevoeiro, sol = 1, az = 215, alt = 48 }) {
  const p = { azimute: az, altura: alt, sol, noite: k };
  for (const [c, v] of Object.entries(PALETAS.dia)) {
    if (DE_LER.has(c)) { p[c] = PALETAS[escuro ? 'noite' : 'dia'][c]; continue; }
    let x = entre(v, PALETAS.noite[c], k);
    const ar = c === 'ceu' || c === 'horizonte' || c === 'nevoa';
    if (POENTE[c]) x = x.map((q, i) => q + (rgb(POENTE[c])[i] - q) * quente * (ar ? 0.8 : 0.35));
    else x = [x[0] * (1 + 0.05 * quente), x[1] * (1 - 0.06 * quente), x[2] * (1 - 0.17 * quente)];
    const cinza = (x[0] * 0.3 + x[1] * 0.59 + x[2] * 0.11), n = nuvens * (ar || c === 'agua' ? 0.75 : 0.3), apaga = 1 - nuvens * 0.1;
    x = x.map((q, i) => (q + (cinza * [0.98, 1, 1.04][i] - q) * n) * apaga);
    if (ar && nevoeiro) { const f = rgb(k > 0.5 ? '#39434d' : '#d9dfe1'); x = x.map((q, i) => q + (f[i] - q) * nevoeiro * 0.45); }
    p[c] = hex(x);
  }
  p.denso = nevoeiro;
  return p;
}

const rio = { type: 'Polygon', coordinates: [[[-8.66, 41.1335], [-8.575, 41.1335], [-8.575, 41.1465], [-8.6, 41.1455], [-8.62, 41.1455], [-8.628, 41.1475], [-8.636, 41.1503], [-8.66, 41.1503], [-8.66, 41.1335]]] };
// De perto as pontes e os viadutos são 3D, por isso as linhas deles não se pintam no chão
const semPontes = ['any', ['!=', ['get', 'brunnel'], 'bridge'], ['all', ['<', ['zoom'], 14], ['!', ['within', rio]]]];
const fora = (lng, lat, m) => ['>', ['distance', { type: 'Point', coordinates: [lng, lat] }], m];
const classe = (...c) => ['in', ['get', 'class'], ['literal', c]];
// De dentro do comboio veem-se os dois carris; de cima chega um traço
const doisCarris = (c) => { c.paint['line-gap-width'] = ['interpolate', ['exponential', 2], ['zoom'], 19, 0, 19.2, 14, 22, 100]; return c; };
// Acima de 19 só se está dentro de um autocarro: a estrada fica com a largura de verdade
const larg = (a, b, c) => ['interpolate', ['exponential', 1.6], ['zoom'], 12, a, 15, b, 19, c, 20, c * 2.8, 22, c * 11];
const RUAS = classe('minor', 'service', 'tertiary');
const GRANDES = classe('secondary', 'primary', 'trunk', 'motorway');
const INTEIRO = ['to-string', ['coalesce', ['get', 'name:pt'], ['get', 'name']]];
// «Freguesia de São Mamede de Infesta» ocupava meio ecrã e tapava os autocarros
const NOME = ['case', ['in', ['slice', INTEIRO, 0, 13], ['literal', ['Freguesia de ', 'Freguesia da ', 'Freguesia do ']]], ['slice', INTEIRO, 13], INTEIRO];

const altura = ['coalesce', ['get', 'render_height'], 6];
export const corCasas = (p) => ['interpolate', ['linear'], altura, 0, p.casa, 25, p.casa, 70, p.casaAlta];

// Versão e limites das ruas ao pormenor (dados/ruas.json); scripts/pormenor.mjs acerta esta linha
export const PORMENOR = {"v":"24226af5","caixa":[-8.7219907,41.0965985,-8.54862,41.211262]};
// Largura em metros, seja qual for a aproximação
const metros = ['interpolate', ['exponential', 2], ['zoom'], 14, ['*', ['get', 'w'], 0.278], 22, ['*', ['get', 'w'], 71.2]];
const pormenor = (p) => {
  const z = 15.2, tons = Object.fromEntries(Object.entries({ passeio: 'passeio', praca: 'praca', cubo: 'cubo', lancil: 'lancil', beira: 'lancil', lugares: 'lugares', 'lugares-pedra': 'pedra', estrada: 'asfalto', alcatrao: 'asfalto', pedra: 'pedra', empedrado: 'pedra', remendo: 'asfalto', 'remendo-pedra': 'pedra', jardim: 'passeio', saibro: 'saibro', relvado: 'relvado', branca: 'branca' }).map(([t, c]) => [t, p[c]]));
  // Peças seguidas da mesma forma vão na mesma camada, cada uma com a sua cor: menos camadas, menos trabalho para o telemóvel
  const cor = (t) => (t.length > 1 ? ['match', ['get', 't'], ...t.slice(1).flatMap((x) => [x, tons[x]]), tons[t[0]]] : tons[t[0]] ?? p.traco);
  const camada = (forma, tipo, t, min, paint, layout = {}) => ({ id: `pormenor-${tipo}-${t[0]}`, type: tipo, source: 'pormenor', 'source-layer': 'r', minzoom: min, filter: ['all', ['==', ['geometry-type'], forma], ['in', ['get', 't'], ['literal', t]]], layout, paint });
  const cheio = (...t) => camada('Polygon', 'fill', t, z, { 'fill-color': cor(t) });
  const risco = (t, { min = z, cap = 'butt', traco, c = cor(t) } = {}) => camada('LineString', 'line', t, min, { 'line-color': c, 'line-width': metros, ...(traco && { 'line-dasharray': traco }) }, { 'line-cap': cap, 'line-join': 'round', ...(t.length > 1 && { 'line-sort-key': ['match', ['get', 't'], ...t.slice(1).flatMap((x, i) => [x, i + 1]), 0] }) });
  return [
    cheio('passeio', 'praca'), risco(['passeio', 'cubo', 'lancil'], { cap: 'round' }), cheio('beira'), risco(['lugares', 'lugares-pedra']),
    risco(['pedra', 'estrada'], { cap: 'round' }), cheio('alcatrao', 'empedrado'), risco(['remendo', 'remendo-pedra']),
    risco(['faixa'], { min: 16, traco: [21, 28] }), risco(['eixo', 'paragem'], { min: 16, c: p.traco }), cheio('sinal'), risco(['zebra'], { min: 15.8, traco: [0.147, 0.147] }),
    cheio('jardim', 'saibro', 'relvado', 'branca'), risco(['preta'], { c: p.preta }), { ...cheio('tinta'), paint: { 'fill-color': p.preta } },
  ];
};

export function estilo(p) {
  const mancha = (id, camada, filtro, cor, min = 10) => ({ id, type: 'fill', source: 'omt', 'source-layer': camada, minzoom: min, filter: filtro, paint: { 'fill-color': cor } });
  const vias = (id, filtro, cor, l, min = 11, traco) => ({ id, type: 'line', source: 'omt', 'source-layer': 'transportation', minzoom: min, filter: ['all', ['==', ['geometry-type'], 'LineString'], ['!=', ['get', 'brunnel'], 'tunnel'], semPontes, filtro], layout: { 'line-cap': traco ? 'butt' : 'round', 'line-join': 'round' }, paint: { 'line-color': cor, 'line-width': l, ...(traco && { 'line-dasharray': traco }) } });
  const nome = (id, camada, min, filtro, layout, paint = {}) => ({ id, type: 'symbol', source: 'omt', 'source-layer': camada, minzoom: min, filter: filtro, layout: { 'text-field': NOME, 'text-font': ['Noto Sans Regular'], 'text-size': 12, ...layout }, paint: { 'text-color': p.texto, 'text-halo-color': p.halo, 'text-halo-width': 1.4, ...paint } });
  const vazio = { type: 'geojson', data: { type: 'FeatureCollection', features: [] } };
  const relevo = { type: 'raster-dem', tiles: [`${self.location.origin}/mapa/relevo/{z}/{x}/{y}.png?v=4`], bounds: [-9.05, 40.85, -8.15, 41.55], encoding: 'terrarium', tileSize: 256, minzoom: 9, maxzoom: 15 };
  return {
    version: 8, transition: { duration: 0, delay: 0 },
    glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
    sources: {
      pormenor: { type: 'vector', tiles: [`${self.location.origin}/mapa/ruas/{z}/{x}/{y}?v=${PORMENOR.v}`], bounds: PORMENOR.caixa, minzoom: 15, maxzoom: 16 },
      omt: { type: 'vector', url: 'https://tiles.openfreemap.org/planet' },
      relevo: { ...relevo, attribution: 'Relevo: <a href="https://registry.opendata.aws/terrain-tiles/">Terrain Tiles</a>' },
      encostas: relevo,
      selecao: vazio,
      transito: vazio,
      metro: vazio, estacoes: vazio, gares: vazio,
      grupo: vazio, paragens: vazio, historia: vazio, favoritos: vazio,
    },
    terrain: { source: 'relevo', exaggeration: 1 },
    sky: { 'sky-color': p.ceu, 'horizon-color': p.horizonte, 'fog-color': p.nevoa, 'sky-horizon-blend': 0.6, 'horizon-fog-blend': 0.7, 'fog-ground-blend': [0.72, 0.4, 0.1][p.denso ?? 0] },
    light: { anchor: 'map', position: [1.3, p.azimute ?? 215, 90 - Math.max(12, p.altura ?? 48)], color: '#fffdf9', intensity: 0.2 + 0.08 * (p.sol ?? 1) },
    layers: [
      { id: 'terra', type: 'background', paint: { 'background-color': p.terra } },
      mancha('relva', 'landcover', classe('grass', 'farmland'), p.relva),
      mancha('jardins', 'landcover', ['in', ['get', 'subclass'], ['literal', ['garden', 'park', 'village_green']]], p.jardim),
      mancha('mata', 'landcover', classe('wood'), p.mata),
      mancha('areia', 'landcover', classe('sand'), p.areia),
      mancha('cemiterios', 'landuse', classe('cemetery'), p.cemiterio),
      mancha('campos', 'landuse', classe('pitch', 'stadium', 'playground'), p.campo),
      { id: 'encostas', type: 'hillshade', source: 'encostas', paint: { 'hillshade-shadow-color': p.sombra, 'hillshade-highlight-color': p.luz, 'hillshade-accent-color': p.sombra, 'hillshade-exaggeration': 0.22, 'hillshade-illumination-direction': Math.round(p.azimute ?? 215) % 360 } },
      { id: 'agua', type: 'fill', source: 'omt', 'source-layer': 'water', filter: ['!=', ['get', 'brunnel'], 'tunnel'], paint: { 'fill-color': p.agua } },
      // O muro do cais: esconde os dentes que o relevo faz na beira do rio
      { id: 'cais', type: 'line', source: 'omt', 'source-layer': 'water', minzoom: 14, filter: ['all', ['==', ['get', 'class'], 'river'], ['!=', ['get', 'brunnel'], 'tunnel']], paint: { 'line-color': p.cais, 'line-width': ['interpolate', ['exponential', 2], ['zoom'], 14, 1.6, 20, 102] } },
      mancha('calcada', 'transportation', ['all', ['==', ['geometry-type'], 'Polygon'], classe('path')], p.calcada),
      mancha('telhados', 'building', true, p.telhado, 13),
      vias('caminhos', classe('path', 'track'), p.caminho, larg(0.3, 1, 7), 14.5, [2, 1.2]),
      vias('ruas-berma', RUAS, p.passeio, larg(0.6, 5.4, 46), 13),
      vias('grandes-berma', GRANDES, p.passeio, larg(2, 10, 66)),
      vias('ruas', RUAS, p.via, larg(0.5, 3.4, 30), 12.5),
      vias('grandes', classe('secondary', 'primary'), p.viaGrande, larg(1.6, 7, 48)),
      vias('rapidas', classe('trunk', 'motorway'), p.viaRapida, larg(2, 8.5, 56)),
      vias('tracos', classe('tertiary', 'secondary', 'primary', 'trunk', 'motorway'), p.traco, larg(0, 0.5, 2.2), 15.2, [7, 6]),
      // Zonas desenhadas ao pormenor, com as medidas verdadeiras em metros
      ...pormenor(p),
      vias('travessas', classe('rail', 'transit'), p.travessas, larg(1, 3.4, 20), 14.5, [0.3, 0.5]),
      doisCarris(vias('carris', classe('rail', 'transit'), p.carril, ['interpolate', ['exponential', 1.6], ['zoom'], 12, 0.7, 15, 1.1, 19, 5, 19.2, 2.4, 22, 12])),
      { id: 'metro-tunel', type: 'line', source: 'metro', filter: ['get', 'tunel'], layout: { 'line-join': 'round' }, paint: { 'line-color': ['get', 'cor'], 'line-width': larg(2, 3.4, 5), 'line-offset': ['interpolate', ['linear'], ['zoom'], 12, ['*', ['get', 'lado'], 2.2], 16, ['*', ['get', 'lado'], 4]], 'line-dasharray': [1.6, 1], 'line-opacity': 0.85 } },
      { id: 'metro', type: 'line', source: 'metro', filter: ['all', ['!', ['get', 'tunel']], ['any', ['!', ['get', 'ponte']], ['<', ['zoom'], 13]]], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': ['get', 'cor'], 'line-width': larg(2, 3.4, 5), 'line-offset': ['interpolate', ['linear'], ['zoom'], 12, ['*', ['get', 'lado'], 2.2], 16, ['*', ['get', 'lado'], 4]] } },
      { id: 'transito', type: 'line', source: 'transito', layout: { 'line-cap': 'round', 'line-join': 'round', 'line-sort-key': ['get', 'nivel'] }, paint: { 'line-color': ['match', ['get', 'nivel'], 2, p.parado, p.lento], 'line-width': larg(2.5, 5, 16), 'line-offset': larg(1, 1.5, 9), 'line-opacity': ['case', ['>', ['get', 'autocarros'], 1], 1, 0.75] } },
      {
        id: 'casas', type: 'fill-extrusion', source: 'omt', 'source-layer': 'building', minzoom: 13.2, maxzoom: 14,
        filter: ['all', ['!=', ['get', 'hide_3d'], true], fora(-8.63078, 41.15888, 22), fora(-8.58375, 41.1618, 40), fora(-8.62589, 41.14682, 22)],
        paint: {
          'fill-extrusion-color': corCasas(p),
          'fill-extrusion-height': ['interpolate', ['linear'], ['zoom'], 13.2, 0, 13.8, altura],
          'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0],
          'fill-extrusion-opacity': 1, 'fill-extrusion-vertical-gradient': true,
        },
      },
      { id: 'selecao-halo', type: 'line', source: 'selecao', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': ['coalesce', ['get', 'cor'], p.selecao], 'line-opacity': 0.28, 'line-width': larg(9, 20, 34) } },
      { id: 'selecao', type: 'line', source: 'selecao', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': ['coalesce', ['get', 'cor'], p.selecao], 'line-width': larg(3.5, 7.5, 13) } },
      { id: 'paragens', type: 'circle', source: 'paragens', minzoom: 15, paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 12, 2.5, 15, 3.5, 18, 8], 'circle-color': p.halo, 'circle-stroke-color': p.paragem, 'circle-stroke-width': ['interpolate', ['linear'], ['zoom'], 12, 1.5, 18, 3.5], 'circle-pitch-alignment': 'viewport' } },
      { id: 'estacoes', type: 'circle', source: 'estacoes', minzoom: 11.5, paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 12, 3, 15, 6, 18, 8], 'circle-color': p.halo, 'circle-stroke-color': p.texto, 'circle-stroke-width': ['interpolate', ['linear'], ['zoom'], 12, 1.8, 18, 4], 'circle-pitch-alignment': 'viewport' } },
      { id: 'gares', type: 'circle', source: 'gares', minzoom: 11.5, paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 12, 3.5, 15, 6.5, 18, 9], 'circle-color': p.texto, 'circle-stroke-color': p.halo, 'circle-stroke-width': ['interpolate', ['linear'], ['zoom'], 12, 1.8, 18, 4], 'circle-pitch-alignment': 'viewport' } },
      nome('nomes-ruas', 'transportation_name', 14.6, ['all', ['!=', ['get', 'brunnel'], 'tunnel'], ['!', ['in', 'tabuleiro', ['to-string', ['get', 'name']]]], classe('minor', 'service', 'tertiary', 'path')], { 'symbol-placement': 'line', 'text-size': 11.5, 'symbol-spacing': 380 }),
      nome('nomes-grandes', 'transportation_name', 12.8, classe('secondary', 'primary', 'trunk', 'motorway'), { 'symbol-placement': 'line', 'text-size': 13, 'symbol-spacing': 420 }),
      nome('nomes-agua', 'water_name', 11, classe('ocean', 'sea', 'bay', 'river'), { 'text-size': 15, 'text-letter-spacing': 0.12, 'text-font': ['Noto Sans Italic'] }, { 'text-color': p.textoAgua, 'text-halo-width': 0 }),
      nome('nomes-rio', 'waterway', 12, ['==', ['get', 'class'], 'river'], { 'symbol-placement': 'line', 'text-size': 16, 'text-letter-spacing': 0.2, 'symbol-spacing': 700, 'text-font': ['Noto Sans Italic'] }, { 'text-color': p.textoAgua, 'text-halo-width': 0 }),
      nome('nomes-zonas', 'place', 11, classe('suburb', 'quarter', 'neighbourhood', 'city', 'town'), { 'text-font': ['Noto Sans Bold'], 'text-size': ['interpolate', ['linear'], ['zoom'], 12, ['match', ['get', 'class'], ['city', 'town'], 14, 'suburb', 12, 11], 14, ['match', ['get', 'class'], ['city', 'town'], 17, 'suburb', 14.5, 12.5]], 'text-max-width': 8 }, { 'text-opacity': ['interpolate', ['linear'], ['zoom'], 15.6, 1, 16.4, 0] }),
      { id: 'paragens-nomes', type: 'symbol', source: 'paragens', minzoom: 16.4, layout: { 'text-field': ['get', 'nome'], 'text-font': ['Noto Sans Regular'], 'text-size': 11.5, 'text-offset': [0, 0.9], 'text-anchor': 'top', 'text-max-width': 9 }, paint: { 'text-color': p.paragem, 'text-halo-color': p.halo, 'text-halo-width': 1.6 } },
      { id: 'estacoes-nomes', type: 'symbol', source: 'estacoes', minzoom: 13.8, layout: { 'text-field': ['get', 'nome'], 'text-font': ['Noto Sans Bold'], 'text-size': 12.5, 'text-offset': [0, 1], 'text-anchor': 'top', 'text-max-width': 9 }, paint: { 'text-color': p.texto, 'text-halo-color': p.halo, 'text-halo-width': 1.8 } },
      { id: 'gares-nomes', type: 'symbol', source: 'gares', minzoom: 13.2, layout: { 'text-field': ['get', 'nome'], 'text-font': ['Noto Sans Bold'], 'text-size': 13, 'text-offset': [0, 1.1], 'text-anchor': 'top', 'text-max-width': 9 }, paint: { 'text-color': p.texto, 'text-halo-color': p.halo, 'text-halo-width': 2 } },
      { id: 'historia', type: 'symbol', source: 'historia', minzoom: 13.6, filter: ['get', 'existe'], layout: { 'text-field': ['get', 'nome'], 'text-font': ['Noto Sans Bold'], 'text-size': 13, 'text-offset': [0, 1.2], 'text-anchor': 'top', 'text-max-width': 8 }, paint: { 'text-color': p.historia, 'text-halo-color': p.halo, 'text-halo-width': 1.8 } },
      { id: 'grupo', type: 'circle', source: 'grupo', paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 12, ['match', ['get', 'grupo'], PEQUENOS, 1.8, 4.5], 17, ['match', ['get', 'grupo'], PEQUENOS, 5, 9]], 'circle-color': corGrupo(p), 'circle-opacity': ['case', ['==', ['get', 'fechado'], 1], 0.4, 1], 'circle-stroke-color': p.halo, 'circle-stroke-width': ['match', ['get', 'grupo'], PEQUENOS, 1, 2], 'circle-pitch-alignment': 'viewport' } },
      { id: 'grupo-nomes', type: 'symbol', source: 'grupo', minzoom: 13.4, layout: { 'text-field': ['step', ['zoom'], ['match', ['get', 'grupo'], PEQUENOS, '', ['get', 'nome']], 17.2, ['get', 'nome']], 'text-font': ['Noto Sans Bold'], 'text-size': 12.5, 'text-offset': [0, 1.1], 'text-anchor': 'top', 'text-max-width': 9 }, paint: { 'text-color': corGrupo(p), 'text-halo-color': p.halo, 'text-halo-width': 1.8 } },
      { id: 'favoritos', type: 'circle', source: 'favoritos', paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 12, 6, 17, 10], 'circle-color': '#ffc531', 'circle-stroke-color': p.texto, 'circle-stroke-width': 2, 'circle-pitch-alignment': 'viewport' } },
      { id: 'favoritos-nomes', type: 'symbol', source: 'favoritos', layout: { 'text-field': ['get', 'nome'], 'text-font': ['Noto Sans Bold'], 'text-size': 13, 'text-offset': [0, 1.1], 'text-anchor': 'top', 'text-max-width': 9 }, paint: { 'text-color': p.texto, 'text-halo-color': p.halo, 'text-halo-width': 2 } },
    ],
  };
}
