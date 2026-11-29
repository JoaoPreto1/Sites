import { randomUUID } from 'node:crypto';
import { REGRAS, categoriaDe } from '../config/site.js';
import { fotoExiste } from '../config/fotos.js';
import { activity, duels, events, freeVotes, history, orders, users } from '../repositories/index.js';
import { hoje, horaLisboa, lisboa, somarDias } from '../utils/dates.js';
import { HttpError, notFound } from '../utils/httpError.js';
import { idade } from './auth.service.js';

// ---------- Estado de cada duelo ----------

// Duelos da comunidade: "revisao" até a equipa aprovar (os de criadores certificados entram logo)
export function estado(duel, agora = Date.now()) {
  if (duel.revisao === 'pendente') return 'revisao';
  if (duel.revisao === 'rejeitado') return 'rejeitado';
  if (duel.encerradoEm || agora >= Date.parse(duel.fim)) return 'fechado';
  if (agora < Date.parse(duel.inicio)) return 'agendado';
  return 'aberto';
}

const pct = (parte, total) => (total ? Math.round((parte / total) * 1000) / 10 : 50);

// O que o browser recebe: os totais de cada lado e a parte de cada um no tubo
export function resumo(duel, agora = Date.now()) {
  const { a, b } = duel.tally;
  const total = a.pontos + b.pontos;
  const lado = (l, outro) => ({
    ...duel[l === a ? 'a' : 'b'],
    gratis: l.gratis,
    super: l.super,
    euros: l.euros,
    pontos: l.pontos,
    pct: total ? pct(l.pontos, total) : 50,
    // Altura de cada camada do tubo: o tubo do lado que vai à frente fica a 90 %
    enchimento: tubo(l, outro),
  });
  const s = estado(duel, agora);
  const vencedor = s === 'fechado' && total ? (a.pontos === b.pontos ? 'empate' : a.pontos > b.pontos ? 'a' : 'b') : null;
  return {
    id: duel.id,
    slug: duel.slug,
    categoria: duel.categoria,
    categoriaNome: categoriaDe(duel.categoria)?.nome ?? duel.categoria,
    tipo: duel.tipo,
    destaque: Boolean(duel.destaque),
    criador: duel.criador ?? null,
    pergunta: duel.pergunta,
    inicio: duel.inicio,
    fim: duel.encerradoEm ?? duel.fim,
    estado: s,
    vencedor,
    totalPontos: total,
    a: lado(a, b),
    b: lado(b, a),
  };
}

function tubo(l, outro) {
  const maior = Math.max(l.pontos, outro.pontos);
  if (!maior) return { gratis: 0, pago: 0 };
  const escala = 90 / maior;
  const gratis = l.gratis * REGRAS.pontosGratis * escala;
  return { gratis: Math.round(gratis * 10) / 10, pago: Math.round((l.pontos * escala - gratis) * 10) / 10 };
}

export async function listar({ estado: filtro, categoria, comunidade, criadorId, todos: incluirTodos = false } = {}) {
  const agora = Date.now();
  const publico = (d) => incluirTodos || !['revisao', 'rejeitado'].includes(estado(d, agora));
  const todos = await duels.findAll((d) => publico(d) && (!categoria || d.categoria === categoria) && (!filtro || estado(d, agora) === filtro) && (comunidade === undefined || Boolean(d.criador) === comunidade) && (!criadorId || d.criador?.id === criadorId));
  return todos.sort((x, y) => Date.parse(y.inicio) - Date.parse(x.inicio)).map((d) => resumo(d, agora));
}

export async function porSlug(slug) {
  const d = await duels.findOne((x) => x.slug === slug);
  if (!d) throw notFound('Duelo');
  return d;
}

// O duelo em destaque: o marcado pela equipa; senão o semanal aberto; senão o que fecha primeiro
export async function destaque() {
  const abertos = await listar({ estado: 'aberto' });
  return abertos.find((d) => d.destaque) ?? abertos.find((d) => d.tipo === 'semanal') ?? abertos.sort((x, y) => Date.parse(x.fim) - Date.parse(y.fim))[0] ?? null;
}

// ---------- Hora dupla ----------

