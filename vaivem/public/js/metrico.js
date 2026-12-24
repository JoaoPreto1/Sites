// Do mapa para metros e de volta: x para leste, z para sul, a partir do centro do Porto.
export const ORIGEM = [-8.6105, 41.147], RAD = Math.PI / 180;
// A mesma projeção do mapa (Mercator), em metros: uma conta aproximada desviava 7 m na Foz
const RAIO = 6371008.8 * Math.cos(ORIGEM[1] * RAD), merc = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * RAD) / 2)), Y0 = merc(ORIGEM[1]);
export const xz = ([lng, lat]) => [(lng - ORIGEM[0]) * RAD * RAIO, -(merc(lat) - Y0) * RAIO];
export const lnglat = (x, z) => [ORIGEM[0] + x / RAIO / RAD, (2 * Math.atan(Math.exp(Y0 - z / RAIO)) - Math.PI / 2) / RAD];
