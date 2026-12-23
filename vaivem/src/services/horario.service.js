// O horário de uma paragem para os próximos dias, para o telemóvel o guardar e usar sem rede.
import { paragemPorId, partidasDoDia, relogio, servicoDe, origem } from '../data/stcp.js';
import { estacaoPorId, partidasDoDia as metrosDoDia, servicosDe, origem as origemMetro } from '../data/metro.js';
import { garePorId, comboiosDoDia, diaDoHorario, origem as origemComboio } from '../data/comboios.js';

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
