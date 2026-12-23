// Alívios para o telemóvel: o que o mapa refaz em cada imagem sem precisar.
/** Que quadrados estão à vista: enquanto o mapa se mexe, chega ver isso oito vezes por segundo. */
export function aliviar(mapa) {
  const estilo = mapa.style, fazer = estilo?._updateSources;
  if (typeof fazer !== 'function' || !('_sourcesDirty' in mapa)) return false;
  let ultima = 0;
  estilo._updateSources = function (...a) {
    const agora = performance.now();
    if (mapa.isMoving() && agora - ultima < 125) { mapa._sourcesDirty = true; return undefined; }
    ultima = agora;
    return fazer.apply(this, a);
  };
  mapa.on('moveend', () => mapa.triggerRepaint());
  return true;
}
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
/** Guarda o Porto inteiro no aparelho, devagar e só fora dos dados móveis, para o mapa abrir na rua. */
export async function guardarPorto(mapa) {
  const rede = navigator.connection;
  if (!navigator.serviceWorker?.controller || rede?.saveData || rede?.type === 'cellular') return 0;
  const { nossos, base } = await (await fetch('/api/instalar/mapa')).json(), molde = mapa.getSource('omt')?.tiles?.[0];
  const lista = [...nossos, ...(molde ? base.map(([z, x, y]) => molde.replace('{z}', z).replace('{x}', x).replace('{y}', y)) : [])];
  let novos = 0, falhas = 0;
  for (const u of lista) {
    if (await caches.match(u, { ignoreVary: true })) continue;
    while (document.hidden || mapa.isMoving()) await espera(500);
    try { const r = await fetch(u, { priority: 'low' }); await r.arrayBuffer(); novos++; } catch { if (++falhas > 3) break; }
    await espera(60);
  }
  return novos;
}
