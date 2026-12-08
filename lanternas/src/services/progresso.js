// Progresso guardado neste computador (ou no telemóvel, na app) — o site é só para uso pessoal.
import { gravarPessoal, lerPessoal } from './plataforma.js';
import { revisto } from './dados.js';

// Metas prontas a escolher (por dia)
export const METAS = {
  leve: { nome: 'Leve · 10 min', licoes: 1, revisoes: 10, escritos: 3, testes: 1 },
  normal: { nome: 'Normal · 20 min', licoes: 1, revisoes: 20, escritos: 5, testes: 1 },
  intenso: { nome: 'Intenso · 40 min', licoes: 2, revisoes: 40, escritos: 10, testes: 2 },
};
const vazio = () => ({ licoes: {}, srs: {}, escritos: {}, dias: [], diario: {}, testes: [], meta: { tipo: 'normal', ...METAS.normal }, criadoEm: new Date().toISOString() });
// ficheiros de versões anteriores não tinham alguns campos
const completar = (e) => ({ ...vazio(), ...e, meta: e?.meta ?? { tipo: 'normal', ...METAS.normal } });
let estado = completar(lerPessoal() ?? {});

let pendente = null;
function guardar() {
  clearTimeout(pendente);
  pendente = setTimeout(() => gravarPessoal(estado), 200);
}

const hoje = () => new Date().toISOString().slice(0, 10);
function marcarDia() {
  if (!estado.dias.includes(hoje())) estado.dias.push(hoje());
}

// Conta o que se fez em cada dia: lições, revisões, caracteres escritos e testes
const diaVazio = () => ({ licoes: 0, revisoes: 0, escritos: 0, testes: 0, certas: 0 });
function contar(campo, n = 1) {
  const d = (estado.diario[hoje()] ??= diaVazio());
  d[campo] = (d[campo] ?? 0) + n;
}

// Estado da meta de hoje. Se não há revisões pendentes, a meta das revisões conta como cumprida.
export function metaDeHoje() {
  const feito = { ...diaVazio(), ...estado.diario[hoje()] };
  const pendentes = revisoes(9999).length;
  const meta = estado.meta;
  const alvos = { licoes: meta.licoes, revisoes: Math.min(meta.revisoes, feito.revisoes + pendentes), escritos: meta.escritos, testes: meta.testes };
  const partes = Object.entries(alvos).map(([k, alvo]) => ({ id: k, feito: feito[k], alvo, ok: feito[k] >= alvo }));
  // só contam para a percentagem as partes com algum objetivo (sem revisões pendentes, a parte das revisões não conta)
  const comAlvo = partes.filter((p) => p.alvo > 0);
  const total = comAlvo.reduce((s, p) => s + Math.min(1, p.feito / p.alvo), 0) / Math.max(1, comAlvo.length);
  const cumprida = partes.every((p) => p.ok) && Boolean(estado.diario[hoje()]);
  if (cumprida && !estado.diario[hoje()].meta) {
    estado.diario[hoje()].meta = true;
    guardar();
  }
  return { meta, partes, percentagem: Math.round(total * 100), cumprida, pendentes };
}

// a meta fica marcada no próprio dia em que se cumpre (não muda se a meta mudar depois)
const metaCumpridaEm = (dia) => Boolean(estado.diario[dia]?.meta);

// Os últimos dias (para o calendário): 0 sem estudo, 1 estudou, 2 meta cumprida
export function calendario(dias = 84) {
  const out = [];
  const d = new Date();
  d.setDate(d.getDate() - dias + 1);
  for (let i = 0; i < dias; i++) {
    const k = d.toISOString().slice(0, 10);
    out.push({ dia: k, nivel: metaCumpridaEm(k) ? 2 : estado.dias.includes(k) ? 1 : 0 });
    d.setDate(d.getDate() + 1);
  }
  return out;
}

export function definirMeta(tipo, valores) {
  estado.meta = tipo === 'pessoal' ? { tipo, nome: 'Pessoal', ...valores } : { tipo, ...METAS[tipo] };
  guardar();
  return estado.meta;
}

export function registarTeste({ tipo, titulo, certas, total }) {
  const t = { tipo, titulo, certas, total, nota: Math.round((certas / Math.max(1, total)) * 100), data: new Date().toISOString() };
  estado.testes.unshift(t);
  estado.testes = estado.testes.slice(0, 200);
  contar('testes');
  contar('certas', certas);
  marcarDia();
  guardar();
  return t;
}

// Quantos cartões vencem em cada um dos próximos dias, e quantos há em cada caixa
export function previsao(dias = 7) {
  const out = [];
  const d = new Date();
  for (let i = 0; i < dias; i++) {
    const k = d.toISOString().slice(0, 10);
    out.push({ dia: k, n: Object.values(estado.srs).filter((c) => (i === 0 ? c.proxima <= k : c.proxima === k)).length });
    d.setDate(d.getDate() + 1);
  }
  const caixas = Array(7).fill(0);
  for (const c of Object.values(estado.srs)) caixas[c.caixa]++;
  return { dias: out, caixas };
}

export const obter = () => estado;

// Dias seguidos a estudar, a contar de hoje (ou de ontem, se hoje ainda não houve estudo)
export function sequencia() {
  const dias = new Set(estado.dias);
  const d = new Date();
  if (!dias.has(hoje())) d.setDate(d.getDate() - 1);
  let n = 0;
  while (dias.has(d.toISOString().slice(0, 10))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export function concluirLicao(id, nota, itens) {
  const antes = estado.licoes[id];
  contar('licoes');
  estado.licoes[id] = { feita: true, nota: Math.max(nota, antes?.nota ?? 0), vezes: (antes?.vezes ?? 0) + 1, data: new Date().toISOString() };
  for (const [h, p, pt] of itens) if (!estado.srs[h]) estado.srs[h] = { p, pt, caixa: 0, proxima: hoje(), licao: id };
  marcarDia();
  guardar();
  return estado.licoes[id];
}

// Revisão espaçada em caixas (Leitner): 1, 2, 4, 8, 16, 32 dias
const INTERVALOS = [1, 2, 4, 8, 16, 32, 64];
export function revisoes(limite = 30) {
  return Object.entries(estado.srs)
    .filter(([, c]) => c.proxima <= hoje())
    .sort((a, b) => a[1].caixa - b[1].caixa)
    .slice(0, limite)
    .map(([h, c]) => ({ h, ...c, ...revisto(h) }));
}

export function responderRevisao(h, certo) {
  const c = estado.srs[h];
  if (!c) return null;
  c.caixa = certo ? Math.min(c.caixa + 1, INTERVALOS.length - 1) : 0;
  const d = new Date();
  d.setDate(d.getDate() + (certo ? INTERVALOS[c.caixa] : 0));
  c.proxima = d.toISOString().slice(0, 10);
  contar('revisoes');
  marcarDia();
  guardar();
  return c;
}

export function registarEscrita(c) {
  estado.escritos[c] = (estado.escritos[c] ?? 0) + 1;
  contar('escritos');
  marcarDia();
  guardar();
}

export function recomecar() {
  estado = vazio();
  guardar();
}

// Troca o progresso todo por outro (para passar o progresso entre o computador e o telemóvel)
export function substituir(novo) {
  estado = completar(novo);
  guardar();
  return estado;
}
