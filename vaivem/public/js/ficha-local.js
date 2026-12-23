// Fichas de paragens, estações e linhas feitas no próprio aparelho, com o horário que ficou guardado e os autocarros em direto.
import { fichaTransporte } from './ficha-transporte.js';
import { relogio } from './horario.js';

const URL_HORARIO = '/api/horarios', LINHAS = { linha: 'paragem', metro: 'estacao', comboio: 'gare' }, UM_DIA = 864e5;
const hora = (s) => { const m = Math.floor((((s % 86400) + 86400) % 86400) / 60); return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
const metros = (a, b) => Math.hypot((a[0] - b[0]) * 83800, (a[1] - b[1]) * 111195);
// O mapa só chega até à Granja, à Trofa e a Valongo
const noMapa = ([x, y]) => x > -8.82 && x < -8.46 && y > 41.07 && y < 41.39;
const seguinte = (dia, n) => new Date(Date.UTC(+dia.slice(0, 4), +dia.slice(4, 6) - 1, +dia.slice(6) + n)).toISOString().slice(0, 10).replaceAll('-', '');

/** Prepara o horário guardado para se lhe fazerem perguntas. */
export function horarioLocal(cru) {
  const redes = {};
  for (const classe of ['paragem', 'estacao', 'gare']) {
    const c = cru[classe], linhas = new Map(c.linhas.map(([id, nome, cor, percurso, extenso]) => [id, { id, nome, cor, percurso, extenso, expresso: id === 'bexp' }]));
    const sitios = c.sitios.map(([id, nome, lng, lat, codigo]) => ({ id, nome, codigo, centro: [lng, lat], passam: [] })), porId = new Map(sitios.map((s) => [s.id, s]));
    const padroes = c.padroes.map((p, i) => { const o = { i, linha: linhas.get(p.l), destino: p.d, sentido: p.n, traco: p.t, paragens: p.p, tempos: p.f.map((f) => { let t = 0; return f.map((v) => (t += v)); }), horas: p.h, total: Object.values(p.h).reduce((s, l) => s + l.length, 0) }; p.p.forEach((n, k) => sitios[n].passam.push([o, k])); return o; });
    redes[classe] = { linhas, sitios, porId, padroes, dias: c.dias };
  }
  // Partidas de um percurso à volta de agora, em segundos do dia de hoje, com as de ontem à noite e as de amanhã cedo
  function* partidas(r, p, dia) {
    for (const n of [-1, 0, 1]) for (const s of r.dias[seguinte(dia, n)]?.[0] ?? []) { const l = p.horas[s] ?? []; for (let i = 0; i < l.length; i += 2) yield [l[i] + n * 86400, l[i + 1]]; }
  }
  function passagens(classe, s, quando, vivos) {
    const r = redes[classe], { dia, seg } = relogio(quando), janela = classe === 'gare' ? 10800 : 5400, l = [];
    for (const [p, k] of s.passam) {
      if (k === p.paragens.length - 1) continue;
      const base = { linha: p.linha.id, nome: p.linha.nome, cor: p.linha.cor, destino: p.destino, direto: false };
      const diretos = vivos.filter((v) => v.linha === p.linha.id && v.traco === p.traco && v.destino === p.destino).map((v) => ({ ...base, em: v.em, direto: true, autocarro: v.id }));
      const previstos = []; for (const [h, f] of partidas(r, p, dia)) { const em = h + p.tempos[f][k] - seg; if (em > -600 && em < janela) previstos.push({ ...base, em }); }
      previstos.sort((a, b) => a.em - b.em);
      // Cada autocarro na rua ocupa a passagem do horário mais próxima dele
      for (const d of diretos) { let m = 900, q = -1; previstos.forEach((h, i) => { const x = Math.abs(h.em - d.em); if (x < m) { m = x; q = i; } }); if (q >= 0) previstos.splice(q, 1); }
      l.push(...diretos.filter((d) => d.em < janela), ...previstos.filter((h) => h.em >= (classe === 'paragem' ? 0 : -20)));
    }
    l.sort((a, b) => a.em - b.em);
    return l.filter((x, i) => !l.slice(0, i).some((y) => y.linha === x.linha && y.destino === x.destino && !(x.direto && y.direto && x.autocarro !== y.autocarro) && Math.abs(y.em - x.em) < 60)).slice(0, 14).map((x) => ({ ...x, min: Math.max(0, Math.floor(x.em / 60)), hora: hora(seg + x.em) }));
  }
  const linhasDe = (s) => [...new Set(s.passam.map(([p]) => p.linha))].sort((a, b) => a.nome.localeCompare(b.nome, 'pt', { numeric: true }));
  const destinosDe = (s) => { const m = new Map(); for (const [p, k] of s.passam) if (k < p.paragens.length - 1) m.set(p.destino, (m.get(p.destino) ?? 0) + p.total); return [...m].sort((a, b) => b[1] - a[1]).map((x) => x[0]); };
  function doSitio(classe, id, quando, vivos) {
    const r = redes[classe], s = r.porId.get(id);
    if (!s) return null;
    const tipo = { paragem: 'Paragem da STCP', estacao: 'Estação de metro', gare: 'Estação de comboios' }[classe], f = { id, classe, tipo, nome: s.nome, codigo: s.codigo, centro: s.centro, linhas: linhasDe(s), destinos: destinosDe(s).slice(0, 3), iguais: [], certo: !!r.dias[relogio(quando).dia]?.[1] };
    if (classe === 'paragem') f.iguais = r.sitios.filter((o) => o !== s && o.nome === s.nome && o.passam.length && metros(o.centro, s.centro) < 400).slice(0, 5).map((o) => ({ id: o.id, nome: o.nome, para: destinosDe(o).slice(0, 2), a: Math.round(metros(o.centro, s.centro)) }));
    f.passagens = passagens(classe, s, quando, vivos);
    return f;
  }
  function daLinha(classe, id, quando) {
    const onde = LINHAS[classe], r = redes[onde], l = r.linhas.get(id), deles = r.padroes.filter((p) => p.linha === l), { dia, seg } = relogio(quando);
    if (!l || !deles.length) return null;
    const grupos = new Map(); for (const p of deles) { const k = classe === 'comboio' ? p.destino : p.sentido; grupos.set(k, [...(grupos.get(k) ?? []), p]); }
    const sentidos = [...grupos.values()].map((g) => {
      const p = g.toSorted((a, b) => (classe === 'linha' ? b.total - a.total : b.paragens.length - a.paragens.length))[0], cedo = (q) => (classe === 'comboio' ? q.paragens.findIndex((n) => noMapa(r.sitios[n].centro)) : 0);
      // Nos comboios conta a primeira estação do mapa, e diz-se qual é
      const horas = g.flatMap((q) => { const k = cedo(q); return k < 0 || k === q.paragens.length - 1 || (classe !== 'comboio' && q.paragens[0] !== p.paragens[0]) ? [] : [...partidas(r, q, dia)].map(([h, f]) => [h + q.tempos[f][k], r.sitios[q.paragens[k]].nome]); }).filter(([h]) => h >= seg).sort((a, b) => a[0] - b[0]).slice(0, 5).map(([h, n]) => hora(h) + (classe === 'comboio' ? ` (${n})` : ''));
      return { destino: p.destino, traco: p.traco, partidas: horas, total: g.reduce((t, q) => t + q.total, 0), paragens: p.paragens.filter((n) => classe !== 'comboio' || noMapa(r.sitios[n].centro)).map((n) => ({ id: r.sitios[n].id, nome: r.sitios[n].nome })) };
    }).sort((a, b) => (classe === 'comboio' ? b.total - a.total : 0)).slice(0, 8);
    const nome = classe === 'linha' ? `Linha ${l.nome}` : classe === 'metro' ? `Linha ${l.nome} do metro` : l.extenso;
    return { ...l, classe, nome, curto: l.nome, tipo: classe === 'linha' ? (/m$/.test(id) ? 'Linha da madrugada' : 'Linha da STCP') : classe === 'metro' ? 'Linha do Metro do Porto' : l.extenso, centro: r.sitios[deles[0].paragens[0]].centro, sentidos };
  }
  return {
    dia: cru.dia,
    /** A mesma ficha que o servidor devolve; null se este aparelho não souber. */
    ficha(sitio, { quando = Date.now(), vivos = [] } = {}) {
      const [classe, id] = sitio.split('/'), onde = LINHAS[classe] ?? classe;
      if (!redes[onde]?.dias[relogio(quando).dia]) return null;
      const f = LINHAS[classe] ? daLinha(classe, id, quando) : doSitio(classe, id, quando, vivos);
      return f && { html: fichaTransporte(f), id: f.id, nome: f.nome, classe: f.classe, tipo: f.tipo, centro: f.centro, cor: f.cor, tracos: classe === 'comboio' ? undefined : f.sentidos?.map((s) => s.traco), local: true };
    },
  };
}

let pronto = null;
/** O horário deste aparelho; se já tiver mais de um dia, vai buscar outro sem fazer esperar. */
export function horarioDoAparelho() {
  return pronto ??= (async () => {
    const r = await globalThis.caches?.match(URL_HORARIO);
    return r ? horarioLocal(await r.json()) : null;
  })().then((h) => { if (!h) pronto = null; return h; }, () => (pronto = null));
}
export async function guardarHorarioTodo() {
  const c = await caches.open('vaivem-horas-1'), velho = await c.match(URL_HORARIO);
  if (velho && Date.now() - Date.parse(velho.headers.get('date')) < UM_DIA / 2) return false;
  const r = await fetch(URL_HORARIO);
  if (!r.ok) return false;
  await c.put(URL_HORARIO, r); pronto = null;
  return true;
}
