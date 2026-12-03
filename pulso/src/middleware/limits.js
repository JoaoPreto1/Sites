import { rateLimit } from 'express-rate-limit';
import { HttpError } from '../utils/httpError.js';

const limiter = (minutes, limit, message) =>
  rateLimit({
    windowMs: minutes * 60 * 1000,
    limit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: message },
  });

export const authLimiter = limiter(15, 20, 'Demasiadas tentativas. Espera uns minutos e tenta de novo.');
export const planLimiter = limiter(60, 40, 'Já criaste muitos planos seguidos. Tenta mais tarde.');
export const syncLimiter = limiter(60, 6, 'A wger.de já foi consultada há pouco. Tenta daqui a uma hora.');
export const writeLimiter = limiter(10, 300, 'Estás a enviar pedidos depressa demais. Espera um pouco.');

// Contra envios automáticos: um campo escondido que só os robôs preenchem
// e um tempo mínimo entre abrir o formulário e enviá-lo
export function antiBot(req, res, next) {
  const { website, startedAt } = req.body ?? {};
  const elapsed = Date.now() - Number(startedAt);
  if (website || !Number.isFinite(elapsed) || elapsed < 2500) {
    return next(new HttpError(400, 'Não foi possível enviar. Recarrega a página e tenta de novo.'));
  }
  delete req.body.website;
  delete req.body.startedAt;
  next();
}
