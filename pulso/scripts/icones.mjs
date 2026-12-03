// Gera o favicon e os ícones da app a partir do mesmo desenho (a linha do pulso)
import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const linha = (escala, dx, dy) =>
  `<path transform="translate(${dx} ${dy}) scale(${escala})" d="M0 10h8l3-8 5 16 4-12 3 4h11" fill="none" stroke="#B8FF5C" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`;

// Ícone normal: cantos redondos; maskable: fundo inteiro e desenho dentro da zona segura (80%)
const icone = ({ maskable = false } = {}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  ${maskable ? '<rect width="512" height="512" fill="#070B1E"/>' : '<rect width="512" height="512" rx="112" fill="#070B1E"/>'}
  <circle cx="256" cy="256" r="${maskable ? 150 : 190}" fill="#141a3d"/>
  ${maskable ? linha(7, 137, 186) : linha(9.4, 96, 162)}
</svg>`;

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#070B1E"/>${linha(0.74, 3.4, 8.6)}</svg>`;

await mkdir('public/icons', { recursive: true });
await writeFile('public/favicon.svg', favicon);
await sharp(Buffer.from(icone())).resize(192).png().toFile('public/icons/icon-192.png');
await sharp(Buffer.from(icone())).resize(512).png().toFile('public/icons/icon-512.png');
await sharp(Buffer.from(icone({ maskable: true }))).resize(512).png().toFile('public/icons/maskable-512.png');
await sharp(Buffer.from(icone({ maskable: true }))).resize(180).png().toFile('public/icons/apple-touch-icon.png');
console.log('ícones gerados');
