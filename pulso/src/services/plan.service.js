import { randomUUID } from 'node:crypto';
import { CATALOGO, MATERIAL, MATERIAL_BASE, PADROES, bySlug } from '../data/catalogo.js';
import { CONDICAO, DIAS, OBJETIVOS } from '../config/site.js';
import { addDays, daysBetween, mondayOf, todayISO } from '../utils/dates.js';
import { HttpError } from '../utils/httpError.js';

// Ordem dos padrões em cada treino, por objetivo. Cada objetivo tem dois moldes que alternam
// entre os dias para o corpo não fazer sempre o mesmo.
const MOLDES = {
  forca: [
    ['pernas', 'empurrar', 'puxar', 'anca', 'core', 'pernas', 'empurrar'],
    ['anca', 'puxar', 'pernas', 'empurrar', 'core', 'anca', 'puxar'],
  ],
  'perder-peso': [
    ['cardio', 'pernas', 'empurrar', 'cardio', 'anca', 'puxar', 'core'],
    ['cardio', 'anca', 'puxar', 'cardio', 'pernas', 'empurrar', 'core'],
  ],
  resistencia: [
    ['cardio', 'pernas', 'empurrar', 'cardio', 'core', 'anca', 'cardio'],
    ['cardio', 'anca', 'puxar', 'cardio', 'pernas', 'core', 'cardio'],
  ],
  mobilidade: [
    ['mobilidade', 'anca', 'core', 'mobilidade', 'pernas', 'puxar', 'mobilidade'],
    ['mobilidade', 'core', 'pernas', 'mobilidade', 'anca', 'empurrar', 'mobilidade'],
  ],
  geral: [
    ['pernas', 'empurrar', 'anca', 'puxar', 'core', 'cardio', 'pernas'],
    ['anca', 'puxar', 'pernas', 'empurrar', 'cardio', 'core', 'anca'],
  ],
};

// Quando não há nenhum exercício para um padrão (ex.: puxar sem material), usa outro parecido
const RECURSO = { puxar: 'anca', empurrar: 'core', cardio: 'pernas', mobilidade: 'core', pernas: 'anca', anca: 'core', core: 'mobilidade' };

const PRINCIPAIS = { 15: 3, 20: 4, 30: 5, 45: 7 };
const SERIES = { leve: 2, moderado: 3, intenso: 4 };
const REPS = { forca: 10, 'perder-peso': 12, resistencia: 15, mobilidade: 10, geral: 12 };
const SEGUNDOS = { forca: 30, 'perder-peso': 30, resistencia: 40, mobilidade: 40, geral: 30 };
const DESCANSO = { forca: 75, 'perder-peso': 40, resistencia: 40, mobilidade: 30, geral: 50 };

const LETRAS = 'ABCDEFG';

export const materiaisDe = (perfil) => new Set([...MATERIAL_BASE, ...(perfil.material ?? [])]);

// O impacto (saltos) sai do plano por pedido, por causa dos joelhos ou quando o peso pode pesar nas articulações
export function semImpacto(perfil) {
  const imc = perfil.altura ? perfil.peso / (perfil.altura / 100) ** 2 : null;
  return perfil.limitacoes.includes('sem-saltos') || perfil.limitacoes.includes('joelho') || (imc !== null && imc >= 30) || perfil.peso >= 110;
}

// Pode entrar no plano desta pessoa? Com uma limitação, só as versões mais suaves de exercícios que a carregam.
export function permitido(ex, perfil) {
  const nivel = CONDICAO[perfil.condicao].nivel;
  if (ex.nivel > nivel) return false;
  if (ex.impacto && semImpacto(perfil)) return false;
  if (ex.carga.some((c) => perfil.limitacoes.includes(c)) && ex.nivel > 1) return false;
  return true;
}

export const temMaterial = (ex, materiais) => ex.material.some((m) => materiais.has(m));

function pontuacao(ex, perfil) {
  const nivel = CONDICAO[perfil.condicao].nivel;
  const proprio = ex.material.some((m) => perfil.material.includes(m) && !MATERIAL_BASE.includes(m) && m !== 'corpo');
  let p = 0;
  if (proprio) p += 3; // aproveita o material que a pessoa disse ter
  if (ex.nivel === nivel) p += 2;
  else if (ex.nivel === nivel - 1) p += 1;
  if (perfil.esforco === 'leve' && ex.esforco === 3) p -= 2;
  if (perfil.esforco === 'intenso' && ex.esforco >= 2) p += 1;
  if (ex.carga.some((c) => perfil.limitacoes.includes(c))) p -= 1;
  if (ex.acessorio) p -= 1;
  return p;
}

