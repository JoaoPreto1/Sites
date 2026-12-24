import { Router } from 'express';
import { env } from '../config/env.js';
import { requireUser } from '../middleware/auth.js';
import { antiBot, authLimiter } from '../middleware/limits.js';
import { validate } from '../middleware/validate.js';
import { negocios, users } from '../repositories/index.js';
import { TIPOS } from '../config/site.js';
import * as auth from '../services/auth.service.js';
import { HttpError } from '../utils/httpError.js';
import { body, email, oneOf, password, text } from '../validation/common.js';

const REFRESH_COOKIE = 'cadeira_refresh';

const cookieOptions = () => ({
  httpOnly: true,
  sameSite: 'strict',
  secure: env.isProduction,
  path: '/api/auth',
  maxAge: env.jwt.refreshDays * 24 * 60 * 60 * 1000,
});

async function comNegocio(user) {
  const casa = await negocios.findById(user.negocioId);
  return { ...user, negocio: casa.nome };
}

async function sendSession(res, user) {
  res.cookie(REFRESH_COOKIE, await auth.issueRefreshToken(user.id), cookieOptions());
  res.json({ user: await comNegocio(user), accessToken: auth.signAccessToken(user) });
}

const loginRules = [email(), body('password', 'Escreva a palavra-passe').isString().notEmpty().isLength({ max: 128 })];
const registerRules = [
  text('name', { min: 2, max: 80, message: 'Escreva o seu nome (2 a 80 caracteres)' }),
  text('negocio', { min: 2, max: 80, message: 'Escreva o nome do negócio (2 a 80 caracteres)' }),
  oneOf('tipo', Object.keys(TIPOS), 'Escolha o tipo de negócio'),
  email(),
  password('password'),
];
const passwordRules = [body('currentPassword', 'Escreva a palavra-passe atual').isString().notEmpty().isLength({ max: 128 }), password('newPassword')];

const router = Router();

router.post('/login', authLimiter, validate(loginRules), async (req, res) => {
  await sendSession(res, await auth.login(req.valid.body));
});

router.post('/registar', authLimiter, antiBot, validate(registerRules), async (req, res) => {
  res.status(201);
  await sendSession(res, await auth.register(req.valid.body));
});

router.post('/refresh', async (req, res) => {
  const token = req.cookies[REFRESH_COOKIE];
  if (!token) throw new HttpError(401, 'Sem sessão ativa');
  const { user, refreshToken } = await auth.rotateRefreshToken(token);
  res.cookie(REFRESH_COOKIE, refreshToken, cookieOptions());
  res.json({ user: await comNegocio(user), accessToken: auth.signAccessToken(user) });
});

router.post('/logout', async (req, res) => {
  const token = req.cookies[REFRESH_COOKIE];
  if (token) await auth.revokeRefreshToken(token);
  res.clearCookie(REFRESH_COOKIE, { ...cookieOptions(), maxAge: undefined });
  res.status(204).end();
});

router.get('/me', requireUser, async (req, res) => {
  res.json({ user: await comNegocio(auth.publicUser(await users.findById(req.user.id))) });
});

router.patch('/me/password', requireUser, authLimiter, validate(passwordRules), async (req, res) => {
  await auth.changePassword(req.user.id, req.valid.body);
  res.json({ message: 'Palavra-passe alterada. As outras sessões foram terminadas.' });
});

export default router;