export async function horaDupla(agora = new Date()) {
  const especial = (await events.findAll((e) => Date.parse(e.inicio) <= agora.getTime() && agora.getTime() < Date.parse(e.fim))).sort((x, y) => Date.parse(x.fim) - Date.parse(y.fim))[0];
  if (especial) return { ativa: true, fim: especial.fim, nota: especial.nota, multiplicador: REGRAS.multiplicadorHoraDupla };
  const { inicio, fim } = REGRAS.horaDupla;
  const h = horaLisboa(agora);
  const dia = hoje(agora);
  if (h >= inicio && h < fim) return { ativa: true, fim: lisboa(dia, fim).toISOString(), nota: 'Hora dupla de todos os dias', multiplicador: REGRAS.multiplicadorHoraDupla };
  // A próxima: hoje às 21h, ou amanhã se já passou (ou a especial que vier antes)
  const proximaDiaria = lisboa(h < inicio ? dia : somarDias(dia, 1), inicio).toISOString();
  const proximaEspecial = (await events.findAll((e) => Date.parse(e.inicio) > agora.getTime())).sort((x, y) => Date.parse(x.inicio) - Date.parse(y.inicio))[0];
  const proxima = proximaEspecial && Date.parse(proximaEspecial.inicio) < Date.parse(proximaDiaria) ? proximaEspecial.inicio : proximaDiaria;
  return { ativa: false, proxima, multiplicador: 1 };
}

export const listarEventos = async () => (await events.findAll((e) => Date.parse(e.fim) > Date.now())).sort((x, y) => Date.parse(x.inicio) - Date.parse(y.inicio));

export async function criarEvento({ inicio, horas, nota }) {
  const comeca = new Date(inicio);
  if (comeca.getTime() < Date.now() - 60000) throw new HttpError(400, 'A hora dupla tem de começar no futuro', [{ field: 'inicio', message: 'Escolha uma hora que ainda não passou' }]);
  return events.create({ inicio: comeca.toISOString(), fim: new Date(comeca.getTime() + horas * 3600000).toISOString(), nota: nota || 'Hora dupla especial' });
}

export const apagarEvento = async (id) => {
  if (!(await events.remove(id))) throw notFound('Hora dupla');
};

// ---------- Votos grátis: um por pessoa em cada duelo ----------

// Quem tem sessão é reconhecido pela conta (em qualquer aparelho); quem não tem, pela cookie anónima
export async function votoDe(duelId, votante, userId = null) {
  const v = await freeVotes.findOne((x) => x.duelId === duelId && (x.votante === votante || (userId && x.userId === userId)));
  return v?.lado ?? null;
}

export async function votarGratis(slug, lado, votante, userId = null) {
  const duel = await porSlug(slug);
  if (estado(duel) !== 'aberto') throw new HttpError(409, estado(duel) === 'fechado' ? 'Este duelo já fechou' : 'Este duelo ainda não abriu');
  if (await votoDe(duel.id, votante, userId)) throw new HttpError(409, 'Já votou neste duelo. Para dar mais força ao seu lado, use um super-voto.');
  await freeVotes.create({ duelId: duel.id, votante, userId, lado });
  await registarAtividade(duel.id, lado, 'gratis', 1);
  return somar(duel.id, lado, { gratis: 1, pontos: REGRAS.pontosGratis });
}

export async function votosDe(userId) {
  const lista = (await freeVotes.findAll((v) => v.userId === userId)).sort((x, y) => Date.parse(y.createdAt) - Date.parse(x.createdAt));
  const res = [];
  for (const v of lista) {
    const d = await duels.findById(v.duelId);
    if (d) res.push({ createdAt: v.createdAt, lado: v.lado, duelo: resumo(d) });
  }
  return res;
}

// ---------- Ao vivo: os últimos votos ----------

const MAX_ATIVIDADE = 80;
export async function registarAtividade(duelId, lado, tipo, qtd) {
  await activity.create({ duelId, lado, tipo, qtd });
  const todos = await activity.findAll();
  if (todos.length > MAX_ATIVIDADE) {
    const velhos = todos.sort((x, y) => Date.parse(x.createdAt) - Date.parse(y.createdAt)).slice(0, todos.length - MAX_ATIVIDADE);
    await Promise.all(velhos.map((a) => activity.remove(a.id)));
  }
}

