// Confere um ficheiro exportado pelo Pulso antes de o aceitar: só passa o que o site sabe usar
import { randomUUID } from 'node:crypto';
import { CONDICAO, DOR, ESFORCO, FOCO, IDADE, LIMITACOES, MINUTOS, OBJETIVOS, SAUDE, SENSACAO } from '../config/site.js';
import { MATERIAL, bySlug } from '../data/catalogo.js';
import { HttpError } from '../utils/httpError.js';
import { sessoes } from './plan.service.js';

const falha = (msg) => {
  throw new HttpError(400, `O ficheiro não é válido: ${msg}`);
};
const iso = (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));
const inteiro = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;
const texto = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');

function item(it) {
  if (!it || !bySlug.has(it.slug)) falha('exercício desconhecido');
  if (!['reps', 's'].includes(it.unidade)) falha('unidade inválida');
  if (!inteiro(it.series, 1, 8) || !inteiro(it.alvo, 1, 300) || !inteiro(it.descanso ?? 0, 0, 300) || !inteiro(it.passo ?? 0, 0, 10)) falha('séries ou metas fora dos limites');
  return { id: typeof it.id === 'string' && it.id.length <= 40 ? it.id : randomUUID().slice(0, 8), slug: it.slug, unidade: it.unidade, series: it.series, alvo: it.alvo, descanso: it.descanso ?? 0, passo: it.passo ?? 0 };
}

export function importar({ plano, registos }) {
  const p = plano ?? {};
  const pf = p.perfil ?? {};
  if (!iso(p.inicio)) falha('data de início');
  if (![4, 6, 8].includes(p.semanas)) falha('número de semanas');
  if (!Array.isArray(p.dias) || p.dias.length < 1 || p.dias.length > 6) falha('dias do plano');
  if (!CONDICAO[pf.condicao] || !ESFORCO[pf.esforco] || !OBJETIVOS[pf.objetivo] || !MINUTOS.includes(pf.minutos)) falha('perfil');
  if (typeof pf.peso !== 'number' || pf.peso < 30 || pf.peso > 250) falha('peso');
  const perfil = {
    peso: pf.peso,
    ...(inteiro(pf.altura, 120, 230) && { altura: pf.altura }),
    ...(inteiro(pf.idade, IDADE.min, IDADE.max) && { idade: pf.idade }),
    condicao: pf.condicao,
    esforco: pf.esforco,
    objetivo: pf.objetivo,
    minutos: pf.minutos,
    semanas: p.semanas,
    hora: /^([01]\d|2[0-3]):[0-5]\d$/.test(pf.hora) ? pf.hora : '18:30',
    limitacoes: (Array.isArray(pf.limitacoes) ? pf.limitacoes : []).filter((l) => LIMITACOES[l]),
    material: (Array.isArray(pf.material) ? pf.material : []).filter((m) => MATERIAL[m]),
    saude: [...new Set((Array.isArray(pf.saude) ? pf.saude : []).filter((k) => SAUDE[k]))],
    foco: [...new Set((Array.isArray(pf.foco) ? pf.foco : []).filter((k) => FOCO[k]))].slice(0, 3),
  };
  const vistos = new Set();
  const dias = p.dias.map((d) => {
    if (!inteiro(d?.diaSemana, 1, 7) || vistos.has(d.diaSemana)) falha('dia da semana repetido ou inválido');
    vistos.add(d.diaSemana);
    const b = d.blocos ?? {};
    for (const k of ['aquecimento', 'principal', 'alongar']) if (!Array.isArray(b[k]) || b[k].length > 12) falha('blocos do treino');
    if (b.principal.length < 1) falha('treino sem exercícios');
    return { id: typeof d.id === 'string' && d.id.length <= 40 ? d.id : randomUUID().slice(0, 8), diaSemana: d.diaSemana, titulo: texto(d.titulo, 40) || 'Treino', blocos: { aquecimento: b.aquecimento.map(item), principal: b.principal.map(item), alongar: b.alongar.map(item) } };
  });
  perfil.dias = dias.map((d) => d.diaSemana);
  // Horários antigos (de quando um treino mudou de dia): só ids de dias que existem
  const ids = new Set(dias.map((d) => d.id));
  const horario = (Array.isArray(p.horario) ? p.horario : [])
    .slice(0, 50)
    .filter((h) => iso(h?.ate) && h.dias && typeof h.dias === 'object')
    .map((h) => ({ ate: h.ate, dias: Object.fromEntries(Object.entries(h.dias).filter(([id, d]) => ids.has(id) && inteiro(d, 1, 7))) }))
    .sort((a, b) => a.ate.localeCompare(b.ate));
  const limpo = { nome: texto(p.nome, 60) || 'Plano importado', inicio: p.inicio, semanas: p.semanas, hora: perfil.hora, perfil, dias, horario, notas: (Array.isArray(p.notas) ? p.notas : []).slice(0, 14).map((n) => texto(n, 300)), alerta: texto(p.alerta, 300) || null };

  const validas = new Map(sessoes(limpo).map((s) => [s.data, s]));
  const regs = (registos ?? [])
    .filter((r) => r && validas.has(r.data) && Array.isArray(r.itens))
    .map((r) => ({
      data: r.data,
      diaId: validas.get(r.data).diaId,
      semana: validas.get(r.data).semana,
      itens: r.itens
        .filter((it) => bySlug.has(it?.slug) && Array.isArray(it.series))
        .slice(0, 15)
        .map((it) => ({ itemId: texto(it.itemId, 40), slug: it.slug, unidade: it.unidade === 's' ? 's' : 'reps', series: it.series.filter((v) => inteiro(v, 1, 500)).slice(0, 8) })),
      esforco: inteiro(r.esforco, 1, 10) ? r.esforco : null,
      sensacao: SENSACAO[r.sensacao] ? r.sensacao : null,
      dor: DOR[r.dor] ? r.dor : null,
      notas: texto(r.notas, 400),
      duracao: inteiro(r.duracao, 1, 240) ? r.duracao : null,
    }));
  return { plano: limpo, registos: regs };
}
