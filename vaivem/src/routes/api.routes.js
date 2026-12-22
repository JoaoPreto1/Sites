import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { query, param, validationResult, matchedData } from 'express-validator';
import { pesquisar, ficha, ruaMaisPerto, doGrupo, GRUPOS } from '../services/mapa.service.js';

const router = Router();
router.use(rateLimit({ windowMs: 60_000, limit: 300, standardHeaders: 'draft-8', legacyHeaders: false, message: { erro: 'Muitos pedidos seguidos. Espera um minuto.' } }));

const validar = (req, res, next) => {
  const erros = validationResult(req);
  if (!erros.isEmpty()) return res.status(400).json({ erro: erros.array()[0].msg });
  req.dados = matchedData(req);
  next();
};

router.get('/pesquisa', query('q').isString().trim().isLength({ min: 2, max: 80 }).withMessage('Escreve pelo menos 2 letras.'), validar, (req, res) => {
  res.set('Cache-Control', 'public, max-age=300').json(pesquisar(req.dados.q));
});

router.get(
  '/perto',
  query('lng').isFloat({ min: -8.8, max: -8.4 }).withMessage('Longitude fora do Porto.').toFloat(),
  query('lat').isFloat({ min: 41, max: 41.3 }).withMessage('Latitude fora do Porto.').toFloat(),
  validar,
  (req, res) => {
    const rua = ruaMaisPerto([req.dados.lng, req.dados.lat]);
    res.json({ id: rua?.id ?? null });
  },
);

router.get('/grupos/:grupo', param('grupo').isIn(Object.keys(GRUPOS)).withMessage('Esse grupo não existe.'), validar, (req, res) => {
  res.set('Cache-Control', 'public, max-age=3600').json(doGrupo(req.dados.grupo));
});

router.get('/:classe/:id', param('classe').isIn(['rua', 'lugar']).withMessage('Pedido desconhecido.'), param('id').matches(/^[a-z0-9-]{1,120}$/).withMessage('Endereço inválido.'), validar, (req, res) => {
  const f = ficha(req.dados.classe, req.dados.id);
  if (!f) return res.status(404).json({ erro: 'Não encontrámos esse sítio.' });
  res.set('Cache-Control', 'public, max-age=3600').json(f);
});

router.use((req, res) => res.status(404).json({ erro: 'Pedido desconhecido.' }));

export default router;
