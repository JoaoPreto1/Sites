import { randomBytes } from 'node:crypto';
import { REGRAS } from '../config/site.js';
import { duels, orders, payouts, users } from '../repositories/index.js';
import { HttpError, notFound } from '../utils/httpError.js';
import { estado, listar, resumo } from './duelos.service.js';

// Qualquer conta de cliente (todas são de maiores de 18) pode passar a criadora de duelos.
// Os duelos de quem ainda não está certificado esperam pela revisão da equipa; os de certificados entram logo.

const dinheiro = (n) => Math.round(n * 100) / 100;

export const publicoCriador = (u) =>
  u?.criador ? { id: u.id, handle: u.criador.handle, nome: u.criador.nome, bio: u.criador.bio, certificado: Boolean(u.criador.certificado), desde: u.criador.desde } : null;

export async function ativar(userId, { handle, nome, bio }) {
  const user = await users.findById(userId);
  if (user.criador) throw new HttpError(409, 'Esta conta já é de criador');
  const h = handle.toLowerCase();
  if (await users.findOne((u) => u.criador?.handle === h)) throw new HttpError(409, 'Esse nome de criador já está ocupado', [{ field: 'handle', message: 'Escolha outro' }]);
  const criador = { handle: h, nome, bio: bio ?? '', certificado: false, pedidoCertificacao: null, desde: new Date().toISOString() };
  return publicoCriador(await users.update(userId, { criador }));
}

export async function mudarPerfil(userId, { nome, bio }) {
  const user = await users.findById(userId);
  if (!user.criador) throw new HttpError(403, 'Ainda não é criador');
  const atualizado = await users.update(userId, { criador: { ...user.criador, nome, bio: bio ?? '' } });
  await sincronizar(atualizado);
  return publicoCriador(atualizado);
}

// Os duelos guardam uma cópia do nome e do selo do criador: quando mudam, atualizam-se todos
async function sincronizar(user) {
  for (const d of await duels.findAll((x) => x.criador?.id === user.id)) {
    await duels.update(d.id, { criador: { id: user.id, handle: user.criador.handle, nome: user.criador.nome, certificado: Boolean(user.criador.certificado) } });
  }
}

const slugDe = (a, b) =>
  `${a}-vs-${b}`
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 50);

export async function criarDuelo(userId, { pergunta, categoria, tipo, aNome, aSub, bNome, bSub }) {
  const user = await users.findById(userId);
  if (!user.criador) throw new HttpError(403, 'Ative primeiro a conta de criador');
  const certificado = Boolean(user.criador.certificado);
  const ativos = await duels.findAll((d) => d.criador?.id === userId && ['aberto', 'agendado', 'revisao'].includes(estado(d)));
  const max = certificado ? REGRAS.maxDuelosCertificado : REGRAS.maxDuelosCriador;
  if (ativos.length >= max) throw new HttpError(409, `Pode ter no máximo ${max} duelos ativos ao mesmo tempo${certificado ? '' : ' (10 depois de certificado)'}.`);
  let slug = slugDe(aNome, bNome);
  if (await duels.findOne((d) => d.slug === slug)) slug = `${slug}-${randomBytes(2).toString('hex')}`;
  const inicio = new Date();
  const fim = new Date(inicio.getTime() + (tipo === 'diario' ? 1 : 7) * 86400000);
  const zero = () => ({ gratis: 0, super: 0, euros: 0, pontos: 0 });
  const d = await duels.create({
    slug,
    categoria,
    tipo,
    pergunta,
    a: { nome: aNome, sub: aSub ?? '', foto: null },
    b: { nome: bNome, sub: bSub ?? '', foto: null },
    inicio: inicio.toISOString(),
    fim: fim.toISOString(),
    tally: { a: zero(), b: zero() },
    criador: { id: userId, handle: user.criador.handle, nome: user.criador.nome, certificado },
    revisao: certificado ? 'aprovado' : 'pendente',
  });
  return resumo(d);
}

// Quanto ganhou e quanto pode levantar
export async function ganhos(userId) {
  const vendas = await orders.findAll((o) => o.criadorId === userId && o.estado === 'pago');
  const pedidos = await payouts.findAll((p) => p.criadorId === userId);
  const gerado = dinheiro(vendas.reduce((s, o) => s + o.euros, 0));
  const parte = dinheiro(vendas.reduce((s, o) => s + (o.parteCriador ?? 0), 0));
  const levantado = dinheiro(pedidos.filter((p) => p.estado === 'pago').reduce((s, p) => s + p.euros, 0));
  const emCurso = dinheiro(pedidos.filter((p) => p.estado === 'pendente').reduce((s, p) => s + p.euros, 0));
  return {
    gerado,
    parte,
    levantado,
    emCurso,
    saldo: dinheiro(parte - levantado - emCurso),
    superVotos: vendas.reduce((s, o) => s + o.qtd, 0),
    pedidos: pedidos.sort((x, y) => Date.parse(y.createdAt) - Date.parse(x.createdAt)),
  };
}

export async function painel(userId) {
  const user = await users.findById(userId);
  if (!user.criador) return { criador: null, regras: REGRAS };
  // A parte do criador em cada duelo vem das vendas reais (não de uma estimativa)
  const vendas = await orders.findAll((o) => o.criadorId === userId && o.estado === 'pago');
  const parteDe = (id) => dinheiro(vendas.filter((o) => o.duelId === id).reduce((t, o) => t + (o.parteCriador ?? 0), 0));
  const meus = (await listar({ criadorId: userId, todos: true })).map((d) => ({ ...d, parteCriador: parteDe(d.id) }));
  return { criador: { ...publicoCriador(user), pedidoCertificacao: user.criador.pedidoCertificacao }, duelos: meus, ganhos: await ganhos(userId), regras: REGRAS };
}

