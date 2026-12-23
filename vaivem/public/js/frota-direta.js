// Quando o servidor do Vaivém não responde, o telemóvel pergunta diretamente aos dados abertos do Porto onde andam os autocarros.
// É a mesma fonte que o servidor usa; faltam-lhe só os tempos do horário, por isso a velocidade sai das leituras.
const FONTE = 'https://broker.fiware.urbanplatform.portodigital.pt/v2/entities?q=vehicleType==bus&limit=1000';
const ESQUECER = 5 * 60_000, RAD = Math.PI / 180, KX = Math.cos(41.155 * RAD) * 111320, KY = 111195, RITMO = 4.2;

/** O ponto do traçado mais perto, a contar com o rumo nas ruas de ida e volta. */
export function noTraco({ ll, s }, p, rumo) {
  let m = null;
  for (let i = 1; i < ll.length; i++) {
    const a = ll[i - 1], b = ll[i], ax = (a[0] - p[0]) * KX, ay = (a[1] - p[1]) * KY, dx = (b[0] - a[0]) * KX, dy = (b[1] - a[1]) * KY;
    const t = Math.max(0, Math.min(1, -(ax * dx + ay * dy) / (dx * dx + dy * dy || 1))), d = Math.hypot(ax + t * dx, ay + t * dy);
    if (m && d > m.custo) continue;
    const custo = d + (rumo !== null && Math.abs(((Math.atan2(dx, dy) / RAD - rumo + 540) % 360) - 180) > 100 ? 45 : 0);
    if (!m || custo < m.custo) m = { s: s[i - 1] + t * (s[i] - s[i - 1]), d, custo };
  }
  return m;
}

export function frotaDireta(rede, tracos) {
  const frota = new Map(), linhas = new Set(rede.linhas.map((l) => l[0])), porCodigo = new Map(), porSentido = new Map();
  const juntar = (m, k, p) => (m.has(k) ? m.get(k).push(p) : m.set(k, [p]));
  for (const [codigos, linha, sentido, destino, traco] of rede.padroes) { const p = { destino, traco }; for (const c of codigos) juntar(porCodigo, c, p); juntar(porSentido, `${linha}/${sentido}`, p); }
  function ler(e, agora) {
    const nota = (k) => e.annotations?.value?.find((a) => a.startsWith(`stcp:${k}:`))?.slice(k.length + 6);
    const [lng, lat] = e.location?.value?.coordinates ?? [], linha = String(nota('route') ?? '').toLowerCase(), visto = Date.parse(e.observationDateTime?.value);
    if (!linhas.has(linha) || !Number.isFinite(lng) || !Number.isFinite(lat) || !(agora - visto < ESQUECER)) return;
    const id = String(e.fleetVehicleId?.value ?? e.id.split(':').at(-1)).replace(/\W/g, ''), antes = frota.get(id);
    if (antes?.visto === visto) return;
    const kmh = e.speed?.value ?? 0, rumo = e.heading?.value ?? e.bearing?.value ?? null, viagem = nota('nr_viagem') ?? '';
    let melhor = null;
    for (const p of porCodigo.get(viagem.split('|')[0]) ?? porSentido.get(`${linha}/${+nota('sentido')}`) ?? []) { const r = noTraco(tracos[p.traco], [lng, lat], kmh > 4 ? rumo : null); if (r && (!melhor || r.custo < melhor.custo - 8)) melhor = { ...r, p }; }
    const b = { id, linha, viagem, centro: [lng, lat], rumo, kmh, visto, p: null, s: -1, v: 0, estado: 'fora' };
    if (melhor && melhor.d <= 90) {
      const fim = tracos[melhor.p.traco].s.at(-1), s = melhor.s;
      Object.assign(b, { p: melhor.p, s, estado: s < 90 && kmh < 5 ? 'inicio' : s > fim - 70 ? 'fim' : 'viagem' });
      const seg = (visto - antes?.visto) / 1000, andou = s - antes?.s;
      if (b.estado === 'viagem') b.v = antes?.p === b.p && seg > 15 && andou >= 0 ? Math.min(11, 0.5 * (andou / seg) + 0.5 * RITMO) : RITMO;
    }
    frota.set(id, b);
  }
  const onde = (b, agora) => (b.p ? Math.min(tracos[b.p.traco].s.at(-1), b.s + b.v * Math.min(90, (agora - b.visto) / 1000)) : -1);
  return {
    /** A mesma lista que /api/autocarros devolve. */
    async lista(buscar = fetch) {
      const r = await buscar(FONTE, { signal: AbortSignal.timeout(12_000), headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error('A STCP não está a dizer onde andam os autocarros. Tenta daqui a pouco.');
      const agora = Date.now();
      for (const e of await r.json()) ler(e, agora);
      for (const [id, b] of frota) if (agora - b.visto > ESQUECER) frota.delete(id);
      return { direta: true, veiculos: [...frota.values()].map((b) => [b.id, b.linha, b.p?.destino ?? '', b.p?.traco ?? -1, Math.round(onde(b, agora)), +b.v.toFixed(1), ...b.centro, b.rumo ?? 0]) };
    },
    /** Os autocarros que ainda vão passar numa paragem, com o tempo pela distância. */
    aChegar(paragem) {
      const agora = Date.now(), l = [];
      for (const b of frota.values()) if (b.estado === 'viagem') { const q = rede.paradas[b.p.traco], s = onde(b, agora); for (let i = 0; i < q.length; i += 2) if (rede.paragens[q[i + 1]]?.[0] === paragem && q[i] > s + 10) { l.push({ id: b.id, linha: b.linha, traco: b.p.traco, destino: b.p.destino, em: (q[i] - s) / RITMO }); break; } }
      return l;
    },
    /** A mesma ficha que /api/autocarros/:id, com tempos pela distância. */
    ficha(id) {
      const b = frota.get(id);
      if (!b) return null;
      const agora = Date.now(), l = rede.linhas.find((x) => x[0] === b.linha), s = onde(b, agora), f = { id, direta: true, linha: { id: l[0], nome: l[1], cor: l[2] }, destino: b.p?.destino ?? l[3], estado: b.estado, idade: Math.max(0, Math.round((agora - b.visto) / 1000)), kmh: Math.round(b.kmh), traco: b.p?.traco ?? null, seguintes: [], passou: [] };
      if (b.estado === 'viagem') {
        const q = rede.paradas[b.p.traco];
        for (let i = 0; i < q.length && f.seguintes.length < 8; i += 2) if (q[i] > s - 5) { const seg = (q[i] - s) / RITMO, [pid, nome] = rede.paragens[q[i + 1]]; f.seguintes.push({ id: pid, nome, min: Math.max(0, Math.floor(seg / 60)), hora: new Date(agora + seg * 1000).toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Lisbon' }) }); }
      }
      return f;
    },
  };
}