export function candidatos(padrao, perfil) {
  const materiais = materiaisDe(perfil);
  return CATALOGO.filter((ex) => ex.padrao === padrao && temMaterial(ex, materiais) && permitido(ex, perfil)).sort(
    (a, b) => pontuacao(b, perfil) - pontuacao(a, perfil) || a.slug.localeCompare(b.slug),
  );
}

function dose(ex, perfil, bloco) {
  const nivel = CONDICAO[perfil.condicao].nivel;
  if (bloco !== 'principal') return { series: 1, alvo: bloco === 'aquecimento' ? 40 : 30, unidade: 's', descanso: 0, passo: 0 };
  const series = perfil.objetivo === 'mobilidade' ? 2 : Math.min(SERIES[perfil.esforco], nivel === 1 ? 3 : 4);
  const descanso = DESCANSO[perfil.objetivo] + (perfil.esforco === 'leve' ? 15 : 0);
  if (ex.unidade === 's') {
    return { series, alvo: Math.max(20, SEGUNDOS[perfil.objetivo] - (nivel === 1 ? 10 : 0)), unidade: 's', descanso, passo: 5 };
  }
  const reps = Math.max(6, REPS[perfil.objetivo] - (nivel === 1 ? 2 : 0) - (ex.esforco === 3 ? 4 : 0));
  return { series, alvo: reps, unidade: 'reps', descanso, passo: perfil.objetivo === 'forca' ? 1 : 2 };
}

const item = (ex, perfil, bloco) => ({ id: randomUUID().slice(0, 8), slug: ex.slug, ...dose(ex, perfil, bloco) });

function escolher(padrao, perfil, offset, usados, { recurso = true, filtro = () => true, principal = false } = {}) {
  const de = (p) => {
    const l = candidatos(p, perfil).filter((ex) => !usados.has(ex.slug) && filtro(ex));
    // Exercícios de apoio só como principais quando não há outro
    const fortes = principal ? l.filter((ex) => !ex.acessorio) : l;
    return fortes.length ? fortes : l;
  };
  let lista = de(padrao);
  let tentativa = padrao;
  for (let i = 0; recurso && !lista.length && i < 4; i++) {
    tentativa = RECURSO[tentativa];
    lista = de(tentativa);
  }
  if (!lista.length) return null;
  // Roda entre os três melhores para os dias não serem iguais
  return lista[offset % Math.min(lista.length, 3)];
}

function montarDia(perfil, indice, diaSemana) {
  const moldes = MOLDES[perfil.objetivo];
  const molde = moldes[indice % moldes.length];
  const n = PRINCIPAIS[perfil.minutos];
  const usados = new Set();
  const principal = [];
  const contagem = {};
  for (let i = 0; principal.length < n && i < n * 2; i++) {
    const padrao = molde[i % molde.length];
    contagem[padrao] = (contagem[padrao] ?? 0) + 1;
    const ex = escolher(padrao, perfil, indice + contagem[padrao] - 1, usados, { principal: true });
    if (!ex) continue;
    usados.add(ex.slug);
    principal.push(item(ex, perfil, 'principal'));
  }
  const leve = { filtro: (ex) => ex.esforco === 1 && !ex.impacto, recurso: false };
  const aquecer = [escolher('cardio', perfil, indice, usados, leve), escolher('mobilidade', perfil, indice, usados, leve)].filter(Boolean);
  aquecer.forEach((ex) => usados.add(ex.slug));
  const primeiro = escolher('mobilidade', perfil, indice + 1, usados, { recurso: false });
  if (primeiro) usados.add(primeiro.slug);
  const alongar = [primeiro, escolher('mobilidade', perfil, indice + 2, usados, { recurso: false })].filter(Boolean);
  const unicos = [...new Map(alongar.map((e) => [e.slug, e])).values()];
  return {
    id: randomUUID().slice(0, 8),
    diaSemana,
    titulo: `Treino ${LETRAS[indice] ?? indice + 1}`,
    blocos: {
      aquecimento: aquecer.map((ex) => item(ex, perfil, 'aquecimento')),
      principal,
      alongar: unicos.map((ex) => item(ex, perfil, 'alongar')),
    },
  };
}

