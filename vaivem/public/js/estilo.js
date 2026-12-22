// O desenho do mapa: telha, calçada, jardins e rio azul, de dia e de noite.
export const PALETAS = {
  dia: {
    terra: '#ebe5d6', relva: '#b5d694', jardim: '#c3dda4', mata: '#8fbf78', campo: '#a4cf7f', cemiterio: '#cfdcc0', areia: '#f3dea6', agua: '#4f9fc9', sombra: '#5d5546', luz: '#ffffff',
    passeio: '#d8cfbd', via: '#a3a9ae', viaGrande: '#8f969d', viaRapida: '#7c848c', traco: '#ffffff', calcada: '#e6d5b3', caminho: '#d9c08c', carril: '#6d6259', travessas: '#a89880',
    telhado: '#d98e68', casa: '#d98e68', casaAlta: '#d9d2c4',
    texto: '#2b3036', halo: '#fffdf6', textoAgua: '#0f4766', ceu: '#8fc7ea', horizonte: '#e6f1f4', nevoa: '#dfe9ea', selecao: '#1648c8',
  },
  noite: {
    terra: '#1d232c', relva: '#1f3530', jardim: '#22392f', mata: '#1a322b', campo: '#28483a', cemiterio: '#243530', areia: '#3b372d', agua: '#0c2338', sombra: '#04060a', luz: '#33404e',
    passeio: '#2b323b', via: '#4b525b', viaGrande: '#6d5a3c', viaRapida: '#86683b', traco: '#d9c08c', calcada: '#3a3a38', caminho: '#4a4538', carril: '#6d7078', travessas: '#3b4048',
    telhado: '#4a3936', casa: '#4a3936', casaAlta: '#4b5561',
    texto: '#e3e9ee', halo: '#141a21', textoAgua: '#8fbbd8', ceu: '#0a1220', horizonte: '#24303f', nevoa: '#18202a', selecao: '#7fb0ff',
  },
};

const rio = { type: 'Polygon', coordinates: [[[-8.66, 41.1335], [-8.575, 41.1335], [-8.575, 41.1465], [-8.6, 41.1455], [-8.62, 41.1455], [-8.628, 41.1475], [-8.636, 41.1503], [-8.66, 41.1503], [-8.66, 41.1335]]] };
// As pontes grandes são modelos 3D, por isso as linhas delas não se pintam sobre o rio
const semPontes = ['!', ['all', ['==', ['get', 'brunnel'], 'bridge'], ['within', rio]]];
const fora = (lng, lat, m) => ['>', ['distance', { type: 'Point', coordinates: [lng, lat] }], m];
const classe = (...c) => ['in', ['get', 'class'], ['literal', c]];
const larg = (a, b, c) => ['interpolate', ['exponential', 1.6], ['zoom'], 12, a, 15, b, 19, c];
const RUAS = classe('minor', 'service', 'tertiary');
const GRANDES = classe('secondary', 'primary', 'trunk', 'motorway');
const NOME = ['coalesce', ['get', 'name:pt'], ['get', 'name']];

const altura = ['coalesce', ['get', 'render_height'], 6];
export const corCasas = (p) => ['interpolate', ['linear'], altura, 0, p.casa, 25, p.casa, 70, p.casaAlta];

