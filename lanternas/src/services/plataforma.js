// Onde se leem e guardam os dados no computador (ficheiros na pasta dados/).
// Na app do telemóvel este ficheiro é trocado por src/sw/plataforma.js, que guarda tudo no próprio telemóvel.
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

const raiz = new URL('../../dados/', import.meta.url);
const pessoal = new URL('pessoal/progresso.json', raiz);
const pastaCache = new URL('cache/', raiz);
const pastaVoz = new URL('voz/', pastaCache);
mkdirSync(new URL('pessoal/', raiz), { recursive: true });
mkdirSync(pastaVoz, { recursive: true });

export const UA = { 'User-Agent': 'Lanternas/1.0 (site pessoal para aprender chinês)' };

export const lerDados = (nome) => JSON.parse(readFileSync(new URL(`gerados/${nome}`, raiz), 'utf8'));

export const lerPessoal = () => (existsSync(pessoal) ? JSON.parse(readFileSync(pessoal, 'utf8')) : null);
export const gravarPessoal = (estado) => writeFileSync(pessoal, JSON.stringify(estado, null, 1));

export function lerCache(nome) {
  const f = new URL(nome, pastaCache);
  return existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : {};
}
export const gravarCache = (nome, dados) => writeFileSync(new URL(nome, pastaCache), JSON.stringify(dados));

// Voz de reserva: quando o browser não tem vozes chinesas, usa a voz do Google Tradutor (guardada em mp3)
export async function vozOnline(texto, lingua = 'zh-CN') {
  const f = new URL(`${lingua}-${createHash('sha1').update(texto).digest('hex').slice(0, 16)}.mp3`, pastaVoz);
  if (existsSync(f)) return readFileSync(f);
  const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${lingua}&q=${encodeURIComponent(texto)}`;
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`Voz ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(f, buf);
  return buf;
}
