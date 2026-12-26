// A página, o estilo e o código andam sempre juntos: a mesma marca no endereço de todos.
// Assim o telemóvel nunca junta uma página guardada com código mais novo.
import fs from 'node:fs';
import { createHash } from 'node:crypto';

const RAIZ = new URL('../../', import.meta.url), PASTAS = ['public/js/', 'public/css/', 'public/vendor/', 'src/views/'];
let feita = { quando: 0, marca: '' };
export function versao() {
  if (Date.now() - feita.quando < 2000) return feita.marca;
  const h = createHash('sha1');
  for (const p of PASTAS) for (const n of fs.readdirSync(new URL(p, RAIZ)).sort()) { const s = fs.statSync(new URL(p + n, RAIZ)); h.update(`${n}:${s.size}:${Math.round(s.mtimeMs)};`); }
  feita = { quando: Date.now(), marca: h.digest('hex').slice(0, 10) };
  return feita.marca;
}
