// Os exercícios da wger.de em memória. Arranca com a cópia de src/data/wger.json e, se ela tiver
// mais de 7 dias, vai buscar uma nova à API pública em segundo plano (sem atrasar o arranque).
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { env } from '../config/env.js';
import { CATALOGO, CUIDADO, PADROES, bySlug } from '../data/catalogo.js';
import { maisFacil, usaDe } from './plan.service.js';
import { EQUIPMENT, WGER, fetchHomeExercises } from './wger.import.js';
import { HttpError } from '../utils/httpError.js';

const SNAPSHOT = fileURLToPath(new URL('../data/wger.json', import.meta.url));
const CACHE = fileURLToPath(new URL('../../cache/', import.meta.url));
const FRESH = `${CACHE}wger.json`;
const SEMANA = 7 * 24 * 60 * 60 * 1000;

let data = JSON.parse(readFileSync(existsSync(FRESH) ? FRESH : SNAPSHOT, 'utf8'));
let porId = new Map(data.exercises.map((e) => [e.id, e]));
let imagens = new Map(data.exercises.flatMap((e) => e.images.map((i) => [i.id, i])));
const estado = { ultimaTentativa: null, erro: null, emCurso: false };

function aplicar(novo) {
  data = novo;
  porId = new Map(data.exercises.map((e) => [e.id, e]));
  imagens = new Map(data.exercises.flatMap((e) => e.images.map((i) => [i.id, i])));
}

export const status = () => ({ fetchedAt: data.fetchedAt, source: data.source, total: data.exercises.length, comImagem: data.exercises.filter((e) => e.images.length).length, comVideo: data.exercises.filter((e) => e.videos.length).length, ...estado });

export async function sync() {
  if (estado.emCurso) throw new HttpError(409, 'Já está a atualizar');
  estado.emCurso = true;
  estado.ultimaTentativa = new Date().toISOString();
  try {
    const novo = await fetchHomeExercises();
    if (novo.exercises.length < 100) throw new Error(`a wger devolveu só ${novo.exercises.length} exercícios`);
    aplicar(novo);
    await mkdir(CACHE, { recursive: true });
    await writeFile(FRESH, JSON.stringify(novo));
    estado.erro = null;
    return status();
  } catch (err) {
    estado.erro = err.message;
    throw new HttpError(502, `Não foi possível falar com a wger.de: ${err.message}`);
  } finally {
    estado.emCurso = false;
  }
}

export function syncSeAntigo() {
  if (!env.wgerSync || Date.now() - new Date(data.fetchedAt) < SEMANA) return;
  sync().then(
    (s) => console.log(`Exercícios da wger atualizados: ${s.total}`),
    (err) => console.warn(err.message),
  );
}

// ---------- consultas ----------