export function gerarPlano(perfil, { hoje = todayISO() } = {}) {
  const dias = [...new Set(perfil.dias)].sort((a, b) => a - b);
  const plano = {
    nome: `${OBJETIVOS[perfil.objetivo].nome} em casa`,
    inicio: hoje,
    semanas: perfil.semanas,
    hora: perfil.hora ?? '18:30',
    perfil: { ...perfil, dias },
    dias: dias.map((d, i) => montarDia(perfil, i, d)),
    notas: notasDoPlano(perfil),
  };
  return plano;
}

export function notasDoPlano(perfil) {
  const notas = [];
  if (semImpacto(perfil)) notas.push('Sem saltos: o cardio é feito com marcha e movimentos sem impacto.');
  for (const l of perfil.limitacoes) {
    if (l === 'joelho') notas.push('Joelhos: só versões suaves de agachamentos e afundos, sempre sem dor.');
    if (l === 'ombro') notas.push('Ombros: nada por cima da cabeça com carga; flexões só inclinadas.');
    if (l === 'costas') notas.push('Costas: sem peso morto pesado; muito core e ponte de glúteos.');
    if (l === 'punho') notas.push('Pulsos: menos apoios nas mãos; podes fazer as pranchas nos antebraços.');
  }
  notas.push('Se sentires dor (não cansaço), para e troca o exercício. Isto não substitui um médico ou fisioterapeuta.');
  return notas;
}

// ---------- calendário do plano ----------

export const semanaDe = (plano, data) => Math.floor(daysBetween(mondayOf(plano.inicio), data) / 7) + 1;
export const fimDe = (plano) => addDays(mondayOf(plano.inicio), plano.semanas * 7 - 1);

// Mudar um treino de dia só vale daí para a frente: o horário antigo fica guardado
// para as semanas que já passaram (senão os treinos feitos apareciam como falhados).
const mapaDias = (dias) => Object.fromEntries(dias.map((d) => [d.id, d.diaSemana]));

function horarioEm(plano, data) {
  const atual = mapaDias(plano.dias);
  const antigo = (plano.horario ?? []).find((h) => data < h.ate);
  if (!antigo) return atual;
  // Dias criados depois da mudança não existiam antes; dias apagados já não contam
  return Object.fromEntries(Object.keys(atual).map((id) => [id, antigo.dias[id] ?? atual[id]]));
}

export function sessoes(plano) {
  const lista = [];
  const segunda = mondayOf(plano.inicio);
  for (let s = 1; s <= plano.semanas; s++) {
    // Na semana em que um treino muda de dia, não aparece duas vezes
    const nestaSemana = new Set();
    for (let d = 1; d <= 7; d++) {
      const data = addDays(segunda, (s - 1) * 7 + d - 1);
      if (data < plano.inicio) continue;
      const mapa = horarioEm(plano, data);
      const diaId = Object.keys(mapa).find((id) => mapa[id] === d);
      if (!diaId || nestaSemana.has(diaId)) continue;
      nestaSemana.add(diaId);
      lista.push({ data, semana: s, diaId });
    }
  }
  return lista;
}

export const alvoNaSemana = (item, semana) => item.alvo + Math.max(0, semana - 1) * (item.passo ?? 0);

export function minutosDoDia(dia) {
  let s = 0;
  for (const [bloco, itens] of Object.entries(dia.blocos)) {
    for (const it of itens) {
      const trabalho = it.unidade === 's' ? it.alvo : it.alvo * 3;
      s += it.series * trabalho + (bloco === 'principal' ? (it.series - 1) * it.descanso + 30 : 10);
    }
  }
  return Math.max(5, Math.round(s / 60));
}

// O dia do plano para uma data, com as metas dessa semana já calculadas
export function treinoDoDia(plano, data) {
  const sessao = sessoes(plano).find((s) => s.data === data);
  if (!sessao) return null;
  const dia = plano.dias.find((d) => d.id === sessao.diaId);
  return { ...sessao, dia, minutos: minutosDoDia(dia) };
}

export function proximaSessao(plano, data) {
  return sessoes(plano).find((s) => s.data >= data) ?? null;
}

// ---------- personalizar ----------

export function encontrarItem(plano, diaId, itemId) {
  const dia = plano.dias.find((d) => d.id === diaId);
  if (!dia) throw new HttpError(404, 'Dia do plano não encontrado');
  for (const [bloco, itens] of Object.entries(dia.blocos)) {
    const i = itens.findIndex((it) => it.id === itemId);
    if (i >= 0) return { dia, bloco, itens, i, item: itens[i] };
  }
  throw new HttpError(404, 'Exercício não encontrado neste dia');
}

