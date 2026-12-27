// Vai ver se há horários novos da STCP, do Metro e da CP, prepara-os e só os aceita se estiverem completos.
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { NOMES, PASTA, datas, ficheiroDe, hojeEmLisboa } from '../data/horarios.js';

const RAIZ = fileURLToPath(new URL('../../', import.meta.url)), CABECALHO = { 'User-Agent': 'mapa-3d/0.1' };
const pedir = async (url, ms = 90_000) => { const r = await fetch(url, { headers: CABECALHO, signal: AbortSignal.timeout(ms) }); if (!r.ok) throw new Error(`${r.status} em ${new URL(url).host}`); return r; };
const METRO = 'https://www.metrodoporto.pt';

// Cada fonte diz onde está o ficheiro e, se souber, uma marca que muda quando ele muda
export const FONTES = {
  stcp: { script: 'transportes.mjs', async onde() {
    const { result } = await (await pedir('https://dadosabertos.cm-porto.pt/api/3/action/package_search?q=stcp%20gtfs&rows=20')).json();
    const r = result.results.filter((p) => /STCP/.test(p.title)).flatMap((p) => p.resources).filter((x) => /\.zip$/.test(x.url)).sort((a, b) => a.last_modified.localeCompare(b.last_modified)).at(-1);
    return { url: r.url, marca: `${r.id} ${r.last_modified}` };
  } },
  metro: { script: 'metro.mjs', async onde() {
    // O número do documento pode mudar de um horário para o outro: lê-se da página
    const pagina = await (await pedir(`${METRO}/pages/337`, 30_000)).text().catch(() => '');
    return { url: METRO + (pagina.match(/href="(\/[^"]*google_transit[^"]*\.zip)"/)?.[1] ?? '/metrodoporto/uploads/document/file/794/google_transit.zip') };
  } },
  comboios: { script: 'comboios.mjs', onde: async () => ({ url: 'https://publico.cp.pt/gtfs/gtfs.zip' }) },
};

const viagens = (j) => j.padroes.reduce((s, p) => s + (Array.isArray(p.partidas) ? p.partidas.length : Object.values(p.partidas).reduce((t, l) => t + l.length, 0)), 0);
/** Diz porque é que um horário novo não serve, ou nada se servir. */
export function defeito(nome, novo, atual, hoje = hojeEmLisboa()) {
  const [, fim] = datas(nome, novo), paragens = (j) => (j.paragens ?? j.estacoes).length;
  if (!/^\d{8}$/.test(fim ?? '') || fim < hoje) return 'já acabou';
  if (novo.linhas.length < atual.linhas.length * 0.7) return `só traz ${novo.linhas.length} linhas`;
  if (paragens(novo) < paragens(atual) * 0.7) return `só traz ${paragens(novo)} paragens`;
  if (!viagens(novo)) return 'não traz viagens';
  if (novo.padroes.some((p) => p.dist.length !== p.paragens.length || p.dist.some((d) => !Number.isFinite(d)))) return 'tem percursos incompletos';
  return '';
}

const correr = (script, zip, saida) => new Promise((ok, mal) => {
  const p = spawn(process.execPath, ['--max-old-space-size=700', path.join(RAIZ, 'scripts', script), zip], { cwd: RAIZ, env: { ...process.env, SAIDA: saida }, stdio: ['ignore', 'ignore', 'pipe'], windowsHide: true });
  let erro = ''; p.stderr.on('data', (d) => (erro = (erro + d).slice(-400)));
  const fim = setTimeout(() => p.kill(), 10 * 60_000);
  p.on('close', (c) => { clearTimeout(fim); c === 0 ? ok() : mal(new Error(`${script} parou (${c}) ${erro.trim().split('\n').at(-1)}`)); });
});

const ESTADO = path.join(PASTA, 'estado.json');
export const estado = () => { try { return JSON.parse(fs.readFileSync(ESTADO, 'utf8')); } catch { return {}; } };
let aVer = false;
/** Vê as três fontes. Devolve os nomes dos horários que ficaram guardados de novo. */
export async function atualizar(quais = NOMES) {
  if (aVer) return [];
  aVer = true;
  const novos = [], e = estado(), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'horarios-'));
  try {
    fs.mkdirSync(PASTA, { recursive: true });
    for (const nome of quais) {
      const f = FONTES[nome], antes = e[nome] ?? {}, agora = new Date().toISOString();
      try {
        const { url, marca } = await f.onde();
        if (marca && marca === antes.marca) { e[nome] = { ...antes, visto: agora, erro: '' }; continue; }
        const zip = Buffer.from(await (await pedir(url)).arrayBuffer()), soma = createHash('sha256').update(zip).digest('hex');
        if (soma === antes.soma) { e[nome] = { ...antes, marca, visto: agora, erro: '' }; continue; }
        fs.writeFileSync(path.join(tmp, `${nome}.zip`), zip);
        await correr(f.script, path.join(tmp, `${nome}.zip`), tmp);
        const feito = path.join(tmp, `${nome}.json`), j = JSON.parse(fs.readFileSync(feito, 'utf8')), mal = defeito(nome, j, JSON.parse(fs.readFileSync(ficheiroDe(nome), 'utf8')));
        // Um ficheiro recusado também fica anotado, para não o preparar outra vez de 6 em 6 horas
        const [desde, ate] = datas(nome, j);
        e[nome] = { marca, soma, visto: agora, desde: mal ? antes.desde : desde, ate: mal ? antes.ate : ate, erro: mal && `recusado: ${mal}` };
        if (mal) continue;
        const destino = path.join(PASTA, `${nome}-${desde}.json`);
        fs.copyFileSync(feito, `${destino}.novo`); fs.renameSync(`${destino}.novo`, destino);
        novos.push(nome);
        const velhos = fs.readdirSync(PASTA).filter((x) => new RegExp(`^${nome}-\\d{8}\\.json$`).test(x)).sort().slice(0, -3);
        for (const v of velhos) fs.rmSync(path.join(PASTA, v));
      } catch (erro) { e[nome] = { ...antes, visto: agora, erro: erro.message }; }
      finally { fs.writeFileSync(ESTADO, JSON.stringify(e, null, 1)); }
    }
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); aVer = false; }
  return novos;
}