export function estilo(p) {
  const mancha = (id, camada, filtro, cor, min = 10) => ({ id, type: 'fill', source: 'omt', 'source-layer': camada, minzoom: min, filter: filtro, paint: { 'fill-color': cor } });
  const vias = (id, filtro, cor, l, min = 11, traco) => ({ id, type: 'line', source: 'omt', 'source-layer': 'transportation', minzoom: min, filter: ['all', ['==', ['geometry-type'], 'LineString'], ['!=', ['get', 'brunnel'], 'tunnel'], semPontes, filtro], layout: { 'line-cap': traco ? 'butt' : 'round', 'line-join': 'round' }, paint: { 'line-color': cor, 'line-width': l, ...(traco && { 'line-dasharray': traco }) } });
  const nome = (id, camada, min, filtro, layout, paint = {}) => ({ id, type: 'symbol', source: 'omt', 'source-layer': camada, minzoom: min, filter: filtro, layout: { 'text-field': NOME, 'text-font': ['Noto Sans Regular'], 'text-size': 12, ...layout }, paint: { 'text-color': p.texto, 'text-halo-color': p.halo, 'text-halo-width': 1.4, ...paint } });
  const vazio = { type: 'geojson', data: { type: 'FeatureCollection', features: [] } };
  const relevo = { type: 'raster-dem', tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'], encoding: 'terrarium', tileSize: 256, maxzoom: 15 };
  return {
    version: 8,
    glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
    sources: {
      omt: { type: 'vector', url: 'https://tiles.openfreemap.org/planet' },
      relevo: { ...relevo, attribution: 'Relevo: <a href="https://registry.opendata.aws/terrain-tiles/">Terrain Tiles</a>' },
      encostas: relevo,
      selecao: vazio,
      grupo: { ...vazio, promoteId: 'id' },
    },
    terrain: { source: 'relevo', exaggeration: 1 },
    sky: { 'sky-color': p.ceu, 'horizon-color': p.horizonte, 'fog-color': p.nevoa, 'sky-horizon-blend': 0.6, 'horizon-fog-blend': 0.7, 'fog-ground-blend': 0.72 },
    light: { anchor: 'map', position: [1.3, 215, 42], color: '#fffdf9', intensity: 0.26 },
    layers: [
      { id: 'terra', type: 'background', paint: { 'background-color': p.terra } },
      mancha('relva', 'landcover', classe('grass', 'farmland'), p.relva),
      mancha('jardins', 'landcover', ['in', ['get', 'subclass'], ['literal', ['garden', 'park', 'village_green']]], p.jardim),
      mancha('mata', 'landcover', classe('wood'), p.mata),
      mancha('areia', 'landcover', classe('sand'), p.areia),
      mancha('cemiterios', 'landuse', classe('cemetery'), p.cemiterio),
      mancha('campos', 'landuse', classe('pitch', 'stadium', 'playground'), p.campo),
      { id: 'encostas', type: 'hillshade', source: 'encostas', paint: { 'hillshade-shadow-color': p.sombra, 'hillshade-highlight-color': p.luz, 'hillshade-accent-color': p.sombra, 'hillshade-exaggeration': 0.22, 'hillshade-illumination-direction': 215 } },
      { id: 'agua', type: 'fill', source: 'omt', 'source-layer': 'water', filter: ['!=', ['get', 'brunnel'], 'tunnel'], paint: { 'fill-color': p.agua } },
      mancha('calcada', 'transportation', ['all', ['==', ['geometry-type'], 'Polygon'], classe('path')], p.calcada),
      mancha('telhados', 'building', true, p.telhado, 13),
      vias('caminhos', classe('path', 'track'), p.caminho, larg(0.3, 1, 7), 14.5, [2, 1.2]),
      vias('ruas-berma', RUAS, p.passeio, larg(0.6, 5.4, 46), 13),
      vias('grandes-berma', GRANDES, p.passeio, larg(2, 10, 66)),
      vias('ruas', RUAS, p.via, larg(0.5, 3.4, 30), 12.5),
      vias('grandes', classe('secondary', 'primary'), p.viaGrande, larg(1.6, 7, 48)),
      vias('rapidas', classe('trunk', 'motorway'), p.viaRapida, larg(2, 8.5, 56)),
      vias('tracos', classe('tertiary', 'secondary', 'primary', 'trunk', 'motorway'), p.traco, larg(0, 0.5, 2.2), 15.2, [7, 6]),
      vias('travessas', classe('rail', 'transit'), p.travessas, larg(1, 3.4, 20), 14.5, [0.3, 0.5]),
      vias('carris', classe('rail', 'transit'), p.carril, larg(0.7, 1.1, 5)),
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
      { id: 'selecao-halo', type: 'line', source: 'selecao', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': p.selecao, 'line-opacity': 0.28, 'line-width': larg(9, 20, 72) } },
      { id: 'selecao', type: 'line', source: 'selecao', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': p.selecao, 'line-width': larg(3.5, 7.5, 36) } },
      nome('nomes-ruas', 'transportation_name', 14.6, ['all', ['!=', ['get', 'brunnel'], 'tunnel'], classe('minor', 'service', 'tertiary', 'path')], { 'symbol-placement': 'line', 'text-size': 11.5, 'symbol-spacing': 380 }),
      nome('nomes-grandes', 'transportation_name', 12.8, classe('secondary', 'primary', 'trunk', 'motorway'), { 'symbol-placement': 'line', 'text-size': 13, 'symbol-spacing': 420 }),
      nome('nomes-agua', 'water_name', 11, classe('ocean', 'sea', 'bay', 'river'), { 'text-size': 15, 'text-letter-spacing': 0.12, 'text-font': ['Noto Sans Italic'] }, { 'text-color': p.textoAgua, 'text-halo-width': 0 }),
      nome('nomes-rio', 'waterway', 12, ['==', ['get', 'class'], 'river'], { 'symbol-placement': 'line', 'text-size': 16, 'text-letter-spacing': 0.2, 'symbol-spacing': 700, 'text-font': ['Noto Sans Italic'] }, { 'text-color': p.textoAgua, 'text-halo-width': 0 }),
      nome('nomes-zonas', 'place', 11, classe('suburb', 'quarter', 'neighbourhood', 'city', 'town'), { 'text-font': ['Noto Sans Bold'], 'text-size': ['match', ['get', 'class'], ['city', 'town'], 17, 'suburb', 14.5, 12.5], 'text-max-width': 8 }, { 'text-opacity': ['interpolate', ['linear'], ['zoom'], 15.6, 1, 16.4, 0] }),
      { id: 'grupo', type: 'circle', source: 'grupo', paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 12, 4.5, 17, 9], 'circle-color': p.selecao, 'circle-stroke-color': p.halo, 'circle-stroke-width': 2, 'circle-pitch-alignment': 'viewport' } },
      { id: 'grupo-nomes', type: 'symbol', source: 'grupo', minzoom: 13.4, layout: { 'text-field': ['get', 'nome'], 'text-font': ['Noto Sans Bold'], 'text-size': 12.5, 'text-offset': [0, 1.1], 'text-anchor': 'top', 'text-max-width': 9 }, paint: { 'text-color': p.selecao, 'text-halo-color': p.halo, 'text-halo-width': 1.8 } },
    ],
  };
}