// Alternativas para um exercício: o mesmo padrão; as que pedem material que a pessoa não tem vêm marcadas
export function alternativas(plano, slug) {
  const ex = bySlug.get(slug);
  if (!ex) return [];
  const materiais = materiaisDe(plano.perfil);
  // Acessórios (gémeos, passos laterais) só substituem outros acessórios
  return CATALOGO.filter((o) => o.padrao === ex.padrao && o.slug !== slug && Boolean(o.acessorio) === Boolean(ex.acessorio))
    .map((o) => ({
      slug: o.slug,
      nome: o.nome,
      material: o.material.map((m) => MATERIAL[m]),
      temMaterial: temMaterial(o, materiais),
      adequado: permitido(o, plano.perfil),
      nivel: o.nivel,
    }))
    .sort((a, b) => b.temMaterial - a.temMaterial || b.adequado - a.adequado || Math.abs(a.nivel - ex.nivel) - Math.abs(b.nivel - ex.nivel) || a.nivel - b.nivel);
}

export function trocarExercicio(plano, diaId, itemId, slug) {
  const ex = bySlug.get(slug);
  if (!ex) throw new HttpError(400, 'Esse exercício não existe');
  const { bloco, itens, i, item } = encontrarItem(plano, diaId, itemId);
  const atual = bySlug.get(item.slug);
  if (bloco === 'principal' && atual && atual.padrao !== ex.padrao) throw new HttpError(400, `Troca por outro exercício de ${PADROES[atual.padrao].toLowerCase()}`);
  // Mantém séries e descanso; a meta muda se a unidade mudar (repetições ↔ segundos)
  const nova = ex.unidade === item.unidade ? { alvo: item.alvo, passo: item.passo } : bloco === 'principal' ? dose(ex, plano.perfil, 'principal') : {};
  itens[i] = { ...item, slug, alvo: nova.alvo ?? item.alvo, unidade: bloco === 'principal' ? ex.unidade : item.unidade, passo: nova.passo ?? item.passo };
  return itens[i];
}

export function ajustarItem(plano, diaId, itemId, { series, alvo, descanso }) {
  const { itens, i, item } = encontrarItem(plano, diaId, itemId);
  if (alvo !== undefined && item.unidade === 's' && (alvo < 5 || alvo > 300)) throw new HttpError(400, 'Entre 5 e 300 segundos');
  if (alvo !== undefined && item.unidade === 'reps' && alvo > 100) throw new HttpError(400, 'No máximo 100 repetições');
  itens[i] = { ...item, ...(series !== undefined && { series }), ...(alvo !== undefined && { alvo }), ...(descanso !== undefined && { descanso }) };
  return itens[i];
}

export function removerItem(plano, diaId, itemId) {
  const { itens, i, bloco } = encontrarItem(plano, diaId, itemId);
  if (bloco === 'principal' && itens.length <= 2) throw new HttpError(400, 'Um treino precisa de pelo menos dois exercícios');
  itens.splice(i, 1);
}

export function adicionarItem(plano, diaId, slug) {
  const ex = bySlug.get(slug);
  if (!ex) throw new HttpError(400, 'Esse exercício não existe');
  const dia = plano.dias.find((d) => d.id === diaId);
  if (!dia) throw new HttpError(404, 'Dia do plano não encontrado');
  if (dia.blocos.principal.length >= 10) throw new HttpError(400, 'No máximo 10 exercícios por treino');
  if (dia.blocos.principal.some((it) => it.slug === slug)) throw new HttpError(409, 'Esse exercício já está neste treino');
  const novo = item(ex, plano.perfil, 'principal');
  dia.blocos.principal.push(novo);
  return novo;
}

export function mudarDia(plano, diaId, diaSemana, hoje = todayISO()) {
  const dia = plano.dias.find((d) => d.id === diaId);
  if (!dia) throw new HttpError(404, 'Dia do plano não encontrado');
  if (plano.dias.some((d) => d.id !== diaId && d.diaSemana === diaSemana)) throw new HttpError(409, `Já tens um treino à ${DIAS[diaSemana].toLowerCase()}`);
  if (dia.diaSemana === diaSemana) return;
  // Guarda o horário que valia até hoje (exclusive), antes de mudar
  if (hoje > plano.inicio) {
    const horario = (plano.horario ?? []).filter((h) => h.ate < hoje);
    horario.push({ ate: hoje, dias: { ...mapaDias(plano.dias), ...Object.fromEntries((plano.horario ?? []).filter((h) => h.ate >= hoje).flatMap((h) => Object.entries(h.dias))) } });
    plano.horario = horario.sort((a, b) => a.ate.localeCompare(b.ate));
  }
  dia.diaSemana = diaSemana;
  plano.dias.sort((a, b) => a.diaSemana - b.diaSemana);
  plano.perfil.dias = plano.dias.map((d) => d.diaSemana);
}

