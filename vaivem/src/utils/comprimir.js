// Os ficheiros grandes que quase nunca mudam vão comprimidos ao máximo. Faz-se uma vez, sem parar o servidor.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { promisify } from 'node:util';

const brotli = promisify(zlib.brotliCompress), forte = { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11, [zlib.constants.BROTLI_PARAM_LGWIN]: 22 } };
const feitos = new Map(), aFazer = new Set();
let fila = Promise.resolve();
/** Devolve a versão comprimida se já houver; se não, deixa-a a fazer para a próxima vez. */
function comprimido(chave, ler) {
  if (feitos.has(chave)) return feitos.get(chave);
  if (!aFazer.has(chave)) { aFazer.add(chave); fila = fila.then(ler).then((b) => brotli(b, forte)).then((b) => feitos.set(chave, b)).catch(() => {}); }
  return null;
}
const aceita = (req) => /\bbr\b/.test(req.get('accept-encoding') ?? '');

export function enviarForte(req, res, chave, corpo) {
  res.type('json').vary('Accept-Encoding');
  const b = aceita(req) && comprimido(chave, () => Buffer.from(corpo));
  b ? res.set('Content-Encoding', 'br').send(b) : res.send(corpo);
}
export function pastaForte(raiz) {
  const de = (n) => { const f = path.join(raiz, n), s = fs.statSync(f); return [`${n}:${s.mtimeMs}`, f, s]; };
  for (const n of fs.readdirSync(raiz)) { const [c, f] = de(n); comprimido(c, () => fs.promises.readFile(f)); }
  return (req, res, next) => {
    // Com versão no endereço, o browser não precisa de voltar a perguntar
    const cache = req.query.v ? 'public, max-age=31536000, immutable' : 'no-cache', n = req.path.slice(1);
    if (!aceita(req) || !/^[\w.-]+\.(mjs|js|css)$/.test(n) || !fs.existsSync(path.join(raiz, n))) return next();
    const [c, f, s] = de(n), b = comprimido(c, () => fs.promises.readFile(f)), marca = `"${s.mtimeMs.toString(36)}"`;
    if (!b) return next();
    res.set({ 'Cache-Control': cache, ETag: marca }).vary('Accept-Encoding').type(n.endsWith('.css') ? 'css' : 'text/javascript');
    if (req.get('if-none-match') === marca) return res.status(304).end();
    res.set('Content-Encoding', 'br').send(b);
  };
}
