// O que o mapa vai buscar quadrado a quadrado: relevo, edifícios e pontes.
import fs from 'node:fs';
import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { enviarForte } from '../utils/comprimir.js';
import { quadrado } from '../services/relevo.service.js';

const router = Router(), pasta = new URL('../../dados/', import.meta.url);
router.use(rateLimit({ windowMs: 60_000, limit: 1500, standardHeaders: 'draft-8', legacyHeaders: false, message: { erro: 'Muitos pedidos seguidos. Espera um minuto.' } }));
const inteiro = (v) => (/^\d{1,6}$/.test(v) ? Number(v) : NaN);
const guardar = (res) => res.set('Cache-Control', 'public, max-age=3600');

// Só a zona do Porto: fora disso não há nada para mostrar
const naZona = (z, x, y) => {
  const n = 2 ** z, lng = (v) => (v / n) * 360 - 180, lat = (v) => (Math.atan(Math.sinh(Math.PI * (1 - (2 * v) / n))) * 180) / Math.PI;
  return z <= 15 && x < n && y < n && lng(x) < -8.1 && lng(x + 1) > -9.1 && lat(y) > 40.8 && lat(y + 1) < 41.6;
};
router.get('/relevo/:z/:x/:y', async (req, res) => {
  const [z, x, y] = [req.params.z, req.params.x, req.params.y.replace(/\.png$/, '')].map(inteiro);
  if (!naZona(z, x, y)) return res.status(404).json({ erro: 'Não temos relevo para aí.' });
  try { guardar(res).type('png').send((await quadrado(z, x, y)).png); } catch { res.set('Cache-Control', 'no-store').status(502).json({ erro: 'O relevo não respondeu.' }); }
});
router.get('/casas/:x/:y', (req, res) => {
  const [x, y] = [req.params.x, req.params.y].map(inteiro), f = new URL(`edificios/${x}_${y}.json.gz`, pasta);
  // Já vem comprimido do disco
  fs.readFile(f, (erro, b) => (erro ? res.status(404).json({ erro: 'Não temos edifícios para aí.' }) : guardar(res).set('Content-Encoding', 'gzip').type('json').send(b)));
});
const pontes = fs.readFileSync(new URL('pontes.json', pasta));
// As ruas com as medidas verdadeiras, em quadrados que já vêm comprimidos
const RUAS = JSON.parse(fs.readFileSync(new URL('ruas.json', pasta))), CHAO = fs.readFileSync(new URL('ruas.bin', pasta));
router.get('/ruas/:z/:x/:y', (req, res) => {
  const q = RUAS.quadrados[`${req.params.z}/${req.params.x}/${req.params.y}`];
  res.set('Cache-Control', req.query.v === RUAS.versao ? 'public, max-age=31536000, immutable' : 'no-cache');
  if (!q) return res.status(204).end();
  res.set('Content-Encoding', 'gzip').type('application/x-protobuf').send(CHAO.subarray(q[0], q[0] + q[1]));
});
// Os monumentos já construídos. O índice diz a versão de cada um, por isso os ficheiros podem ficar guardados para sempre
const MONUMENTOS = fs.readFileSync(new URL('monumentos/indice.json', pasta)), nomes = new Set(Object.keys(JSON.parse(MONUMENTOS).obras));
router.get('/monumentos', (req, res) => { res.set('Cache-Control', 'no-cache'); enviarForte(req, res, 'monumentos', MONUMENTOS); });
router.get('/monumentos/:id', (req, res) => {
  if (!nomes.has(req.params.id)) return res.status(404).json({ erro: 'Não temos esse monumento.' });
  fs.readFile(new URL(`monumentos/${req.params.id}.bin.gz`, pasta), (erro, b) => (erro ? res.status(404).json({ erro: 'Não temos esse monumento.' }) : res.set({ 'Cache-Control': 'public, max-age=31536000, immutable', 'Content-Encoding': 'gzip' }).type('application/octet-stream').send(b)));
});
router.get('/pontes', (req, res) => { res.set('Cache-Control', 'no-cache'); enviarForte(req, res, 'pontes', pontes); });

export default router;