export async function atividadeRecente({ slug, limite = 8 } = {}) {
  const duel = slug ? await porSlug(slug) : null;
  const lista = (await activity.findAll((a) => !duel || a.duelId === duel.id)).sort((x, y) => Date.parse(y.createdAt) - Date.parse(x.createdAt)).slice(0, limite);
  const nomes = new Map();
  for (const a of lista) if (!nomes.has(a.duelId)) nomes.set(a.duelId, await duels.findById(a.duelId));
  return lista
    .filter((a) => nomes.get(a.duelId))
    .map((a) => {
      const d = nomes.get(a.duelId);
      return { id: a.id, tipo: a.tipo, qtd: a.qtd, lado: a.lado, nome: d[a.lado].nome, slug: d.slug, createdAt: a.createdAt };
    });
}

// ---------- Evolução de cada duelo ----------

export async function historicoDe(duel) {
  const h = await history.findById(duel.id);
  const pontos = [...(h?.pontos ?? [])];
  // O último ponto é sempre o de agora (ou o do fecho)
  const ultimo = { t: new Date(Math.min(Date.now(), Date.parse(duel.encerradoEm ?? duel.fim))).toISOString(), a: duel.tally.a.pontos, b: duel.tally.b.pontos };
  if (estado(duel) !== 'agendado' && (!pontos.length || pontos.at(-1).a !== ultimo.a || pontos.at(-1).b !== ultimo.b)) pontos.push(ultimo);
  return pontos;
}

// Guarda um ponto por duelo aberto (o servidor chama isto de 15 em 15 minutos)
export async function fotografarHistorico() {
  for (const d of await duels.findAll((x) => estado(x) === 'aberto')) {
    const h = await history.findById(d.id);
    const ponto = { t: new Date().toISOString(), a: d.tally.a.pontos, b: d.tally.b.pontos };
    if (h) await history.update(d.id, { pontos: [...h.pontos, ponto].slice(-400) });
    else await history.create({ id: d.id, pontos: [ponto] });
  }
}

// Soma aos totais sem perder votos que cheguem ao mesmo tempo (relê o duelo antes de gravar)
async function somar(duelId, lado, { gratis = 0, super: sv = 0, euros = 0, pontos = 0 }) {
  const atual = await duels.findById(duelId);
  const l = atual.tally[lado];
  const tally = { ...atual.tally, [lado]: { gratis: l.gratis + gratis, super: l.super + sv, euros: l.euros + euros, pontos: l.pontos + pontos } };
  return resumo(await duels.update(duelId, { tally }));
}

// ---------- Super-votos (pagamentos de teste) ----------

const doDia = (o, dia) => hoje(new Date(o.createdAt)) === dia;

export async function gastoHoje(userId) {
  const dia = hoje();
  return (await orders.findAll((o) => o.userId === userId && o.estado === 'pago' && doDia(o, dia))).reduce((s, o) => s + o.euros, 0);
}

export async function limites(user) {
  const gasto = await gastoHoje(user.id);
  const limite = Math.min(user.limiteDiario ?? REGRAS.limiteDiarioMax, REGRAS.limiteDiarioMax);
  const emPausa = user.pausaAte && Date.parse(user.pausaAte) > Date.now();
  return { limite, gasto, disponivel: emPausa ? 0 : Math.max(0, limite - gasto), pausaAte: emPausa ? user.pausaAte : null };
}

let contador = 1000;
const numeroFatura = () => `DL-${hoje().slice(0, 4)}-${String(++contador).padStart(6, '0')}`;

