// O mapa abre sem relevo, e a biblioteca prepara outra vez todos os desenhos quando ele entra: no telemóvel eram 0,6 s parado.
// Aqui anotam-se os desenhos usados e preparam-se os do relevo antes, um de cada vez, com a página a responder pelo meio.
export function aquecer(mapa) {
  const cache = mapa.painter?.programCache, vistos = new Map();
  if (typeof cache?.getProgram !== 'function') return async () => {};
  const original = cache.getProgram;
  cache.getProgram = function (o) {
    if (o && !o.useTerrain) { const k = `${o.name}|${o.programConfiguration?.cacheKey ?? ''}|${o.defines ?? ''}`; if (!vistos.has(k)) vistos.set(k, { ...o }); }
    return original.call(this, o);
  };
  return async () => {
    delete cache.getProgram;
    for (const o of vistos.values()) {
      try { cache.getProgram({ ...o, useTerrain: true }); } catch { return; }
      await new Promise((f) => setTimeout(f, 0));
    }
  };
}
