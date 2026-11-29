// Descarrega as fotografias do Wikimedia Commons e cria as versões webp recortadas a 4:5
// em 320, 480, 800 e 1200 px (só até à largura do original), mais a imagem de partilha (og.jpg).
// Precisa do ffmpeg instalado. Uso: npm run fotos  (só é preciso uma vez)
import { existsSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { FOTOS, LARGURAS } from '../src/config/fotos.js';

const dir = fileURLToPath(new URL('../public/img/fotos/', import.meta.url));
mkdirSync(dir, { recursive: true });
const tmp = join(tmpdir(), 'duelos-fotos');
mkdirSync(tmp, { recursive: true });
const AGENTE = 'duelos-fotos/1.0 (script local)';

async function original(ficheiro) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|size&iiurlwidth=1600&titles=File:${encodeURIComponent(ficheiro)}`;
  const res = await fetch(url, { headers: { 'User-Agent': AGENTE } });
  const info = Object.values((await res.json()).query.pages)[0].imageinfo[0];
  const src = info.thumburl ?? info.url;
  const img = await fetch(src, { headers: { 'User-Agent': AGENTE } });
  if (!img.ok) throw new Error(`${ficheiro}: ${img.status}`);
  const caminho = join(tmp, ficheiro.replace(/[^\w.-]/g, '_'));
  writeFileSync(caminho, Buffer.from(await img.arrayBuffer()));
  return { caminho, largura: Math.min(info.thumbwidth ?? info.width, info.width) };
}

const ffmpeg = (args) => execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...args]);
const crop = (foco) => `crop=iw:ih:0:0,scale=w='if(gt(a,0.8),-2,iw)':h='if(gt(a,0.8),ih,-2)',crop='min(iw,ih*0.8)':'min(ih,iw*1.25)':(iw-ow)/2:(ih-oh)*${foco}`;

const originais = {};
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
for (const [nome, f] of Object.entries(FOTOS)) {
  // Fotografias já feitas não se descarregam outra vez (a não ser com REFAZER=1)
  if (existsSync(`${dir}${nome}-${LARGURAS[0]}.webp`) && !process.env.REFAZER) continue;
  await esperar(1500); // sem pressa, para não sobrecarregar o Commons
  const o = await original(f.ficheiro);
  originais[nome] = o.caminho;
  for (const w of LARGURAS) {
    const destino = `${dir}${nome}-${w}.webp`;
    if (w > o.largura && w !== LARGURAS[0]) continue;
    ffmpeg(['-i', o.caminho, '-vf', `${crop(f.foco)},scale=${w}:${Math.round(w * 1.25)}`, '-quality', w >= 800 ? '68' : '74', destino]);
  }
  console.log('ok', nome);
}

// Imagem de partilha 1200 × 630: Messi e Ronaldo lado a lado (só se ainda não existir)
const og = fileURLToPath(new URL("../public/img/og.jpg", import.meta.url));
if (!existsSync(og) || process.env.REFAZER) {
  originais.messi ??= (await original(FOTOS.messi.ficheiro)).caminho;
  originais.ronaldo ??= (await original(FOTOS.ronaldo.ficheiro)).caminho;
  ffmpeg([
  '-i', originais.messi, '-i', originais.ronaldo, '-filter_complex',
  `[0]${crop(0.15)},scale=600:750,crop=600:630:0:20[a];[1]${crop(0.2)},scale=600:750,crop=600:630:0:20[b];[a][b]hstack=2`,
  '-q:v', '4', og,
  ]);
}
rmSync(tmp, { recursive: true, force: true });
console.log('ok og');
