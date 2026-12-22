import { jogos, torneios, users } from '../repositories/index.js';
import { HttpError, notFound } from '../utils/httpError.js';
import { hojeIso, proximaSexta, somarDias } from '../utils/tempo.js';
import { classificar, emparelhar, variacaoElo } from './suico.js';

const RESULTADOS = ['1-0', '½-½', '0-1'];
export { RESULTADOS };

export async function ativo() {
  const lista = await torneios.findAll();
  return lista.find((t) => t.estado === 'a-decorrer') ?? lista.find((t) => t.estado === 'terminado') ?? lista[0];
}

const mapaUsers = async () => new Map((await users.findAll()).map((u) => [u.id, u]));

// Tudo o que as páginas mostram de um torneio: rondas com nomes e a classificação
export async function detalhe(id) {
  const t = await torneios.findById(id);
  if (!t) throw notFound('Torneio');
  const gente = await mapaUsers();
  const lista = (await jogos.findAll((j) => j.torneioId === id)).sort((a, b) => a.ronda - b.ronda || a.mesa - b.mesa);
  const pessoa = (uid) => (uid ? { id: uid, nome: gente.get(uid)?.name ?? 'Antigo sócio' } : null);
  const comNomes = lista.map((j) => ({ ...j, brancas: pessoa(j.brancas), pretas: pessoa(j.pretas) }));
  const tabela = classificar(t.inscritos, lista, (uid) => gente.get(uid)?.elo ?? 0).map((x) => ({
    lugar: x.lugar, id: x.id, nome: gente.get(x.id)?.name ?? 'Antigo sócio', pontos: x.pontos, buchholz: x.buchholz, elo: x.elo,
    variacao: lista.reduce((s, j) => s + (j.varB === undefined ? 0 : j.brancas === x.id ? j.varB : j.pretas === x.id ? -j.varB : 0), 0),
    jogos: lista.filter((j) => j.brancas === x.id || j.pretas === x.id).map((j) => ({ ronda: j.ronda, cor: j.brancas === x.id ? 'b' : 'p', contra: j.brancas === x.id ? j.pretas : j.brancas, resultado: j.resultado })),
  }));
  return { ...t, nomes: t.inscritos.map(pessoa), tabela, jogos: comNomes, rondaAtual: comNomes.filter((j) => j.ronda === t.ronda) };
}

async function novaRonda(t) {
  const gente = await mapaUsers();
  const feitos = await jogos.findAll((j) => j.torneioId === t.id);
  const pares = t.ronda < t.rondas ? emparelhar(t.inscritos, feitos, (id) => gente.get(id)?.elo ?? 0) : null;
  // Acabaram as rondas, ou já toda a gente jogou com toda a gente
  if (!pares) return torneios.update(t.id, { estado: 'terminado' });
  const ronda = t.ronda + 1;
  const anterior = t.datas.at(-1);
  const hoje = hojeIso();
  const desde = anterior ? somarDias(anterior > hoje ? anterior : hoje, 1) : hoje;
  for (const p of pares) await jogos.create({ id: `${t.id}-${ronda}-${p.mesa}`, torneioId: t.id, ronda, ...p, resultado: p.pretas ? null : 'folga', proposta: null, lances: [] });
  return torneios.update(t.id, { ronda, estado: 'a-decorrer', datas: [...t.datas, proximaSexta(desde)] });
}

async function fechar(jogo, resultado) {
  const [b, p] = await Promise.all([users.findById(jogo.brancas), users.findById(jogo.pretas)]);
  const varB = variacaoElo(b.elo, p.elo, resultado);
  const dia = hojeIso();
  // Marca primeiro o jogo: um segundo pedido ao mesmo tempo já encontra o resultado escrito
  await jogos.update(jogo.id, { resultado, proposta: null, varB, confirmadoEm: new Date().toISOString() });
  for (const [u, v] of [[b, varB], [p, -varB]]) await users.update(u.id, { elo: u.elo + v, eloHistorico: [...u.eloHistorico, { dia, elo: u.elo + v }] });
  const t = await torneios.findById(jogo.torneioId);
  const faltam = await jogos.findAll((j) => j.torneioId === t.id && j.ronda === t.ronda && !j.resultado);
  const depois = faltam.length ? t : await novaRonda(t);
  return { confirmado: true, variacao: varB, faltam: faltam.length, rondaNova: depois.ronda > t.ronda ? depois.ronda : null, terminado: depois.estado === 'terminado' };
}

// Quem joga escreve o resultado e o adversário confirma. A direção pode fechar sozinha.
export async function resultado(user, jogoId, valor) {
  const jogo = await jogos.findById(jogoId);
  if (!jogo) throw notFound('Partida');
  const joga = [jogo.brancas, jogo.pretas].includes(user.id);
  if (!joga && user.role !== 'direcao') throw new HttpError(403, 'Só quem joga esta partida pode escrever o resultado');
  if (jogo.resultado) throw new HttpError(409, 'Esta partida já tem resultado');
  if (user.role === 'direcao' || (jogo.proposta && jogo.proposta.por !== user.id && jogo.proposta.resultado === valor)) return fechar(jogo, valor);
  await jogos.update(jogoId, { proposta: { resultado: valor, por: user.id } });
  return { confirmado: false };
}

export async function inscrever(userId, torneioId) {
  const t = await torneios.findById(torneioId);
  if (!t) throw notFound('Torneio');
  if (t.estado !== 'inscricoes') throw new HttpError(409, 'As inscrições deste torneio já fecharam');
  const dentro = t.inscritos.includes(userId);
  await torneios.update(t.id, { inscritos: dentro ? t.inscritos.filter((x) => x !== userId) : [...t.inscritos, userId] });
  return { inscrito: !dentro };
}

export async function comecar(torneioId) {
  const t = await torneios.findById(torneioId);
  if (!t) throw notFound('Torneio');
  if (t.estado !== 'inscricoes') throw new HttpError(409, 'Este torneio já começou');
  if (t.inscritos.length < 4) throw new HttpError(409, 'São precisas pelo menos quatro pessoas inscritas');
  return novaRonda(t);
}

export async function ranking() {
  return (await users.findAll((u) => u.role === 'socio' && u.active))
    .sort((a, b) => b.elo - a.elo)
    .map((u, i) => ({ lugar: i + 1, id: u.id, nome: u.name, quota: u.quota, elo: u.elo, historico: u.eloHistorico }));
}

export async function jogador(id) {
  const u = await users.findById(id);
  if (!u || u.role !== 'socio' || !u.active) return null;
  const gente = await mapaUsers();
  const lista = await jogos.findAll((j) => (j.brancas === id || j.pretas === id) && j.pretas);
  const nomes = new Map((await torneios.findAll()).map((t) => [t.id, t.nome]));
  return {
    id, nome: u.name, quota: u.quota, elo: u.elo, historico: u.eloHistorico, desde: u.createdAt.slice(0, 10),
    jogos: lista.sort((a, b) => b.ronda - a.ronda).map((j) => {
      const b = j.brancas === id;
      return { id: j.id, torneio: nomes.get(j.torneioId), ronda: j.ronda, cor: b ? 'brancas' : 'pretas', adversario: { id: b ? j.pretas : j.brancas, nome: gente.get(b ? j.pretas : j.brancas)?.name }, resultado: j.resultado, proposta: j.proposta ?? null, variacao: j.varB === undefined ? null : b ? j.varB : -j.varB, branca: b };
    }),
  };
}
