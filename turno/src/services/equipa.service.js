import { randomBytes } from 'node:crypto';
import bcrypt from 'bcryptjs';
import { restaurantes, turnos, users } from '../repositories/index.js';
import { HttpError, notFound } from '../utils/httpError.js';
import { agoraLocal } from '../utils/tempo.js';
import { publicUser, revokeAllFor } from './auth.service.js';

const fichas = (u) => ({ id: u.id, name: u.name, email: u.email, equipas: u.equipas, horasContrato: u.horasContrato, custoHora: u.custoHora, active: u.active });

export async function listar(restauranteId) {
  const casa = await restaurantes.findById(restauranteId);
  const pessoas = await users.findAll((u) => u.restauranteId === restauranteId && u.role === 'funcionario');
  return { restaurante: casa, pessoas: pessoas.sort((a, b) => Number(b.active) - Number(a.active) || a.name.localeCompare(b.name)).map(fichas) };
}

// A pessoa entra com uma palavra-passe provisória, mostrada uma única vez à gerência
export async function adicionar(restauranteId, dados) {
  const email = dados.email.toLowerCase();
  if (await users.findOne((u) => u.email === email)) throw new HttpError(409, 'Já existe uma conta com este email', [{ field: 'email', message: 'Este email já tem conta' }]);
  const provisoria = randomBytes(9).toString('base64url');
  const user = await users.create({ restauranteId, ...dados, email, role: 'funcionario', active: true, passwordHash: await bcrypt.hash(provisoria, 12) });
  return { pessoa: fichas(user), provisoria };
}

export async function alterar(restauranteId, id, dados) {
  const u = await users.findById(id);
  if (!u || u.restauranteId !== restauranteId || u.role !== 'funcionario') throw notFound('Pessoa');
  if (dados.active === false && u.active) {
    // Quem sai da equipa perde o acesso e os turnos futuros
    await revokeAllFor(u.id);
    const agora = agoraLocal();
    for (const t of await turnos.findAll((t) => t.pessoaId === u.id && t.inicio > agora)) await turnos.remove(t.id);
  }
  return fichas(await users.update(id, dados));
}

export const conta = async (userId) => publicUser(await users.findById(userId));