export const MUSCULOS = () => [...new Set(data.exercises.flatMap((e) => e.muscles))].sort((a, b) => a.localeCompare(b, 'pt'));
export const CATEGORIAS = () => [...new Set(data.exercises.map((e) => e.category).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt'));
export { EQUIPMENT };

export const wgerById = (id) => porId.get(Number(id)) ?? null;

const normal = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export function procurar({ q = '', material, musculo, categoria, imagem = false, pagina = 1, porPagina = 24 } = {}) {
  const termo = normal(q.trim());
  // Os exercícios usados nos planos aparecem primeiro, com o nosso nome
  const usados = new Set(CATALOGO.map((c) => c.wger));
  let lista = data.exercises.filter(
    (e) =>
      (!termo || normal(`${e.name} ${e.nameEn} ${nomeNosso(e.id) ?? ''}`).includes(termo)) &&
      (!material || e.equipment.includes(Number(material))) &&
      (!musculo || e.muscles.includes(musculo) || e.musclesSecondary.includes(musculo)) &&
      (!categoria || e.category === categoria) &&
      (!imagem || e.images.length),
  );
  lista = lista.sort((a, b) => usados.has(b.id) - usados.has(a.id) || b.images.length - a.images.length || a.name.localeCompare(b.name, 'pt'));
  const total = lista.length;
  const paginas = Math.max(1, Math.ceil(total / porPagina));
  const p = Math.min(Math.max(1, pagina), paginas);
  return { total, pagina: p, paginas, itens: lista.slice((p - 1) * porPagina, p * porPagina).map(resumo) };
}

export const nomeNosso = (wgerId) => CATALOGO.find((c) => c.wger === wgerId)?.nome ?? null;

export const resumo = (e) => ({
  id: e.id,
  nome: nomeNosso(e.id) ?? e.name,
  nomeOriginal: e.name,
  lang: e.lang,
  categoria: e.category,
  musculos: e.muscles,
  material: e.equipment.map((m) => EQUIPMENT[m]).filter(Boolean),
  imagem: e.images[0]?.id ?? null,
  video: Boolean(e.videos.length),
  noPlano: CATALOGO.some((c) => c.wger === e.id),
});

// Um exercício do nosso catálogo com o que a wger tem dele (imagens, vídeo, músculos, passos, licença)
export function exercicioDoPlano(slug, perfil = null) {
  const c = bySlug.get(slug);
  if (!c) return null;
  const w = wgerById(c.wger);
  return {
    slug: c.slug,
    nome: c.nome,
    padrao: PADROES[c.padrao],
    dica: c.dica,
    cuidado: CUIDADO[c.padrao],
    ...(perfil && { facil: maisFacil(slug, perfil), usa: usaDe(slug, perfil) }),
    unidade: c.unidade,
    wger: w ? { id: w.id, nome: w.name, imagem: w.images[0]?.id ?? null, video: w.videos[0] ?? null, musculos: w.muscles, secundarios: w.musclesSecondary, passos: w.steps, passosLang: w.stepsLang, licenca: w.license, licencaImagem: w.images[0]?.license ?? null, url: w.url } : null,
  };
}

export const exerciciosDoPlano = (plano) => {
  const slugs = new Set(plano.dias.flatMap((d) => Object.values(d.blocos).flat().map((it) => it.slug)));
  return Object.fromEntries([...slugs].map((s) => [s, exercicioDoPlano(s, plano.perfil)]));
};

export function creditos() {
  return data.exercises
    .filter((e) => e.images.length || e.videos.length)
    .map((e) => ({ id: e.id, nome: nomeNosso(e.id) ?? e.name, url: e.url, texto: e.license, imagens: e.images.map((i) => i.license), videos: e.videos.map((v) => v.license) }));
}

// ---------- imagens ----------

export const LARGURAS = [320, 640];
const ALTURA = (w) => Math.round((w * 3) / 4);

// Descarrega a imagem da wger uma vez e guarda-a em webp 4:3 (fundo branco), para ter sempre as mesmas medidas
export async function imagem(id, largura) {
  const info = imagens.get(Number(id));
  if (!info || !LARGURAS.includes(largura)) throw new HttpError(404, 'Imagem não encontrada');
  const dir = `${CACHE}img/`;
  const ficheiro = `${dir}${info.id}-${largura}.webp`;
  if (existsSync(ficheiro)) return readFile(ficheiro);
  if (!info.url.startsWith(`${WGER}/media/`)) throw new HttpError(404, 'Imagem não encontrada');
  const res = await fetch(info.url, { signal: AbortSignal.timeout(15000), headers: { 'User-Agent': 'pulso-demo/1.0' } }).catch(() => {
    throw new HttpError(502, 'Sem ligação à wger.de para buscar a imagem');
  });
  if (!res.ok) throw new HttpError(502, 'A wger.de não devolveu a imagem');
  const buf = await sharp(Buffer.from(await res.arrayBuffer()))
    .flatten({ background: '#ffffff' })
    .resize(largura, ALTURA(largura), { fit: 'contain', background: '#ffffff' })
    .webp({ quality: largura > 400 ? 70 : 74 })
    .toBuffer();
  await mkdir(dir, { recursive: true });
  await writeFile(ficheiro, buf);
  return buf;
}

export const temCache = async () => (await stat(CACHE).catch(() => null)) !== null;
