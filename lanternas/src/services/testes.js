// Gera perguntas de escolha múltipla a partir de qualquer lista de palavras.
// Tipos: significado (vês o carácter), inverso (vês o significado), ouvir (só ouves) e pinyin (escolhes a leitura).
import { palavras, palavraHsk } from './dados.js';
import { traducaoGuardada, traduzir } from './externos.js';
import { LICOES, NIVEIS } from './curriculo.js';
import * as progresso from './progresso.js';

const baralhar = (a) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

// Primeiro significado em inglês, sem as notas do CEDICT
const limparEn = (m = '') => m.replace(/\s*\(?CL:[^)]*\)?/g, '').replace(/\[[^\]]*\]/g, '').trim();
const ingles = (h) => limparEn(palavraHsk.get(h)?.m?.[0] ?? '');

// Uma palavra pronta para perguntas: { h, p, pt }
function palavra(h, p, pt) {
  const en = ingles(h);
  const r = palavraHsk.get(h);
  return { h, p: (r?.pt && r.p) || p || r?.p || '', pt: r?.pt ?? pt ?? traducaoGuardada(en) ?? en, en };
}

// Traduz de uma vez os significados que ainda só existem em inglês (para não misturar línguas)
async function emPortugues(lista) {
  const faltam = [...new Set(lista.filter((w) => w.en && w.pt === w.en).map((w) => w.en))];
  if (faltam.length) {
    const t = await traduzir(faltam).catch(() => ({}));
    for (const w of lista) if (w.pt === w.en && t[w.en]) w.pt = t[w.en];
  }
  for (const w of lista) w.ptOk = w.pt !== w.en || !w.en;
  return lista;
}

// Muda os tons de um pinyin para criar opções erradas parecidas
const MARCAS = { a: 'aāáǎà', e: 'eēéěè', i: 'iīíǐì', o: 'oōóǒò', u: 'uūúǔù', ü: 'üǖǘǚǜ' };
const BASE = {};
for (const [v, s] of Object.entries(MARCAS)) [...s].forEach((c, t) => (BASE[c] = [v, t]));
function outroTom(p) {
  return [...p]
    .map((c) => {
      if (!BASE[c] || BASE[c][1] === 0) return c;
      const [v, t] = BASE[c];
      const novo = 1 + ((t + Math.floor(Math.random() * 3)) % 4);
      return MARCAS[v][novo];
    })
    .join('');
}

const TIPOS = ['significado', 'ouvir', 'inverso', 'pinyin'];

// Transforma palavras em perguntas; as opções erradas vêm da mesma lista ou do mesmo nível do HSK
export async function perguntas(lista, n = 10, { tipos = TIPOS, nivel = null } = {}) {
  const alvo = baralhar(lista).slice(0, n);
  const extra = baralhar(palavras.filter((w) => w.l === (palavraHsk.get(alvo[0]?.h)?.l ?? 1)).slice(0, 400)).slice(0, 40).map((w) => palavra(w.s, w.p));
  const fonte = await emPortugues([...alvo, ...baralhar(lista).slice(0, 30), ...extra]);
  return alvo.map((w, i) => {
    const tipo = tipos[i % tipos.length];
    const vistos = new Set([w.h]);
    const sigs = new Set([w.pt.toLowerCase()]);
    const erradas = [];
    for (const x of baralhar(fonte)) {
      if (erradas.length === 3) break;
      // as opções erradas têm de estar na mesma língua que a certa
      if (vistos.has(x.h) || !x.pt || sigs.has(x.pt.toLowerCase()) || x.ptOk !== w.ptOk) continue;
      vistos.add(x.h);
      sigs.add(x.pt.toLowerCase());
      erradas.push(x);
    }
    let opcoes;
    if (tipo === 'significado') opcoes = [w.pt, ...erradas.map((x) => x.pt)];
    else if (tipo === 'pinyin') {
      const set = new Set([w.p]);
      for (let k = 0; k < 12 && set.size < 4; k++) set.add(outroTom(w.p));
      for (const x of erradas) if (set.size < 4) set.add(x.p);
      opcoes = [...set];
    } else opcoes = [w.h, ...erradas.map((x) => x.h)];
    const certaTexto = opcoes[0];
    opcoes = baralhar(opcoes);
    return { tipo, h: w.h, p: w.p, pt: w.pt, opcoes, certa: opcoes.indexOf(certaTexto), nivel };
  });
}