// Mudou o material que tem em casa: troca só os exercícios que deixaram de ser possíveis
export function mudarMaterial(plano, material) {
  plano.perfil.material = material;
  const materiais = materiaisDe(plano.perfil);
  const trocas = [];
  for (const dia of plano.dias) {
    for (const [bloco, itens] of Object.entries(dia.blocos)) {
      itens.forEach((it, i) => {
        const ex = bySlug.get(it.slug);
        if (!ex || temMaterial(ex, materiais)) return;
        const usados = new Set(itens.map((x) => x.slug));
        const novo = escolher(ex.padrao, plano.perfil, 0, usados);
        if (!novo) return;
        itens[i] = { ...it, slug: novo.slug, ...(bloco === 'principal' && novo.unidade !== it.unidade ? dose(novo, plano.perfil, 'principal') : {}), unidade: bloco === 'principal' ? novo.unidade : it.unidade };
        trocas.push({ dia: dia.titulo, de: ex.nome, para: novo.nome });
      });
    }
  }
  return trocas;
}

// ---------- progresso ----------

const somaReps = (registo) => registo.itens.reduce((t, it) => t + it.series.reduce((s, v) => s + (it.unidade === 'reps' ? v : 0), 0), 0);
const somaSegundos = (registo) => registo.itens.reduce((t, it) => t + it.series.reduce((s, v) => s + (it.unidade === 's' ? v : 0), 0), 0);

export function progresso(plano, registos, hoje = todayISO()) {
  const lista = sessoes(plano);
  const porData = new Map(registos.map((r) => [r.data, r]));
  const semanas = [];
  for (let s = 1; s <= plano.semanas; s++) {
    const daSemana = lista.filter((x) => x.semana === s);
    const feitos = registos.filter((r) => r.semana === s);
    const esforcos = feitos.map((r) => r.esforco).filter(Boolean);
    semanas.push({
      semana: s,
      inicio: addDays(mondayOf(plano.inicio), (s - 1) * 7),
      planeadas: daSemana.length,
      passadas: daSemana.filter((x) => x.data <= hoje).length,
      feitas: feitos.length,
      reps: feitos.reduce((t, r) => t + somaReps(r), 0),
      segundos: feitos.reduce((t, r) => t + somaSegundos(r), 0),
      minutos: feitos.reduce((t, r) => t + (r.duracao ?? 0), 0),
      esforco: esforcos.length ? Math.round((esforcos.reduce((a, b) => a + b, 0) / esforcos.length) * 10) / 10 : null,
    });
  }

  // Melhor série de cada exercício, sessão a sessão (para o gráfico por exercício)
  const exercicios = {};
  for (const r of [...registos].sort((a, b) => a.data.localeCompare(b.data))) {
    for (const it of r.itens) {
      if (!it.series.length) continue;
      (exercicios[it.slug] ??= { slug: it.slug, nome: bySlug.get(it.slug)?.nome ?? it.slug, unidade: it.unidade, pontos: [] }).pontos.push({ data: r.data, melhor: Math.max(...it.series) });
    }
  }

  const passadas = lista.filter((x) => x.data <= hoje);
  const feitas = passadas.filter((x) => porData.has(x.data)).length;
  let seguidas = 0;
  for (const x of [...passadas].reverse()) {
    if (x.data === hoje && !porData.has(x.data)) continue;
    if (!porData.has(x.data)) break;
    seguidas++;
  }

  return {
    semanaAtual: Math.min(plano.semanas, Math.max(1, semanaDe(plano, hoje))),
    total: { planeadas: lista.length, passadas: passadas.length, feitas, seguidas, reps: registos.reduce((t, r) => t + somaReps(r), 0), minutos: registos.reduce((t, r) => t + (r.duracao ?? 0), 0) },
    semanas,
    exercicios: Object.values(exercicios).filter((e) => e.pontos.length >= 2).sort((a, b) => b.pontos.length - a.pontos.length),
    historico: [...registos].sort((a, b) => b.data.localeCompare(a.data)).slice(0, 12),
  };
}
