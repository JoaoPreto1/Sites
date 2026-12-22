import { desfecho, lerPartida } from '../../public/js/shared/xadrez.js';
import { partidas } from '../repositories/index.js';
import { HttpError, notFound } from '../utils/httpError.js';
import { hojeIso } from '../utils/tempo.js';

const ordem = (a, b) => Number(a.classica) - Number(b.classica) || b.createdAt.localeCompare(a.createdAt) || b.ano - a.ano;

export const publicadas = async () => (await partidas.findAll((p) => p.publicada)).sort(ordem);
export const porPublicar = () => partidas.findAll((p) => !p.publicada);
export const minhas = (userId) => partidas.findAll((p) => p.autorId === userId);

export async function guardar(userId, { titulo, brancas, pretas, resultado, lances: texto, resumo }) {
  const lida = lerPartida(texto);
  if (lida.erro) throw new HttpError(400, lida.erro, [{ field: 'lances', message: lida.erro }]);
  if (lida.lances.length < 4) throw new HttpError(400, 'A partida é curta demais', [{ field: 'lances', message: 'Escreve pelo menos dois lances de cada lado' }]);
  const fim = desfecho(lida.estado);
  if (fim && fim !== resultado) {
    const message = `Pela posição final o resultado é ${fim}`;
    throw new HttpError(400, message, [{ field: 'resultado', message }]);
  }
  return partidas.create({ titulo, brancas, pretas, resultado, resumo: resumo ?? '', lances: lida.lances, notas: {}, local: 'Sala do clube', ano: Number(hojeIso().slice(0, 4)), abertura: '', autorId: userId, classica: false, publicada: false });
}

export async function publicar(id) {
  const p = await partidas.findById(id);
  if (!p) throw notFound('Partida');
  return partidas.update(id, { publicada: true });
}

// O autor pode apagar a sua; a direção pode apagar qualquer uma que não seja da biblioteca
export async function apagar(user, id) {
  const p = await partidas.findById(id);
  if (!p || p.classica || (p.autorId !== user.id && user.role !== 'direcao')) throw notFound('Partida');
  await partidas.remove(id);
}
