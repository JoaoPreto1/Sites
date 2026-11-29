import { randomUUID } from 'node:crypto';
import { rateLimit } from 'express-rate-limit';
import { env } from '../config/env.js';
import { HttpError } from '../utils/httpError.js';

const limiter = (minutes, limit, message) =>
  rateLimit({
    windowMs: minutes * 60 * 1000,
    limit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: message },
  });

export const authLimiter = limiter(15, 20, 'Demasiadas tentativas. Espere uns minutos e tente de novo.');
// Votos grátis: mesmo apagando a cookie, o mesmo endereço não vota mais do que isto
export const voteLimiter = limiter(10, 20, 'Muitos votos seguidos a partir desta ligação. Espere um pouco.');
export const buyLimiter = limiter(10, 15, 'Muitas compras seguidas. Respire fundo e tente daqui a pouco.');
export const writeLimiter = limiter(10, 60, 'Está a enviar pedidos depressa demais. Espere um pouco.');

// Contra envios automáticos: um campo escondido que só os robôs preenchem
// e um tempo mínimo entre abrir o formulário e enviá-lo
export function antiBot(req, res, next) {
  const { website, startedAt } = req.body ?? {};
  const elapsed = Date.now() - Number(startedAt);
  if (website || !Number.isFinite(elapsed) || elapsed < 2500) {
    return next(new HttpError(400, 'Não foi possível enviar. Recarregue a página e tente de novo.'));
  }
  delete req.body.website;
  delete req.body.startedAt;
  next();
}

// Identifica quem vota de graça sem pedir conta: uma cookie anónima e necessária ao funcionamento
export const VOTANTE = 'duelos_votante';
export function votante(req, res, next) {
  let id = req.cookies[VOTANTE];
  if (!/^[0-9a-f-]{36}$/.test(id ?? '')) {
    id = randomUUID();
    res.cookie(VOTANTE, id, { httpOnly: true, sameSite: 'lax', secure: env.isProduction, path: '/', maxAge: 365 * 86400000 });
  }
  req.votante = id;
  next();
}
