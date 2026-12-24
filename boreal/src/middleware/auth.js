import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { SITE } from '../config/site.js';
import { users } from '../repositories/index.js';
import { HttpError } from '../utils/httpError.js';

const bearer = (req) => {
  const [type, token] = (req.get('authorization') ?? '').split(' ');
  return type === 'Bearer' && token ? token : null;
};

// A conta é relida a cada pedido, para uma conta desativada perder logo o acesso
export async function requireUser(req, res, next) {
  const token = bearer(req);
  if (!token) return next(new HttpError(401, 'Precisas de entrar na tua conta'));
  let payload;
  try {
    payload = jwt.verify(token, env.jwt.accessSecret, { audience: SITE.slug });
  } catch {
    return next(new HttpError(401, 'Sessão expirada'));
  }
  const user = await users.findById(payload.sub);
  if (!user || !user.active) return next(new HttpError(401, 'Conta desativada'));
  req.user = { id: user.id, name: user.name, role: user.role };
  next();
}

export const requireRole = (role) => (req, res, next) =>
  next(req.user?.role === role ? undefined : new HttpError(403, 'Esta página é só para quem guarda o sítio'));
