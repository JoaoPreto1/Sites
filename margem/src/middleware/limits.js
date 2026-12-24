import { rateLimit } from 'express-rate-limit';
import { HttpError } from '../utils/httpError.js';

const limiter = (minutes, limit, message) =>
  rateLimit({ windowMs: minutes * 60 * 1000, limit, standardHeaders: 'draft-8', legacyHeaders: false, message: { error: message } });

export const authLimiter = limiter(15, 20, 'Demasiadas tentativas. Espera uns minutos e tenta de novo.');
export const writeLimiter = limiter(10, 60, 'Estás a enviar pedidos depressa demais. Espera um pouco.');
export const messageLimiter = limiter(60, 6, 'Já deixaste várias mensagens. Volta daqui a uma hora.');
export const apiLimiter = limiter(1, 240, 'Demasiados pedidos seguidos. Espera um pouco.');

// Contra robôs: um campo escondido que só eles preenchem
// e um tempo mínimo entre abrir o formulário e enviá-lo
export function antiBot(req, res, next) {
  const { website, startedAt } = req.body ?? {};
  const elapsed = Date.now() - Number(startedAt);
  if (website || !Number.isFinite(elapsed) || elapsed < 2500) {
    return next(new HttpError(400, 'Não foi possível enviar. Espera uns segundos e tenta de novo.'));
  }
  next();
}
