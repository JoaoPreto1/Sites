// Informação de fora, guardada em cache no disco para não pedir duas vezes:
// - frases reais com tradução portuguesa do Tatoeba (CC BY 2.0 FR)
// - tradução inglês → português (pt-PT) dos significados do dicionário, pela API MyMemory
import { UA, gravarCache, lerCache } from './plataforma.js';
import { pinyinDe } from './dados.js';

const cache = (nome) => {
  const dados = lerCache(nome);
  let t = null;
  return {
    dados,
    guardar() {
      clearTimeout(t);
      t = setTimeout(() => gravarCache(nome, dados), 300);
    },
  };
};

const tatoeba = cache('tatoeba.json');
const traducoes = cache('traducoes.json');

const ENT = { igrave: 'ì', iacute: 'í', agrave: 'à', aacute: 'á', egrave: 'è', eacute: 'é', ograve: 'ò', oacute: 'ó', ugrave: 'ù', uacute: 'ú', amp: '&', quot: '"', apos: '’', nbsp: ' ' };
const limpar = (html = '') => html.replace(/<[^>]+>/g, '').replace(/&(\w+);/g, (m, n) => ENT[n] ?? m).replace(/&#(\d+);/g, (m, n) => String.fromCharCode(n));

export async function frasesTatoeba(palavra, limite = 8) {
  if (tatoeba.dados[palavra]) return tatoeba.dados[palavra];
  const url = `https://tatoeba.org/en/api_v0/search?from=cmn&to=por&query=${encodeURIComponent(`="${palavra}"`)}&orphans=no&unapproved=no&sort=words&word_count_max=18`;
  try {
    const res = await fetch(url, { headers: UA, signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`Tatoeba ${res.status}`);
    const json = await res.json();
    const frases = json.results
      .map((r) => {
        const pt = r.translations.flat().find((t) => t.lang === 'por');
        const py = r.transcriptions?.find((t) => t.script === 'Latn');
        // prefere a versão em caracteres simplificados
        const hans = r.script === 'Hant' ? r.transcriptions?.find((t) => t.script === 'Hans')?.text : null;
        return pt && { id: r.id, zh: hans ?? r.text, pt: pt.text, py: py ? limpar(py.html) : null };
      })
      .filter(Boolean)
      .slice(0, limite);
    tatoeba.dados[palavra] = frases;
    tatoeba.guardar();
    return frases;
  } catch (err) {
    // no telemóvel a API antiga não deixa pedir diretamente: usa a nova (sem pinyin, que se calcula aqui)
    try {
      const frases = await frasesTatoebaNova(palavra, limite);
      tatoeba.dados[palavra] = frases;
      tatoeba.guardar();
      return frases;
    } catch {
      return { erro: 'Sem ligação ao Tatoeba de momento.', detalhe: err.message };
    }
  }
}

async function frasesTatoebaNova(palavra, limite) {
  const url = `https://api.tatoeba.org/unstable/sentences?lang=cmn&q=${encodeURIComponent(`="${palavra}"`)}&trans:lang=por&showtrans=matching&sort=words&is_unapproved=no&limit=${limite * 2}`;
  const res = await fetch(url, { headers: UA, signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`Tatoeba ${res.status}`);
  const json = await res.json();
  return json.data
    .filter((r) => r.script !== 'Hant' && [...r.text].length <= 30)
    .map((r) => {
      const pt = r.translations.flat().find((t) => t.lang === 'por');
      return pt && { id: r.id, zh: r.text, pt: pt.text, py: pinyinDe(r.text) };
    })
    .filter(Boolean)
    .slice(0, limite);
}

// O tradutor do Google ainda deixa muitas palavras do Brasil: troca-se pelas de Portugal
const PT_PT = [["café da manhã","pequeno-almoço"],["ônibus","autocarro"],["telefone celular","telemóvel"],["celular","telemóvel"],["banheiro","casa de banho"],["equipe","equipa"],["trem","comboio"],["geladeira","frigorífico"],["suco","sumo"],["xícara","chávena"],["sorvete","gelado"],["garçom","empregado de mesa"],["garçonete","empregada de mesa"],["tela","ecrã"],["mouse","rato"],["arquivo","ficheiro"],["usuário","utilizador"],["carona","boleia"],["caminhão","camião"],["moça","rapariga"],["garoto","rapaz"],["garota","rapariga"],["terno","fato"],["pedágio","portagem"],["acadêmico","académico"],["fenômeno","fenómeno"],["tênis","ténis"],["bebê","bebé"],["você","tu"],["contato","contacto"],["gerência","gestão"],["registrar","registar"],["prêmio","prémio"],["gênero","género"],["econômico","económico"],["quilômetro","quilómetro"]].map(([br, pt]) => [new RegExp(`(?<!\\p{L})${br}(?!\\p{L})`, 'giu'), pt]);
const paraPortugal = (t) => PT_PT.reduce((s, [r, v]) => s.replace(r, v), t);

// Tradução em lote (uma linha por texto, num só pedido): rápida para dezenas de significados
async function traduzirLote(textos) {
  const res = await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=pt-PT&dt=t', {
    method: 'POST',
    headers: { ...UA, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ q: textos.join('\n') }),
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`Tradutor ${res.status}`);
  const json = await res.json();
  const linhas = json[0].map((x) => x[0]).join('').split('\n').map((l) => l.trim());
  if (linhas.length !== textos.length) throw new Error('Linhas diferentes');
  textos.forEach((t, i) => linhas[i] && (traducoes.dados[t] = paraPortugal(linhas[i])));
}

// Traduz uma lista de textos curtos; devolve { texto: tradução }
export async function traduzir(textos, par = 'en|pt-PT') {
  const chave = (t) => (par === 'en|pt-PT' ? t : `${par}:${t}`);
  let faltam = [...new Set(textos)].filter((t) => t && !traducoes.dados[chave(t)]);
  if (par === 'en|pt-PT' && faltam.length) {
    for (let i = 0; i < faltam.length; i += 80) await traduzirLote(faltam.slice(i, i + 80)).catch(() => {});
    traducoes.guardar();
    faltam = faltam.filter((t) => !traducoes.dados[t]);
  }
  for (const t of faltam.slice(0, 20)) {
    try {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(t)}&langpair=${par}`;
      const res = await fetch(url, { headers: UA, signal: AbortSignal.timeout(8000) });
      const json = await res.json();
      if (json.responseStatus === 200 && json.responseData?.translatedText) {
        let txt = json.responseData.translatedText;
        // a memória da MyMemory às vezes traz traduções cortadas (“nhor” em vez de “melhor”): usa a completa
        // entre as sugestões com a mesma qualidade, fica a mais repetida e, em empate, a mais comprida
        const limpo = (s) => s.toLowerCase().replace(/[.!?]$/, '').trim();
        const topo = json.matches?.[0];
        const iguais = (json.matches ?? []).filter((m) => typeof m.translation === 'string' && topo && m.quality === topo.quality && m.match >= 0.9 && limpo(m.translation) !== limpo(t));
        if (iguais.length > 1) {
          const conta = new Map();
          for (const m of iguais) conta.set(m.translation, (conta.get(m.translation) ?? 0) + 1);
          txt = [...conta].sort((a, b) => b[1] - a[1] || b[0].length - a[0].length)[0][0];
        }
        traducoes.dados[chave(t)] = txt.replace(/&#39;/g, '’').replace(/&quot;/g, '"');
      }
    } catch {
      break;
    }
  }
  traducoes.guardar();
  return Object.fromEntries(textos.map((t) => [t, traducoes.dados[chave(t)] ? paraPortugal(traducoes.dados[chave(t)]) : null]));
}

export const traducaoGuardada = (t) => (traducoes.dados[t] ? paraPortugal(traducoes.dados[t]) : null);

// Para levar as traduções e frases já guardadas entre o computador e o telemóvel
export const traducoesTodas = () => traducoes.dados;
export const frasesTodas = () => tatoeba.dados;
export function juntarCaches({ traducoes: t, frases: f }) {
  if (t && typeof t === 'object') for (const [k, v] of Object.entries(t)) if (typeof v === 'string' && k.length < 300) traducoes.dados[k] ??= v;
  if (f && typeof f === 'object') for (const [k, v] of Object.entries(f)) if (Array.isArray(v) && k.length < 20) tatoeba.dados[k] ??= v;
  traducoes.guardar();
  tatoeba.guardar();
}

export { vozOnline } from './plataforma.js';
