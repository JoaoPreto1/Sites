import { randomUUID } from 'node:crypto';
import { CATALOGO, FACIL, MATERIAL, MATERIAL_BASE, PADROES, bySlug } from '../data/catalogo.js';
import { CONDICAO, DIAS, FOCO, OBJETIVOS, SAUDE } from '../config/site.js';
import { addDays, daysBetween, mondayOf, todayISO } from '../utils/dates.js';
import { HttpError } from '../utils/httpError.js';

// Ordem dos padrões em cada treino, por objetivo. Cada objetivo tem dois moldes que alternam
// entre os dias para o corpo não fazer sempre o mesmo.
const MOLDES = {
  // Hipertrofia: só força, todos os grupos em cada treino (2 vezes por semana por músculo é melhor do que 1)
  massa: [
    ['pernas', 'empurrar', 'puxar', 'anca', 'empurrar', 'puxar', 'core'],
    ['anca', 'puxar', 'empurrar', 'pernas', 'puxar', 'empurrar', 'core'],
  ],
  'ganhar-peso': [
    ['pernas', 'empurrar', 'puxar', 'anca', 'empurrar', 'puxar', 'pernas'],
    ['anca', 'puxar', 'empurrar', 'pernas', 'puxar', 'empurrar', 'anca'],
  ],
  postura: [
    ['puxar', 'core', 'anca', 'puxar', 'mobilidade', 'empurrar', 'core'],
    ['puxar', 'anca', 'core', 'puxar', 'pernas', 'mobilidade', 'core'],
  ],
  equilibrio: [
    ['pernas', 'anca', 'core', 'pernas', 'puxar', 'empurrar', 'anca'],
    ['anca', 'pernas', 'puxar', 'core', 'pernas', 'empurrar', 'core'],
  ],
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
// Repetições de partida: 8 a 12 para ganhar músculo (ACSM), mais para fôlego
const REPS = { massa: 10, 'ganhar-peso': 10, forca: 10, 'perder-peso': 12, resistencia: 15, postura: 12, mobilidade: 10, equilibrio: 10, geral: 12 };
const SEGUNDOS = { massa: 30, 'ganhar-peso': 30, forca: 30, 'perder-peso': 30, resistencia: 40, postura: 30, mobilidade: 40, equilibrio: 30, geral: 30 };
const DESCANSO = { massa: 90, 'ganhar-peso': 90, forca: 75, 'perder-peso': 40, resistencia: 40, postura: 45, mobilidade: 30, equilibrio: 45, geral: 50 };
const VOLUME = new Set(['massa', 'ganhar-peso']);

const LETRAS = 'ABCDEFG';

export const materiaisDe = (perfil) => new Set([...MATERIAL_BASE, ...(perfil.material ?? [])]);

const saude = (perfil) => perfil.saude ?? [];
// Respondeu sim a uma pergunta de saúde que pede o médico primeiro
export const cautela = (perfil) => saude(perfil).some((k) => SAUDE[k]?.cautela);
const senior = (perfil) => (perfil.idade ?? 0) >= 65;

// Nível dos exercícios que pode fazer: a forma física, travada pela saúde e pela idade
export function nivelDe(perfil) {
  let n = CONDICAO[perfil.condicao].nivel;
  if (cautela(perfil)) n = 1;
  if (senior(perfil) || saude(perfil).some((k) => ['gravidez', 'cirurgia', 'ossos'].includes(k))) n = Math.min(n, 2);
  return n;
}

// Esforço efetivo: com sinais de cautela fica leve; na gravidez e com 65+ no máximo moderado
export function esforcoDe(perfil) {
  if (cautela(perfil)) return 'leve';
  if (perfil.esforco === 'intenso' && (senior(perfil) || saude(perfil).includes('gravidez'))) return 'moderado';
  return perfil.esforco;
}

// O impacto (saltos) sai do plano por pedido, por causa dos joelhos, da saúde, da idade ou quando o peso pode pesar nas articulações
export function semImpacto(perfil) {
  const imc = perfil.altura ? perfil.peso / (perfil.altura / 100) ** 2 : null;
  return (
    perfil.limitacoes.includes('sem-saltos') ||
    perfil.limitacoes.includes('joelho') ||
    (imc !== null && imc >= 30) ||
    perfil.peso >= 110 ||
    senior(perfil) ||
    cautela(perfil) ||
    saude(perfil).some((k) => ['gravidez', 'cirurgia', 'ossos'].includes(k))
  );
}

// Pode entrar no plano desta pessoa? Com uma limitação, só as versões mais suaves de exercícios que a carregam.
export function permitido(ex, perfil) {
  const nivel = nivelDe(perfil);
  if (ex.nivel > nivel) return false;
  // Gravidez: nada deitado de costas ou de barriga para baixo
  if (ex.posicao && saude(perfil).includes('gravidez')) return false;
  if (ex.impacto && semImpacto(perfil)) return false;
  if (ex.carga.some((c) => perfil.limitacoes.includes(c)) && ex.nivel > 1) return false;
  return true;
}

export const temMaterial = (ex, materiais) => ex.material.some((m) => materiais.has(m));

// O que esta pessoa usa para fazer o exercício (ex.: "Garrafas de água"). Nada quando dá só com o corpo.
export function usaDe(slug, perfil) {
  const ex = bySlug.get(slug);
  if (!ex || ex.material.includes('corpo')) return null;
  const materiais = materiaisDe(perfil);
  const tem = ex.material.filter((m) => materiais.has(m) && m !== 'parede');
  return tem.length ? tem.map((m) => MATERIAL[m]).join(' ou ') : null;
}

function exigirMaterial(ex, perfil) {
  if (temMaterial(ex, materiaisDe(perfil))) return;
  const falta = ex.material.map((m) => MATERIAL[m].toLowerCase()).join(' ou ');
  throw new HttpError(400, `Para ${ex.nome} precisas de ${falta}. Se tens, junta-o em "Mudar o material".`);
}

function pontuacao(ex, perfil) {
  const nivel = nivelDe(perfil);
  const esforco = esforcoDe(perfil);
  const proprio = ex.material.some((m) => perfil.material.includes(m) && !MATERIAL_BASE.includes(m) && m !== 'corpo');
  let p = 0;
  if (proprio) p += 3; // aproveita o material que a pessoa disse ter
  if (ex.nivel === nivel) p += 2;
  else if (ex.nivel === nivel - 1) p += 1;
  if (esforco === 'leve' && ex.esforco === 3) p -= 2;
  if (esforco === 'intenso' && ex.esforco >= 2) p += 1;
  if (VOLUME.has(perfil.objetivo) && ex.unidade === 'reps') p += 1; // para ganhar músculo, repetições contam mais do que segurar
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
  const nivel = nivelDe(perfil);
  const esforco = esforcoDe(perfil);
  if (bloco !== 'principal') return { series: 1, alvo: bloco === 'aquecimento' ? 45 : 30, unidade: 's', descanso: 0, passo: 0 };
  // Para ganhar músculo, pelo menos 3 séries (cerca de 10 séries por músculo por semana com 3 treinos)
  const base = VOLUME.has(perfil.objetivo) ? Math.max(3, SERIES[esforco]) : SERIES[esforco];
  const series = perfil.objetivo === 'mobilidade' || cautela(perfil) ? 2 : Math.min(base, nivel === 1 ? 3 : 4);
  const descanso = DESCANSO[perfil.objetivo] + (esforco === 'leve' ? 15 : 0);
  if (ex.unidade === 's') {
    return { series, alvo: Math.max(20, SEGUNDOS[perfil.objetivo] - (nivel === 1 ? 10 : 0)), unidade: 's', descanso, passo: 5 };
  }
  const reps = Math.max(VOLUME.has(perfil.objetivo) ? 8 : 6, REPS[perfil.objetivo] - (nivel === 1 ? 2 : 0) - (ex.esforco === 3 ? 4 : 0));
  return { series, alvo: reps, unidade: 'reps', descanso, passo: perfil.objetivo === 'forca' || VOLUME.has(perfil.objetivo) ? 1 : 2 };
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
  // As zonas escolhidas para dar mais atenção entram primeiro em todos os treinos
  const foco = (perfil.foco ?? []).map((k) => FOCO[k]?.padrao).filter(Boolean);
  const molde = [...foco, ...moldes[indice % moldes.length]];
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
  // Equilíbrio: entra sempre com 65 anos ou mais (OMS) e no objetivo de equilíbrio
  const eq = CATALOGO.find((ex) => ex.equilibrio);
  if ((perfil.objetivo === 'equilibrio' || senior(perfil)) && eq && !usados.has(eq.slug)) {
    if (principal.length >= n) usados.delete(principal.pop().slug);
    principal.splice(1, 0, item(eq, perfil, 'principal'));
    usados.add(eq.slug);
  }
  // Aquecimento: 1 cardio leve e mobilidade dinâmica (os aquecimentos com movimento reduzem lesões;
  // alongar parado antes não). Com 30 minutos ou mais, mais um exercício.
  const leve = { filtro: (ex) => ex.esforco === 1 && !ex.impacto && !ex.equilibrio, recurso: false };
  const dinamico = { filtro: (ex) => ex.dinamico && !ex.equilibrio, recurso: false };
  const aquecer = [escolher('cardio', perfil, indice, usados, leve)];
  for (let k = 0; k < (perfil.minutos >= 30 ? 3 : 2); k++) {
    const ex = escolher('mobilidade', perfil, indice + k, usados, dinamico);
    if (ex) usados.add(ex.slug);
    aquecer.push(ex);
  }
  aquecer.filter(Boolean).forEach((ex) => usados.add(ex.slug));
  // Alongar no fim: alongamentos parados
  const parado = { filtro: (ex) => !ex.dinamico && !ex.equilibrio, recurso: false };
  const primeiro = escolher('mobilidade', perfil, indice + 1, usados, parado);
  if (primeiro) usados.add(primeiro.slug);
  const alongar = [primeiro, escolher('mobilidade', perfil, indice + 2, usados, parado)].filter(Boolean);
  const unicos = [...new Map(alongar.map((e) => [e.slug, e])).values()];
  return {
    id: randomUUID().slice(0, 8),
    diaSemana,
    titulo: `Treino ${LETRAS[indice] ?? indice + 1}`,
    blocos: {
      aquecimento: aquecer.filter(Boolean).map((ex) => item(ex, perfil, 'aquecimento')),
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
  };
  plano.notas = notasDoPlano(perfil, plano);
  plano.alerta = cautela(perfil)
    ? 'Respondeste sim a uma pergunta de saúde. Antes de começares, mostra este plano ao teu médico. Até lá deixámo-lo leve e sem saltos.'
    : null;
  return plano;
}

// Séries por semana em cada padrão de movimento (para mostrar o volume a quem quer ganhar músculo)
export function seriesPorSemana(plano) {
  const total = {};
  for (const dia of plano.dias) for (const it of dia.blocos.principal) {
    const p = bySlug.get(it.slug)?.padrao;
    if (p) total[p] = (total[p] ?? 0) + it.series;
  }
  return total;
}

const consecutivos = (dias) => dias.some((d) => dias.includes((d % 7) + 1));

export function notasDoPlano(perfil, plano) {
  const notas = [];
  const g = Math.round(perfil.peso * 1.6);
  if ((perfil.objetivo === 'massa' || perfil.objetivo === 'ganhar-peso') && !cautela(perfil)) {
    const v = plano ? seriesPorSemana(plano) : {};
    const lista = ['pernas', 'anca', 'empurrar', 'puxar'].filter((p) => v[p]).map((p) => `${PADROES[p].toLowerCase()} ${v[p]}`);
    if (lista.length) notas.push(`Séries por semana: ${lista.join(', ')}. Para ganhar músculo, o que conta é chegar a cerca de 10 por grupo e ir subindo.`);
    notas.push('Em cada série, para quando sentires que só farias mais 1 a 3 repetições bem feitas. Não é preciso ir até à falha.');
    notas.push(`Proteína: cerca de 1,6 g por kg por dia ajuda o músculo a crescer (para ti, perto de ${g} g, repartidos pelas refeições).`);
  }
  if (perfil.objetivo === 'ganhar-peso' && cautela(perfil)) notas.push(`Proteína: cerca de 1,6 g por kg por dia ajuda o músculo a crescer (para ti, perto de ${g} g).`);
  if (perfil.objetivo === 'ganhar-peso') notas.push('Para ganhar peso é preciso comer um pouco mais do que gastas, todos os dias. Se tens pouco apetite ou perdeste peso sem querer, fala com um médico ou nutricionista.');
  if (perfil.objetivo === 'postura') notas.push('Postura: o plano reforça as costas e os ombros (puxar) e a barriga, e solta o peito. Levanta-te da cadeira a cada hora.');
  if (senior(perfil)) notas.push('Com 65 anos ou mais, a OMS recomenda treino de equilíbrio e força 3 ou mais dias por semana. Faz o equilíbrio perto de uma parede ou de uma cadeira.');
  else if (perfil.objetivo === 'equilibrio') notas.push('Equilíbrio: faz sempre perto de uma parede ou de uma cadeira firme, para te agarrares se precisares.');
  if (saude(perfil).includes('gravidez')) notas.push('Gravidez e pós-parto: sem saltos e nada deitado de costas ou de barriga para baixo. Para logo se tiveres sangramento, contrações, perda de líquido, dor no peito ou tonturas. Pede o OK ao teu médico ou parteira.');
  if (saude(perfil).includes('cirurgia')) notas.push('Operação ou lesão recente: só exercícios suaves. Confirma com quem te acompanha se já podes treinar a zona afetada.');
  if (saude(perfil).includes('ossos')) notas.push('Artrose, osteoporose ou hérnia: sem saltos e movimentos controlados. A força ajuda, mas pede orientação a um fisioterapeuta.');
  if ((perfil.idade ?? 20) < 18) notas.push('Menos de 18 anos: treina com um adulto por perto e concentra-te na técnica, não no peso.');
  if (nivelDe(perfil) === 1 && perfil.dias.length > 4) notas.push('Para quem está a começar, 2 a 3 treinos por semana chegam. Se te sentires muito dorido, salta um dia.');
  else if (consecutivos(perfil.dias)) notas.push('Tens treinos em dias seguidos: os treinos alternam de ordem, mas se ainda estiveres dorido, faz menos séries nesse dia.');
  if (semImpacto(perfil)) notas.push('Sem saltos: o cardio é feito com marcha e movimentos sem impacto.');
  for (const l of perfil.limitacoes) {
    if (l === 'joelho') notas.push('Joelhos: só versões suaves de agachamentos e afundos, sempre sem dor.');
    if (l === 'ombro') notas.push('Ombros: nada por cima da cabeça com carga; flexões só inclinadas.');
    if (l === 'costas') notas.push('Costas: sem peso morto pesado; muito core e ponte de glúteos.');
    if (l === 'punho') notas.push('Pulsos: menos apoios nas mãos; podes fazer as pranchas nos antebraços.');
  }
  notas.push('A primeira semana é de adaptação (uma série a menos). As metas sobem um pouco por semana, mas não sobem se o esforço passar de 9 em 10 ou se registares dor numa articulação.');
  notas.push('Dor muscular no dia a seguir é normal. Dor aguda, numa articulação, que piora a mexer ou que incha não é: para e troca o exercício. Isto não substitui um médico ou fisioterapeuta.');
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

// ---------- progressão semana a semana ----------
// Semana 1: adaptação (uma série a menos). De 4 em 4 semanas, se o plano continuar, uma semana leve.
// Nas outras a meta sobe um degrau, a não ser que na semana anterior o esforço médio tenha sido 9 ou
// mais, ou tenha havido dor numa articulação: aí mantém (ACSM: subir só quando a meta já sai bem).
export const tipoSemana = (s, total) => (s === 1 ? 'adaptacao' : s % 4 === 0 && s < total ? 'leve' : 'normal');

export function ritmo(plano, registos = []) {
  const lista = [];
  let degrau = 0;
  for (let s = 1; s <= plano.semanas; s++) {
    const tipo = tipoSemana(s, plano.semanas);
    const antes = registos.filter((r) => r.semana === s - 1);
    const esf = antes.map((r) => r.esforco).filter(Boolean);
    const media = esf.length ? esf.reduce((a, b) => a + b, 0) / esf.length : 0;
    const dor = antes.some((r) => r.dor === 'articulacao');
    const travada = tipo === 'normal' && s > 1 && (dor || media >= 9) ? (dor ? 'dor' : 'esforco') : null;
    if (tipo === 'normal' && s > 1 && !travada) degrau++;
    lista.push({ semana: s, tipo, degrau, travada });
  }
  return lista;
}

const degrauDe = (r) => (typeof r === 'number' ? r : (r?.degrau ?? 0));
export const alvoNaSemana = (item, r) => item.alvo + degrauDe(r) * (item.passo ?? 0);
export const seriesNaSemana = (item, r) => (item.passo && r?.tipo && r.tipo !== 'normal' ? Math.max(Math.min(2, item.series), item.series - 1) : item.series);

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

// A versão mais fácil (mostrada no treino para quando custa demais ou dói): segue a lista FACIL
// até encontrar uma que esta pessoa possa fazer com o material que tem
export function maisFacil(slug, perfil) {
  const materiais = materiaisDe(perfil);
  let atual = FACIL[slug];
  for (let i = 0; atual && i < 5; i++, atual = FACIL[atual]) {
    const o = bySlug.get(atual);
    if (o && temMaterial(o, materiais) && permitido(o, perfil)) return { slug: o.slug, nome: o.nome };
  }
  return null;
}

export function trocarExercicio(plano, diaId, itemId, slug) {
  const ex = bySlug.get(slug);
  if (!ex) throw new HttpError(400, 'Esse exercício não existe');
  exigirMaterial(ex, plano.perfil);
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
  exigirMaterial(ex, plano.perfil);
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
