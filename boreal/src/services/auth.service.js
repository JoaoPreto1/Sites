import { randomUUID } from 'node:crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { SITE } from '../config/site.js';
import { refreshTokens, users } from '../repositories/index.js';
import { HttpError } from '../utils/httpError.js';

const DAY = 24 * 60 * 60 * 1000;
// Compara sempre com um hash, mesmo quando o email não existe, para o tempo de resposta não revelar que contas existem
const DUMMY_HASH = bcrypt.hashSync('nao-existe-esta-conta', 10);

export const publicUser = ({ passwordHash, ...user }) => user;

export async function login({ email, password }) {
  const user = await users.findOne((u) => u.email === email.toLowerCase());
  const valid = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);
  if (!user || !valid || !user.active) throw new HttpError(401, 'Email ou palavra-passe incorretos');
  return publicUser(user);
}

export const signAccessToken = (user) =>
  jwt.sign({ name: user.name, role: user.role }, env.jwt.accessSecret, { subject: user.id, audience: SITE.slug, expiresIn: env.jwt.accessExpires });

export async function issueRefreshToken(userId) {
  const id = randomUUID();
  await refreshTokens.create({ id, userId, expiresAt: new Date(Date.now() + env.jwt.refreshDays * DAY).toISOString() });
  return jwt.sign({}, env.jwt.refreshSecret, { subject: userId, jwtid: id, expiresIn: `${env.jwt.refreshDays}d` });
}

export async function revokeAllFor(userId) {
  const tokens = await refreshTokens.findAll((t) => t.userId === userId);
  await Promise.all(tokens.map((t) => refreshTokens.remove(t.id)));
}

// Cada refresh token só serve uma vez: é trocado por um novo a cada renovação
export async function rotateRefreshToken(token) {
  let payload;
  try {
    payload = jwt.verify(token, env.jwt.refreshSecret);
  } catch {
    throw new HttpError(401, 'Sessão expirada, entra outra vez');
  }
  const stored = await refreshTokens.findById(payload.jti);
  if (!stored) {
    // Token já usado: pode ter sido roubado, por isso termina todas as sessões desta conta
    await revokeAllFor(payload.sub);
    throw new HttpError(401, 'Sessão inválida, entra outra vez');
  }
  await refreshTokens.remove(stored.id);
  const user = await users.findById(payload.sub);
  if (!user || !user.active) throw new HttpError(401, 'Conta não encontrada');
  return { user: publicUser(user), refreshToken: await issueRefreshToken(user.id) };
}

export async function revokeRefreshToken(token) {
  let payload;
  try {
    payload = jwt.verify(token, env.jwt.refreshSecret, { ignoreExpiration: true });
  } catch {
    return;
  }
  await refreshTokens.remove(payload.jti);
}

export async function register({ name, email, password }) {
  const address = email.toLowerCase();
  if (await users.findOne((u) => u.email === address)) throw new HttpError(409, 'Já existe uma conta com este email', [{ field: 'email', message: 'Este email já tem conta. Entra com a palavra-passe.' }]);
  const user = await users.create({ name, email: address, role: 'visitante', active: true, vistos: [], passwordHash: await bcrypt.hash(password, 12) });
  return publicUser(user);
}