export async function comprarSuperVotos(userId, { slug, lado, qtd, metodo, telefone }) {
  const user = await users.findById(userId);
  if (idade(user.nascimento) < REGRAS.idadeMinima) throw new HttpError(403, 'Os super-votos são só para maiores de 18 anos');
  const duel = await porSlug(slug);
  if (estado(duel) !== 'aberto') throw new HttpError(409, 'Este duelo não está aberto');

  const lim = await limites(user);
  if (lim.pausaAte) throw new HttpError(403, 'A sua conta está em pausa. Os super-votos voltam quando a pausa acabar.');
  const euros = qtd * REGRAS.precoSuperVoto;
  if (euros > lim.disponivel) {
    throw new HttpError(409, lim.disponivel ? `Hoje só pode gastar mais ${lim.disponivel} € (limite diário de ${lim.limite} €).` : `Chegou ao limite de hoje (${lim.limite} €). Volte amanhã.`, [{ field: 'qtd', message: 'Passa do limite diário' }]);
  }

  const hd = await horaDupla();
  const pontos = qtd * REGRAS.pontosSuperVoto * hd.multiplicador;
  const partes = await dividir(duel, euros);
  // Aqui entraria o prestador de pagamentos. No modo de teste o pagamento é aceite logo.
  const order = await orders.create({
    id: randomUUID(),
    numero: numeroFatura(),
    userId,
    duelId: duel.id,
    lado,
    qtd,
    euros,
    pontos,
    multiplicador: hd.multiplicador,
    metodo,
    telefone: metodo === 'mbway' ? telefone : undefined,
    estado: 'pago',
    teste: true,
    ...partes,
  });
  await registarAtividade(duel.id, lado, 'super', qtd);
  const duelo = await somar(duel.id, lado, { super: qtd, euros, pontos });
  return { order: publicOrder(order, duelo), duelo, limites: await limites(user) };
}

const publicOrder = ({ telefone, ...o }, duelo) => ({ ...o, duelo: duelo ? { slug: duelo.slug, pergunta: duelo.pergunta, a: duelo.a.nome, b: duelo.b.nome, estado: duelo.estado } : null });

export async function comprasDe(userId) {
  const lista = await orders.findAll((o) => o.userId === userId);
  const cache = new Map();
  const res = [];
  for (const o of lista.sort((x, y) => Date.parse(y.createdAt) - Date.parse(x.createdAt))) {
    if (!cache.has(o.duelId)) cache.set(o.duelId, await duels.findById(o.duelId));
    const d = cache.get(o.duelId);
    res.push(publicOrder(o, d ? resumo(d) : null));
  }
  return res;
}

export async function mudarLimite(userId, limiteDiario) {
  return users.update(userId, { limiteDiario });
}

export async function pausar(userId) {
  const ate = new Date(Date.now() + REGRAS.diasPausa * 86400000).toISOString();
  return users.update(userId, { pausaAte: ate });
}

// ---------- Equipa ----------

export async function criarDuelo({ slug, categoria, tipo, pergunta, inicio, aNome, aSub, aFoto, bNome, bSub, bFoto }) {
  if (await duels.findOne((d) => d.slug === slug)) throw new HttpError(409, 'Já existe um duelo com este endereço', [{ field: 'slug', message: 'Escolha outro endereço' }]);
  if ((aFoto && !fotoExiste(aFoto)) || (bFoto && !fotoExiste(bFoto))) throw new HttpError(400, 'Fotografia desconhecida');
  if (aFoto && aFoto === bFoto) throw new HttpError(400, 'Os dois lados precisam de fotografias diferentes', [{ field: 'bFoto', message: 'Escolha outra fotografia' }]);
  const comeca = new Date(inicio);
  const fim = new Date(comeca.getTime() + (tipo === 'diario' ? 1 : 7) * 86400000);
  return resumo(
    await duels.create({
      slug,
      categoria,
      tipo,
      pergunta,
      a: { nome: aNome, sub: aSub ?? '', foto: aFoto || null },
      b: { nome: bNome, sub: bSub ?? '', foto: bFoto || null },
      inicio: comeca.toISOString(),
      fim: fim.toISOString(),
      tally: { a: { gratis: 0, super: 0, euros: 0, pontos: 0 }, b: { gratis: 0, super: 0, euros: 0, pontos: 0 } },
    }),
  );
}

export async function encerrar(id) {
  const d = await duels.findById(id);
  if (!d) throw notFound('Duelo');
  if (estado(d) !== 'aberto') throw new HttpError(409, 'Só se pode encerrar um duelo aberto');
  await fotografarHistorico();
  return resumo(await duels.update(id, { encerradoEm: new Date().toISOString() }));
}

