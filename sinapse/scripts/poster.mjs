// Transforma a captura do cérebro em webp. No vidro, o amarelo do fundo passa a transparente.
// node scripts/poster.mjs pasta-com-poster-fios.png-e-poster-vidro.png
import { createRequire } from 'node:module';
import path from 'node:path';
const sharp = createRequire(new URL('../../pulso/package.json', import.meta.url))('sharp');
const pasta = process.argv[2], sai = (n) => new URL(`../public/img/${n}`, import.meta.url).pathname.slice(1);
for (const modo of ['fios', 'vidro']) {
  const { data, info } = await sharp(path.join(pasta, `poster-${modo}.png`)).resize(1400, 1120).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const luz = modo === 'fios' ? Math.max(data[i], data[i + 1], data[i + 2]) * 4 : (Math.abs(data[i] - 255) + Math.abs(data[i + 1] - 194) + Math.abs(data[i + 2] - 26) - 5) * 12;
    data[i + 3] = Math.max(0, Math.min(255, luz));
  }
  const img = () => sharp(data, { raw: info });
  await Promise.all([480, 900, 1400].map((l) => img().resize(l).webp({ quality: l === 480 ? 62 : 58, alphaQuality: 60 }).toFile(sai(`cerebro-${modo}-${l}.webp`))));
}