// ---------- As fontes de palavras de cada teste ----------
const doHsk = (n) => palavras.filter((w) => w.l === n).map((w) => palavra(w.s, w.p));
const daLicao = (id) => LICOES.get(id)?.licao.itens.map(([h, p, pt]) => palavra(h, p, pt)) ?? [];
const aprendidas = () => Object.entries(progresso.obter().srs).map(([h, c]) => palavra(h, c.p, c.pt));

export const ANOS = NIVEIS.flatMap((n) => n.anos.map((a) => ({ id: a.id, nivel: n.nome, titulo: a.titulo, licoes: a.licoes.map((l) => l.id) })));

export async function gerar(tipo, id) {
  if (tipo === 'rapido') {
    const ap = aprendidas();
    const lista = ap.length >= 4 ? ap : doHsk(1);
    return { titulo: 'Teste rápido', perguntas: await perguntas(lista, 10) };
  }
  if (tipo === 'hsk') {
    const n = Math.min(6, Math.max(1, Number(id) || 1));
    return { titulo: `Simulado HSK ${n}`, perguntas: await perguntas(doHsk(n), 20) };
  }
  if (tipo === 'ano') {
    const ano = ANOS.find((a) => a.id === id);
    if (!ano) return null;
    return { titulo: `Teste do ${ano.titulo.split(' · ')[0]} · ${ano.nivel}`, perguntas: await perguntas(ano.licoes.flatMap(daLicao), 15) };
  }
  if (tipo === 'licao') {
    const l = LICOES.get(id);
    if (!l) return null;
    return { titulo: `Teste · ${l.licao.titulo}`, perguntas: await perguntas(daLicao(id), 10) };
  }
  if (tipo === 'nivel') {
    // 5 perguntas de cada nível do HSK, do 1 ao 6; o browser pára quando um nível corre mal
    const todas = (await Promise.all([1, 2, 3, 4, 5, 6].map((n) => perguntas(doHsk(n), 5, { tipos: ['significado', 'inverso'], nivel: n })))).flat();
    return { titulo: 'Teste de nível', perguntas: todas };
  }
  if (tipo === 'revisao') {
    const cartoes = progresso.revisoes(20).map((c) => palavra(c.h, c.p, c.pt));
    return { titulo: 'Revisão em escolha múltipla', perguntas: cartoes.length ? await perguntas(cartoes, cartoes.length) : [] };
  }
  if (tipo === 'ontem') {
    const m = materiaAnterior();
    if (!m) return { titulo: 'A matéria de ontem', perguntas: [] };
    const lista = m.palavras.map((w) => palavra(w.h, w.p, w.pt ?? undefined));
    return { titulo: 'Recordar a matéria anterior', perguntas: await perguntas(lista, Math.min(12, lista.length)) };
  }
  if (tipo === 'ouvido') {
    const ap = aprendidas();
    return { titulo: 'Treino de ouvido', perguntas: await perguntas(ap.length >= 4 ? ap : doHsk(1), 12, { tipos: ['ouvir'] }) };
  }
  return null;
}

// ---------- A matéria do último dia de estudo (antes de hoje) ----------
const diaDe = (iso) => iso?.slice(0, 10);
export function materiaAnterior() {
  const p = progresso.obter();
  const hoje = new Date().toISOString().slice(0, 10);
  const antes = Object.entries(p.licoes).filter(([id, l]) => LICOES.has(id) && diaDe(l.data) && diaDe(l.data) < hoje);
  if (!antes.length) return null;
  const dia = antes.map(([, l]) => diaDe(l.data)).sort().at(-1);
  const ids = antes.filter(([, l]) => diaDe(l.data) === dia).map(([id]) => id);
  const palavrasDoDia = ids.flatMap((id) => LICOES.get(id).licao.itens.map(([h, py, pt]) => ({ h, p: py ?? palavraHsk.get(h)?.p ?? '', pt: pt ?? p.srs[h]?.pt ?? null })));
  // o teste de hoje sobre esta matéria, se já foi feito
  const teste = p.testes.find((t) => t.tipo === 'ontem' && diaDe(t.data) === hoje) ?? null;
  // se o teste correu mal, ou a lição teve nota baixa, sugere repetir antes de avançar
  const fraca = ids.find((id) => p.licoes[id].nota < 70);
  // com o teste de hoje feito, é ele que decide; sem teste, decide a nota da lição
  const repetir = teste ? (teste.nota < 60 ? ids[0] : null) : (fraca ?? null);
  return {
    dia,
    licoes: ids.map((id) => ({ id, titulo: LICOES.get(id).licao.titulo, nota: p.licoes[id].nota })),
    palavras: palavrasDoDia,
    teste,
    repetir: repetir ? { id: repetir, titulo: LICOES.get(repetir).licao.titulo } : null,
  };
}
