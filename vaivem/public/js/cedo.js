// Os autocarros antes do 3D: pontos com o número da linha no mapa simples, para quem só quer saber onde anda o seu.
// Saem assim que os verdadeiros aparecem.
export function cedo(mapa, veiculos) {
  const feature = ([, linha, , , , , lng, lat, , cor]) => ({ type: 'Feature', properties: { nome: linha.toUpperCase(), cor: cor ?? '#1c55b8' }, geometry: { type: 'Point', coordinates: [lng, lat] } });
  mapa.addSource('cedo', { type: 'geojson', data: { type: 'FeatureCollection', features: veiculos.map(feature) } });
  mapa.addLayer({ id: 'cedo', type: 'circle', source: 'cedo', paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 11, 7, 16, 14], 'circle-color': ['get', 'cor'], 'circle-stroke-color': '#fff', 'circle-stroke-width': 2, 'circle-pitch-alignment': 'viewport' } });
  mapa.addLayer({ id: 'cedo-nomes', type: 'symbol', source: 'cedo', layout: { 'text-field': ['get', 'nome'], 'text-font': ['Noto Sans Bold'], 'text-size': 13, 'text-offset': [0, -1.7], 'text-allow-overlap': true }, paint: { 'text-color': '#1d2832', 'text-halo-color': '#fff', 'text-halo-width': 2 } });
  return () => { for (const l of ['cedo-nomes', 'cedo']) if (mapa.getLayer(l)) mapa.removeLayer(l); if (mapa.getSource('cedo')) mapa.removeSource('cedo'); };
}
