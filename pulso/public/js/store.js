// Cópias no telemóvel para o plano funcionar sem rede, e uma fila com os treinos
// registados sem ligação, que são enviados quando a rede volta.
import { api } from './api.js';

const K = { plano: 'pulso.copia.plano', progresso: 'pulso.copia.progresso', treinos: 'pulso.copia.treinos', fila: 'pulso.fila' };

const ler = (k, def = null) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? def;
  } catch {
    return def;
  }
};
const escrever = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {}
};

export const guardarPlano = (pacote) => escrever(K.plano, { ...pacote, guardadoEm: new Date().toISOString() });
export const copiaPlano = () => ler(K.plano);
export const guardarProgresso = (p) => escrever(K.progresso, p);
export const copiaProgresso = () => ler(K.progresso);

// Treinos por data (o de hoje e os próximos ficam guardados quando se abre o plano)
export const guardarTreino = (data, t) => {
  const todos = ler(K.treinos, {});
  todos[data] = t;
  // Só os últimos 40 dias para não encher o armazenamento
  const chaves = Object.keys(todos).sort().slice(-40);
  escrever(K.treinos, Object.fromEntries(chaves.map((c) => [c, todos[c]])));
};
export const copiaTreino = (data) => ler(K.treinos, {})[data] ?? null;

export const fila = () => ler(K.fila, []);
export function porNaFila(data, registo) {
  const f = fila().filter((x) => x.data !== data);
  f.push({ data, registo, em: new Date().toISOString() });
  escrever(K.fila, f);
}

let aEnviar = false;
export async function enviarFila() {
  if (aEnviar || !navigator.onLine) return 0;
  const f = fila();
  if (!f.length) return 0;
  aEnviar = true;
  let enviados = 0;
  const resto = [];
  for (const x of f) {
    try {
      await api(`/registos/${x.data}`, { method: 'PUT', body: x.registo, auth: true });
      enviados++;
    } catch (err) {
      // Erros de validação não se resolvem a tentar outra vez: descarta-se
      if (err.status === 0 || err.status === 401 || err.status >= 500) resto.push(x);
    }
  }
  escrever(K.fila, resto);
  aEnviar = false;
  return enviados;
}

export async function limparCopias() {
  Object.values(K).forEach((k) => localStorage.removeItem(k));
  if ('caches' in window) {
    const nomes = await caches.keys();
    await Promise.all(nomes.filter((n) => n.startsWith('pulso-api')).map((n) => caches.delete(n)));
  }
}
