// Passa as capturas dos projetos para webp em três tamanhos. Usa o sharp do Pulso, que já está instalado.
import { createRequire } from 'node:module';
const sharp = createRequire(new URL('../../pulso/package.json', import.meta.url))('sharp');
const lista = { 'vaivem-cidade': 'vaivem/docs/capa.jpg', 'vaivem-metro': 'vaivem/docs/metro.jpg', 'vaivem-1825': 'vaivem/docs/barcas.jpg', 'vaivem-janela': 'vaivem/docs/janela.jpg', ...Object.fromEntries(['roque', 'lanternas', 'pulso', 'zenite', 'rotacao', 'folego'].map((p) => [`${p}-capa`, `${p}/docs/capa.jpg`])) };
await Promise.all(Object.entries(lista).flatMap(([nome, de]) => [480, 960, 1300].map((l) => sharp(new URL(`../../${de}`, import.meta.url).pathname.slice(1)).resize(l, Math.round((l * 812) / 1300), { position: 'top' }).webp({ quality: l > 1000 ? 74 : 78 }).toFile(new URL(`../public/img/${nome}-${l}.webp`, import.meta.url).pathname.slice(1)))));
