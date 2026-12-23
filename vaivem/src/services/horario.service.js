// O horário de uma paragem para os próximos dias, para o telemóvel o guardar e usar sem rede.
import { paragemPorId, partidasDoDia, relogio, servicoDe, origem, paragens, linhas, padroes } from '../data/stcp.js';
import { estacaoPorId, partidasDoDia as metrosDoDia, servicosDe, origem as origemMetro, estacoes, linhas as linhasMetro, padroes as padroesMetro } from '../data/metro.js';
import { garePorId, comboiosDoDia, diaDoHorario, calendariosDe, origem as origemComboio, gares, linhas as linhasComboio, padroes as padroesComboio } from '../data/comboios.js';

const DIAS = 5;
const mais = (dia, n) => new Date(Date.UTC(+dia.slice(0, 4), +dia.slice(4, 6) - 1, +dia.slice(6) + n)).toISOString().slice(0, 10).replaceAll('-', '');
const FONTES = {
  paragem: { sitios: paragemPorId, tabela: partidasDoDia, certo: servicoDe, origem, horas: (p, k, l) => l.map(([h, f]) => h + p.tempos[f][k]) },
  estacao: { sitios: estacaoPorId, tabela: metrosDoDia, certo: servicosDe, origem: origemMetro, horas: (p, k, l) => l.map(([h, f]) => h + p.tempos[f][k]) },
  gare: { sitios: garePorId, tabela: comboiosDoDia, certo: diaDoHorario, origem: origemComboio, horas: (p, k, l) => l.map((x) => x.h + p.perfis[x.perfil].sai[k]) },
};
/** Passagens por dia: [segundos, número do destino, ...]. Os destinos trazem a linha e a cor. */
export function horarioDe(classe, id) {
  const f = FONTES[classe], s = f?.sitios.get(id);
  if (!s) return null;
  const hoje = relogio().dia, destinos = [], numero = new Map(), dias = {}, certos = {};
  for (let n = 0; n < DIAS; n++) {
    const dia = mais(hoje, n), tabela = f.tabela(dia), l = [];
    for (const [p, k] of s.passam) {
      if (k === p.paragens.length - 1) continue;
      const c = `${p.linha.id}|${p.destino}`;
      if (!numero.has(c)) { numero.set(c, destinos.length); destinos.push([p.linha.nome, p.linha.cor, p.destino]); }
      for (const h of f.horas(p, k, tabela[p.i])) if (h >= 0 && h < 86400) l.push([Math.round(h), numero.get(c)]);
    }
    dias[dia] = l.sort((a, b) => a[0] - b[0]).filter((x, i, t) => !i || x[1] !== t[i - 1][1] || x[0] - t[i - 1][0] >= 60).flat();
    certos[dia] = f.certo(dia).certo;
  }
  return { classe, id, nome: s.nome, origem: f.origem, destinos, dias, certos };
}

/* O horário inteiro, da STCP, do metro e da CP, para duas semanas: com ele o telemóvel abre qualquer paragem sem o servidor. */
const DUAS_SEMANAS = 14, passos = (t) => t.map((v, k) => v - (t[k - 1] ?? 0));
const rede = (sitios, linhas, padroes, origem, activos) => ({
  origem, sitios: sitios.map((s) => [s.id, s.nome, ...s.centro, s.codigo ?? '']), linhas: linhas.map((l) => [l.id, l.nome, l.cor, l.percurso, l.extenso ?? '']),
  padroes: padroes.map((p) => ({ l: p.linha.id, d: p.destino, n: p.sentido ?? 0, t: p.traco ?? p.i, p: p.paragens, f: p.perfis ? p.perfis.map((x) => passos(x.sai)) : p.tempos.map(passos), h: p.horas })), dias: activos,
});
let feito = null;
export function horarioTodo() {
  const { dia } = relogio();
  if (feito?.dia === dia) return feito.texto;
  const dias = Array.from({ length: DUAS_SEMANAS + 2 }, (_, n) => mais(dia, n - 1)), cada = (f) => Object.fromEntries(dias.map((d) => [d, f(d)])), planas = (o) => Object.fromEntries(Object.entries(o).map(([k, l]) => [k, l.flat()]));
  const porCalendario = (l) => l.reduce((o, x) => { (o[x.dias] ??= []).push(x.h, x.perfil); return o; }, {});
  feito = { dia, texto: JSON.stringify({ dia,
    paragem: rede(paragens, linhas, padroes.map((p) => ({ ...p, horas: planas(p.partidas) })), origem, cada((d) => { const s = servicoDe(d); return [[s.servico], +s.certo]; })),
    estacao: rede(estacoes, linhasMetro, padroesMetro.map((p) => ({ ...p, traco: p.i, horas: planas(p.partidas) })), origemMetro, cada((d) => { const s = servicosDe(d); return [s.servicos, +s.certo]; })),
    gare: rede(gares, linhasComboio, padroesComboio.map((p) => ({ ...p, horas: porCalendario(p.partidas) })), origemComboio, cada((d) => { const s = diaDoHorario(d); return [calendariosDe(s.n), +s.certo]; })),
  }) };
  return feito.texto;
}