// Mudar a pergunta ou a hora de fecho de um duelo que ainda não fechou
export async function editarDuelo(id, { pergunta, fim }) {
  const d = await duels.findById(id);
  if (!d) throw notFound('Duelo');
  if (estado(d) === 'fechado') throw new HttpError(409, 'Um duelo fechado já não se muda');
  const mudancas = {};
  if (pergunta) mudancas.pergunta = pergunta;
  if (fim) {
    if (Date.parse(fim) <= Math.max(Date.now(), Date.parse(d.inicio))) throw new HttpError(400, 'O fecho tem de ser depois de agora e do início', [{ field: 'fim', message: 'Escolha uma hora mais à frente' }]);
    mudancas.fim = new Date(fim).toISOString();
  }
  return resumo(await duels.update(id, mudancas));
}

// Quanto do super-voto vai para o criador do duelo e quanto fica para o site
export async function dividir(duel, euros) {
  if (!duel.criador) return { criadorId: null, parteCriador: 0, partePlataforma: euros };
  const criador = await users.findById(duel.criador.id);
  const taxa = criador?.criador?.certificado ? REGRAS.comissaoCertificado : REGRAS.comissaoCriador;
  const parteCriador = Math.round(euros * taxa * 100) / 100;
  return { criadorId: duel.criador.id, parteCriador, partePlataforma: Math.round((euros - parteCriador) * 100) / 100 };
}

export async function painel() {
  const todos = await orders.findAll((o) => o.estado === 'pago');
  const dia = hoje();
  const soma = (l) => l.reduce((s, o) => s + o.euros, 0);
  const deHoje = todos.filter((o) => doDia(o, dia));
  // Receita dos últimos 14 dias, para o gráfico de barras
  const receitaPorDia = Array.from({ length: 14 }, (_, i) => {
    const d = somarDias(dia, i - 13);
    return { dia: d, euros: soma(todos.filter((o) => doDia(o, d))) };
  });
  return {
    receitaTotal: soma(todos),
    partePlataforma: Math.round(todos.reduce((s, o) => s + (o.partePlataforma ?? o.euros), 0) * 100) / 100,
    parteCriadores: Math.round(todos.reduce((s, o) => s + (o.parteCriador ?? 0), 0) * 100) / 100,
    receitaHoje: soma(deHoje),
    comprasHoje: deHoje.length,
    pessoasHoje: new Set(deHoje.map((o) => o.userId)).size,
    receitaPorDia,
    duelos: await listar(),
    eventos: await listarEventos(),
    horaDupla: await horaDupla(),
  };
}

// ---------- Demonstração: votos que chegam sozinhos ----------

export function simularVotos() {
  const demoUsers = ['u-demo-0', 'u-demo-1', 'u-demo-2', 'u-demo-3', 'u-demo-4'];
  const tic = async () => {
    const abertos = await listar({ estado: 'aberto' });
    if (!abertos.length) return;
    const d = abertos[Math.floor(Math.random() * abertos.length)];
    // Um pouco mais de votos para quem vai atrás, para o duelo ficar renhido
    const lado = Math.random() < (d.a.pontos < d.b.pontos ? 0.56 : 0.44) ? 'a' : 'b';
    if (Math.random() < 0.08) {
      const qtd = [1, 1, 2, 5, 10][Math.floor(Math.random() * 5)];
      const user = demoUsers[Math.floor(Math.random() * demoUsers.length)];
      const hd = await horaDupla();
      const duelo = await duels.findById(d.id);
      await orders.create({ id: randomUUID(), numero: numeroFatura(), userId: user, duelId: d.id, lado, qtd, euros: qtd, pontos: qtd * REGRAS.pontosSuperVoto * hd.multiplicador, multiplicador: hd.multiplicador, metodo: 'cartao', estado: 'pago', teste: true, demo: true, ...(await dividir(duelo, qtd)) });
      await registarAtividade(d.id, lado, 'super', qtd);
      await somar(d.id, lado, { super: qtd, euros: qtd, pontos: qtd * REGRAS.pontosSuperVoto * hd.multiplicador });
    } else {
      const n = 1 + Math.floor(Math.random() * 4);
      await registarAtividade(d.id, lado, 'gratis', n);
      await somar(d.id, lado, { gratis: n, pontos: n * REGRAS.pontosGratis });
    }
  };
  return setInterval(() => tic().catch(() => {}), 3000).unref();
}
