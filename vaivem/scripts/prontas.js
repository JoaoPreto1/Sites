// As casas de cada zona já calculadas, guardadas no aparelho. A versão do worker e a do mapa fazem parte do nome,
// por isso o que ficou velho nunca volta a ser usado e acaba por sair.
const GAVETA = 'vaivem-casas-1', MAXIMO = 48, TIPOS = { Float32Array, Int8Array, Uint8Array, Int16Array, Uint16Array, Uint32Array };

/** Junta tudo num só ficheiro: primeiro o que é texto e as medidas, depois os números tal como estão. */
export function embrulhar(dados) {
  const simples = {}, listas = [], partes = [];
  for (const [k, v] of Object.entries(dados)) {
    if (!ArrayBuffer.isView(v)) { simples[k] = v; continue; }
    listas.push([k, v.constructor.name, v.length]);
    partes.push(v, new Uint8Array((4 - (v.byteLength % 4)) % 4));
  }
  const texto = new TextEncoder().encode(JSON.stringify({ simples, listas })), cheio = new Uint8Array(Math.ceil(texto.length / 4) * 4).fill(32);
  cheio.set(texto);
  return new Blob([Uint32Array.of(cheio.length), cheio, ...partes]);
}
export function desembrulhar(b) {
  const n = new Uint32Array(b, 0, 1)[0], { simples, listas } = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), dados = { ...simples }, memoria = [];
  let i = 4 + n;
  for (const [k, tipo, quantos] of listas) {
    const T = TIPOS[tipo], fim = i + quantos * T.BYTES_PER_ELEMENT;
    dados[k] = new T(b.slice(i, fim)); memoria.push(dados[k].buffer);
    i = Math.ceil(fim / 4) * 4;
  }
  return { dados, memoria };
}

export async function abrirPronta(nome) {
  try {
    const r = await (await caches.open(GAVETA)).match(nome);
    return r ? desembrulhar(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()) : null;
  } catch { return null; }
}
export async function guardarPronta(nome, blob) {
  try {
    const g = await caches.open(GAVETA);
    await g.put(nome, new Response(await new Response(blob.stream().pipeThrough(new CompressionStream('gzip'))).blob()));
    const todas = await g.keys();
    for (const k of todas.slice(0, Math.max(0, todas.length - MAXIMO))) await g.delete(k);
  } catch { /* sem espaço ou sem permissão: calcula-se outra vez */ }
}
