// Onde está cada autocarro, pelos dados abertos do município (plataforma FIWARE do Porto Digital).
import { linhaPorId, tracos, porCodigo, partidasDoDia, relogio, servicoDe, versaoDe } from '../data/stcp.js';
import { projetar } from '../utils/geo.js';
import { medir } from './transito.service.js';
import { registar } from './atrasos.service.js';

const FONTE = 'https://broker.fiware.urbanplatform.portodigital.pt/v2/entities?q=vehicleType==bus&limit=1000';
const VALIDADE = 15_000, ESQUECER = 5 * 60_000;
let frota = new Map(), lida = 0, aLer = null, falhou = false, outroHorario = false;

/** Segundos de viagem até à distância s, pelos tempos do horário. */
export function tempoEm(padrao, perfil, s) {
  const t = padrao.tempos[perfil], d = padrao.dist;
  if (s <= d[0]) return 0;
  for (let i = 1; i < d.length; i++) if (s <= d[i]) return t[i - 1] + ((t[i] - t[i - 1]) * (s - d[i - 1])) / (d[i] - d[i - 1] || 1);
  return t.at(-1);
}
function distanciaEm(padrao, perfil, seg) {
  const t = padrao.tempos[perfil], d = padrao.dist;
  for (let i = 1; i < t.length; i++) if (seg <= t[i]) return d[i - 1] + ((d[i] - d[i - 1]) * (seg - t[i - 1])) / (t[i] - t[i - 1] || 1);
  return d.at(-1);
}
/** Os tempos entre paragens mudam com a hora: usa os da partida mais próxima. */
export function perfilAgora(padrao, dia, seg) {
  let melhor = 0, m = Infinity;
  for (const [h, perfil] of partidasDoDia(dia)[padrao.i]) { const d = Math.abs(h - seg + 900); if (d < m) { m = d; melhor = perfil; } }
  return melhor;
}

function interpretar(e) {
  const nota = (k) => e.annotations?.value?.find((a) => a.startsWith(`stcp:${k}:`))?.slice(k.length + 6);
  const [lng, lat] = e.location?.value?.coordinates ?? [];
  const linha = linhaPorId.get(String(nota('route') ?? '').toLowerCase());
  const visto = Date.parse(e.observationDateTime?.value);
  if (!linha || !Number.isFinite(lng) || !Number.isFinite(lat) || !Number.isFinite(visto)) return null;
  return { id: String(e.fleetVehicleId?.value ?? e.id.split(':').at(-1)).replace(/\W/g, ''), linha, viagem: nota('nr_viagem') ?? '', sentido: +nota('sentido'), centro: [lng, lat], rumo: e.heading?.value ?? e.bearing?.value ?? null, kmh: e.speed?.value ?? 0, visto };
}

export function situar(b, antes) {
  const lista = porCodigo.get(b.viagem.split('|')[0]) ?? b.linha.padroes.filter((p) => p.sentido === b.sentido);
  let melhor = null;
  for (const padrao of lista) {
    const r = projetar(tracos[padrao.traco], b.centro, { rumo: b.kmh > 4 ? b.rumo : null, perto: antes?.viagem === b.viagem ? antes.s : null });
    if (r && (!melhor || r.custo < melhor.custo - 8)) melhor = { ...r, padrao };
  }
  if (!melhor || melhor.d > 90) return { ...b, padrao: null };
  const { s, padrao } = melhor, fim = padrao.dist.at(-1);
  return { ...b, padrao, s, estado: s < padrao.dist[0] + 90 && b.kmh < 5 ? 'inicio' : s > fim - 70 ? 'fim' : 'viagem' };
}

/** O que se sabe de certeza entre duas leituras: por que paragens passou, quando, e se parou. */
export function entreLeituras(antes, b) {
  if (!antes?.padrao || antes.padrao !== b.padrao || antes.viagem !== b.viagem || b.s < antes.s) return [];
  const seg = (b.visto - antes.visto) / 1000, kmh = ((b.s - antes.s) / seg) * 3.6, junto = (x, d) => x.kmh < 4 && Math.abs(x.s - d) < 35;
  return b.padrao.dist.map((d, k) => ({ d, k })).filter(({ d }) => d > antes.s - 35 && d <= b.s).map(({ d, k }) => ({
    k, quando: antes.visto + (b.visto - antes.visto) * Math.max(0, Math.min(1, (d - antes.s) / (b.s - antes.s || 1))),
    // Só se diz que parou, ou que não parou, quando as leituras o mostram
    parou: junto(antes, d) || junto(b, d) ? true : kmh > 32 ? false : null,
  }));
}

