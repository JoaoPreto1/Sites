// O tempo que faz, pelas observações do aeroporto do Porto (METAR), de meia em meia hora.
const FONTE = 'https://aviationweather.gov/api/data/metar?ids=LPPR&format=json&hours=3';
const VALIDADE = 10 * 60_000, VELHO = 2.5 * 3600_000;
let guardado = null, lido = 0, aLer = null;

/** Traduz uma observação: chuva de 0 a 3, nevoeiro de 0 a 2, nuvens de 0 a 1. */
export function interpretar(m) {
  const bruto = m.rawOb ?? '', partes = bruto.split(/\s(?:TEMPO|BECMG|NOSIG|RMK)\b/)[0].split(/\s+/).slice(1);
  const estado = partes.filter((p) => /^(-|\+)?(MI|BC|PR|DR|BL|SH|TS|FZ)?(DZ|RA|SN|GR|GS|BR|FG|HZ|FU)+$/.test(p) || /^(-|\+)?TS$/.test(p));
  let chuva = 0, nevoeiro = 0;
  for (const p of estado) {
    if (/RA|DZ|GR|GS/.test(p)) chuva = Math.max(chuva, p[0] === '+' ? 3 : p[0] === '-' || /DZ/.test(p) ? 1 : 2);
    // Bancos de nevoeiro e nevoeiro rasteiro não tapam a cidade
    if (/FG/.test(p)) nevoeiro = Math.max(nevoeiro, /MI|BC|PR/.test(p) ? 1 : 2); else if (/BR/.test(p)) nevoeiro = Math.max(nevoeiro, 1);
  }
  const ceu = partes.map((p) => ({ FEW: 0.2, SCT: 0.4, BKN: 0.75, OVC: 1, VV: 1 })[p.match(/^(FEW|SCT|BKN|OVC|VV)\d{3}/)?.[1]] ?? 0), nuvens = Math.max(0, ...ceu), trovoada = estado.some((p) => p.includes('TS'));
  const texto = [trovoada && 'trovoada', ['', 'chuva fraca', 'chuva', 'chuva forte'][chuva], ['', 'neblina', 'nevoeiro'][nevoeiro]].filter(Boolean).join(' e ') || (nuvens > 0.9 ? 'céu encoberto' : nuvens > 0.6 ? 'céu nublado' : nuvens > 0.3 ? 'algumas nuvens' : 'céu limpo');
  return { chuva, nevoeiro, nuvens, trovoada, texto, graus: Number.isFinite(m.temp) ? Math.round(m.temp) : null, vento: Math.round((m.wspd ?? 0) * 1.852), de: Number.isFinite(m.wdir) ? m.wdir : null, quando: m.obsTime * 1000 };
}

export async function tempoAgora() {
  if (Date.now() - lido > VALIDADE) await (aLer ??= (async () => {
    try {
      const r = await fetch(FONTE, { signal: AbortSignal.timeout(8000), headers: { 'User-Agent': 'mapa-3d/0.1' } });
      if (!r.ok) throw new Error(`fonte respondeu ${r.status}`);
      const l = (await r.json()).filter((m) => m.obsTime && m.rawOb).sort((a, b) => b.obsTime - a.obsTime);
      if (l[0]) guardado = interpretar(l[0]);
    } catch (e) { console.error('tempo:', e.message); }
    lido = Date.now();
  })().finally(() => { aLer = null; }));
  return guardado && Date.now() - guardado.quando < VELHO ? guardado : null;
}