export async function pedirLevantamento(userId, euros) {
  const user = await users.findById(userId);
  if (!user.criador) throw new HttpError(403, 'Ainda não é criador');
  const g = await ganhos(userId);
  if (euros < REGRAS.levantamentoMinimo) throw new HttpError(400, `O levantamento mínimo é de ${REGRAS.levantamentoMinimo} €`, [{ field: 'euros', message: `Mínimo ${REGRAS.levantamentoMinimo} €` }]);
  if (euros > g.saldo) throw new HttpError(409, `Só tem ${g.saldo.toLocaleString('pt-PT')} € disponíveis`, [{ field: 'euros', message: 'Mais do que o saldo' }]);
  return payouts.create({ criadorId: userId, handle: user.criador.handle, euros: dinheiro(euros), estado: 'pendente' });
}

export async function pedirCertificacao(userId, motivo) {
  const user = await users.findById(userId);
  if (!user.criador) throw new HttpError(403, 'Ainda não é criador');
  if (user.criador.certificado) throw new HttpError(409, 'Já está certificado');
  if (user.criador.pedidoCertificacao?.estado === 'pendente') throw new HttpError(409, 'Já tem um pedido à espera');
  const aprovados = await duels.findAll((d) => d.criador?.id === userId && !['revisao', 'rejeitado'].includes(estado(d)));
  if (!aprovados.length) throw new HttpError(409, 'Precisa de ter pelo menos um duelo aprovado antes de pedir a certificação');
  const pedido = { estado: 'pendente', motivo, data: new Date().toISOString() };
  await users.update(userId, { criador: { ...user.criador, pedidoCertificacao: pedido } });
  return pedido;
}

// ---------- Página pública ----------

export async function perfilPublico(handle) {
  const user = await users.findOne((u) => u.criador?.handle === handle.toLowerCase());
  if (!user) throw notFound('Criador');
  const lista = await listar({ criadorId: user.id });
  return { criador: publicoCriador(user), duelos: lista, votos: lista.reduce((s, d) => s + d.a.gratis + d.b.gratis + d.a.super + d.b.super, 0) };
}

// Criadores com duelos publicados, os certificados primeiro e depois por votos
export async function destaques(limite = 8) {
  const criadores = await users.findAll((u) => u.criador && u.active);
  const comVotos = [];
  for (const u of criadores) {
    const lista = await listar({ criadorId: u.id });
    if (!lista.length) continue;
    comVotos.push({ ...publicoCriador(u), duelos: lista.length, abertos: lista.filter((d) => d.estado === 'aberto').length, votos: lista.reduce((s, d) => s + d.a.gratis + d.b.gratis + d.a.super + d.b.super, 0) });
  }
  return comVotos.sort((x, y) => Number(y.certificado) - Number(x.certificado) || y.votos - x.votos).slice(0, limite);
}

// ---------- Equipa ----------

export async function listarParaEquipa() {
  const criadores = await users.findAll((u) => u.criador);
  const res = [];
  for (const u of criadores) {
    const g = await ganhos(u.id);
    res.push({ ...publicoCriador(u), email: u.email, pedidoCertificacao: u.criador.pedidoCertificacao, gerado: g.gerado, parte: g.parte, duelos: (await duels.findAll((d) => d.criador?.id === u.id)).length });
  }
  return res.sort((x, y) => Number(y.pedidoCertificacao?.estado === 'pendente') - Number(x.pedidoCertificacao?.estado === 'pendente') || y.gerado - x.gerado);
}

export async function certificar(userId, certificado) {
  const user = await users.findById(userId);
  if (!user?.criador) throw notFound('Criador');
  const pedido = user.criador.pedidoCertificacao ? { ...user.criador.pedidoCertificacao, estado: certificado ? 'aceite' : 'recusado' } : null;
  const atualizado = await users.update(userId, { criador: { ...user.criador, certificado, pedidoCertificacao: pedido } });
  await sincronizar(atualizado);
  return publicoCriador(atualizado);
}

export async function porRever() {
  return (await listar({ comunidade: true, todos: true })).filter((d) => d.estado === 'revisao');
}

export async function rever(id, aprovar) {
  const d = await duels.findById(id);
  if (!d || !d.criador) throw notFound('Duelo');
  if (d.revisao !== 'pendente') throw new HttpError(409, 'Este duelo já foi revisto');
  // Aprovado: começa agora e dura o tempo do tipo (1 ou 7 dias)
  const inicio = new Date();
  const fim = new Date(inicio.getTime() + (d.tipo === 'diario' ? 1 : 7) * 86400000);
  return resumo(await duels.update(id, aprovar ? { revisao: 'aprovado', inicio: inicio.toISOString(), fim: fim.toISOString() } : { revisao: 'rejeitado' }));
}

export async function levantamentos() {
  return (await payouts.findAll()).sort((x, y) => Number(x.estado === 'pago') - Number(y.estado === 'pago') || Date.parse(y.createdAt) - Date.parse(x.createdAt));
}

export async function pagarLevantamento(id) {
  const p = await payouts.findById(id);
  if (!p) throw notFound('Levantamento');
  if (p.estado === 'pago') throw new HttpError(409, 'Já está pago');
  return payouts.update(id, { estado: 'pago', pagoEm: new Date().toISOString() });
}
