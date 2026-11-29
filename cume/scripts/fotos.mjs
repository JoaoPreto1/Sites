// Descarrega as fotografias do Unsplash em webp, recortadas a 3:2, em 480, 800 e 1200 px
// (e 1920 nas de ecrã inteiro). Uso: npm run fotos  (só é preciso uma vez; ficam em public/img/fotos)
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { BIG_PHOTOS, PHOTOS } from '../src/config/site.js';

const dir = fileURLToPath(new URL('../public/img/fotos/', import.meta.url));
mkdirSync(dir, { recursive: true });

const quality = (w) => (w >= 1920 ? 52 : w >= 1200 ? 58 : w >= 800 ? 62 : 66);
// Fotografias com muito detalhe (rocha, neve) ficam pesadas: levam menos qualidade
const DETAIL = { glaciar: 28, aresta: 18, crista: 18, picoNuvem: 16, picoMar: 14, picosRocha: 20, picosLago: 14, paradisoCume: 16, paradisoLagos: 14, glocknerPico: 14, glocknerVale: 14, blancLago: 14, blancNeve: 14 };

const ONLY = process.env.SO?.split(',');
for (const [name, id] of Object.entries(PHOTOS)) {
  if (ONLY && !ONLY.includes(name)) continue;
  for (const w of BIG_PHOTOS.includes(name) ? [480, 800, 1200, 1920] : [480, 800, 1200]) {
    const file = `${dir}${name}-${w}.webp`;
    if (existsSync(file) && !process.env.REFAZER) continue;
    const url = `https://images.unsplash.com/photo-${id}?w=${w}&h=${Math.round((w * 2) / 3)}&fit=crop&crop=entropy&fm=webp&q=${quality(w) - (DETAIL[name] ?? 0)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${name}: ${res.status}`);
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  }
  console.log('ok', name);
}

// Imagem de partilha (1200 × 630)
const og = await fetch(`https://images.unsplash.com/photo-${PHOTOS.heroi}?w=1200&h=630&fit=crop&fm=jpg&q=80`);
writeFileSync(fileURLToPath(new URL('../public/img/og.jpg', import.meta.url)), Buffer.from(await og.arrayBuffer()));
console.log('ok og');