async function ler() {
  try {
    const r = await fetch(FONTE, { signal: AbortSignal.timeout(9000), headers: { Accept: 'application/json' } });
    if (!r.ok) throw new Error(`fonte respondeu ${r.status}`);
    const lista = await r.json(), agora = Date.now(), { dia } = relogio(agora), versao = versaoDe(servicoDe(dia).servico);
    let outras = 0, todas = 0;
    // A fonte às vezes manda só parte da lista: quem faltar fica mais uns minutos
    for (const e of lista) {
      const b = interpretar(e);
      if (!b || agora - b.visto > ESQUECER) continue;
      const antes = frota.get(b.id);
      if (antes?.visto !== b.visto) {
        const novo = situar(b, antes), passou = entreLeituras(antes, novo);
        novo.passou = antes?.viagem === b.viagem ? [...(antes.passou ?? []).filter((x) => !passou.some((y) => y.k === x.k)), ...passou].slice(-4) : [];
        frota.set(b.id, novo);
        const p = novo.padrao;
        // Fora das pontas da linha, onde estar parado é normal
        if (p && antes?.padrao === p && antes.estado === 'viagem' && novo.estado === 'viagem' && antes.s > p.dist[0] + 150 && novo.s < p.dist.at(-1) - 200) {
          const { dia, seg } = relogio(b.visto), perfil = perfilAgora(p, dia, seg);
          const demorou = (b.visto - antes.visto) / 1000, previsto = tempoEm(p, perfil, novo.s) - tempoEm(p, perfil, antes.s);
          medir({ id: b.id, traco: tracos[p.traco], s1: antes.s, s2: novo.s, seg: demorou, previsto, quando: b.visto });
          // Parado também conta; se a posição recuou uns metros, é erro do GPS
          if (novo.s > antes.s - 40) registar(p.linha.id, demorou, Math.max(0, previsto), b.visto);
        }
      }
      if (b.viagem.includes('|')) { todas++; if (b.viagem.split('|')[2] !== versao.split('|')[1]) outras++; }
    }
    outroHorario = todas > 5 && outras > todas / 2;
    falhou = false;
  } catch (e) { falhou = true; console.error('autocarros:', e.message); }
  lida = Date.now();
}

/** A frota agora. Só vai à fonte quando alguém está a ver e passaram 15 segundos. */
export async function frotaAgora() {
  if (Date.now() - lida > VALIDADE) await (aLer ??= ler().finally(() => { aLer = null; }));
  const agora = Date.now(), { dia, seg } = relogio(agora);
  const veiculos = [];
  for (const [id, b] of frota) {
    const idade = (agora - b.visto) / 1000;
    if (idade > ESQUECER / 1000) { frota.delete(id); continue; }
    if (!b.padrao) { veiculos.push({ ...b, idade, sAgora: null, v: 0 }); continue; }
    const perfil = perfilAgora(b.padrao, dia, seg), t = tempoEm(b.padrao, perfil, b.s);
    // A leitura tem cerca de um minuto: avança o que o horário diz que andou entretanto
    const andou = b.estado === 'viagem' ? Math.min(idade, 150) : 0;
    const sAgora = andou ? Math.max(b.s, distanciaEm(b.padrao, perfil, t + andou)) : b.s;
    const v = b.estado === 'viagem' ? Math.max(0, (distanciaEm(b.padrao, perfil, t + andou + 40) - sAgora) / 40) : 0;
    veiculos.push({ ...b, idade, perfil, sAgora, v });
  }
  return { veiculos, falhou: falhou && !veiculos.length, atrasada: falhou, outroHorario };
}
/** Para os testes. */
export const porFrota = (lista) => { frota = new Map(lista.map((b) => [b.id, situar(b)])); lida = Date.now() + 3600_000; };
