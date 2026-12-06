// Atividades especiais das lições da primária.
import { esc, falar, grelhaSvg, hanziWriter, opcoesEscrita, pinyinCor } from '../comum.js';

// Para ouvir um som do pinyin, a voz lê um carácter que tem esse som
const INICIAIS = [['b', '波', 'bō'], ['p', '坡', 'pō'], ['m', '摸', 'mō'], ['f', '佛', 'fó'], ['d', '得', 'dé'], ['t', '特', 'tè'], ['n', '讷', 'nè'], ['l', '勒', 'lè'], ['g', '哥', 'gē'], ['k', '科', 'kē'], ['h', '喝', 'hē'], ['j', '鸡', 'jī'], ['q', '七', 'qī'], ['x', '西', 'xī'], ['zh', '知', 'zhī'], ['ch', '吃', 'chī'], ['sh', '诗', 'shī'], ['r', '日', 'rì'], ['z', '资', 'zī'], ['c', '次', 'cì'], ['s', '思', 'sī']];
const FINAIS = [['a', '啊', 'ā'], ['o', '喔', 'ō'], ['e', '鹅', 'é'], ['i', '衣', 'yī'], ['u', '乌', 'wū'], ['ü', '鱼', 'yú'], ['ai', '爱', 'ài'], ['ao', '奥', 'ào'], ['ou', '欧', 'ōu'], ['an', '安', 'ān'], ['en', '恩', 'ēn'], ['ang', '昂', 'áng'], ['eng', '灯', 'dēng'], ['ong', '东', 'dōng'], ['er', '二', 'èr']];
const DICAS = {
  zh: 'como “dj”, com a língua enrolada para trás',
  ch: 'como “tch”, com a língua enrolada',
  sh: 'como “ch” de chave, com a língua enrolada',
  r: 'entre o “j” de já e o “r” inglês',
  z: 'como “dz”',
  c: 'como “ts” de tsé-tsé, com sopro',
  s: 'como “s” de sapo',
  j: 'como “dj” com um sorriso',
  q: 'como “tch” com um sorriso e sopro',
  x: 'como “ch” com um sorriso',
  h: 'como o “j” espanhol, raspado na garganta',
  e: 'um “â” fechado, como no fim de “de” em Lisboa',
  ü: '“i” com os lábios em bico',
};

const botoesSons = (lista) =>
  `<div class="sons">${lista.map(([s, c, py]) => `<button type="button" class="som" data-falar="${c}" title="${esc(DICAS[s] ?? '')}"><b>${s}</b><small>${pinyinCor(py)} <span class="zh">${c}</span></small></button>`).join('')}</div>`;

const curva = (t) =>
  `<svg viewBox="0 0 100 60" aria-hidden="true"><path d="M0 12h100M0 24h100M0 36h100M0 48h100" stroke="rgba(255,255,255,.08)"/><path d="${['M8 10 L92 10', 'M8 36 L92 10', 'M8 26 L40 50 L92 16', 'M8 8 L92 52', 'M40 34 L60 34'][t - 1]}" fill="none" stroke="var(--t${Math.min(t, 4)})" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// Mãos para contar: dedos esticados (polegar, indicador, médio, anelar, mindinho)
const MAOS = {
  1: [0, 1, 0, 0, 0], 2: [0, 1, 1, 0, 0], 3: [0, 0, 1, 1, 1], 4: [0, 1, 1, 1, 1], 5: [1, 1, 1, 1, 1],
  6: [1, 0, 0, 0, 1], 7: 'pinça', 8: [1, 1, 0, 0, 0], 9: 'gancho', 10: 'punho',
};
function mao(n) {
  const f = MAOS[n];
  const dedo = (x, h, on, rot = 0) => `<rect x="${x}" y="${on ? 60 - h : 52}" width="11" height="${on ? h : 10}" rx="5.5" fill="${on ? 'var(--ouro2)' : 'rgba(255,217,160,.35)'}" transform="rotate(${rot} ${x + 5} 62)"/>`;
  let dedos = '';
  if (Array.isArray(f)) {
    dedos = dedo(10, 26, f[0], -35) + dedo(28, 40, f[1]) + dedo(42, 44, f[2]) + dedo(56, 40, f[3]) + dedo(70, 32, f[4]);
  } else if (f === 'pinça') {
    dedos = `<path d="M30 60 L44 22 L58 60" fill="none" stroke="var(--ouro2)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
  } else if (f === 'gancho') {
    dedos = `<path d="M34 60 V30 Q34 20 44 22 Q52 24 48 34" fill="none" stroke="var(--ouro2)" stroke-width="10" stroke-linecap="round"/>`;
  }
  return `<svg viewBox="0 0 90 100" aria-hidden="true">${dedos}<rect x="22" y="56" width="62" height="38" rx="16" fill="${f === 'punho' ? 'var(--laranja)' : 'var(--ouro2)'}"/></svg>`;
}

const TRACOS = [
  ['横', 'héng', 'horizontal', '一'],
  ['竖', 'shù', 'vertical', '十'],
  ['撇', 'piě', 'descendente para a esquerda', '人'],
  ['捺', 'nà', 'descendente para a direita', '八'],
  ['点', 'diǎn', 'ponto', '小'],
  ['提', 'tí', 'ascendente', '江'],
  ['折', 'zhé', 'com dobra', '口'],
  ['钩', 'gōu', 'com gancho', '了'],
];

const BLOCOS = [
  [['木', '木'], '林', 'lín', 'bosque'],
  [['木', '木', '木'], '森', 'sēn', 'floresta'],
  [['女', '子'], '好', 'hǎo', 'bom'],
  [['日', '月'], '明', 'míng', 'brilhante'],
  [['亻', '木'], '休', 'xiū', 'descansar'],
  [['人', '人'], '从', 'cóng', 'seguir'],
  [['火', '火'], '炎', 'yán', 'escaldante'],
  [['女', '马'], '妈', 'mā', 'mãe'],
  [['口', '口', '口'], '品', 'pǐn', 'produto, provar'],
  [['田', '力'], '男', 'nán', 'homem'],
];

export async function atividade(tipo, alvo, L) {
  if (tipo === 'pinyin') {
    alvo.innerHTML = `<section class="bloco"><h2 class="t2">As 21 iniciais</h2><p class="muted">Toca para ouvir. Passa o rato para ver como se diz.</p>${botoesSons(INICIAIS)}<h2 class="t2" style="margin-top:24px">As finais mais usadas</h2>${botoesSons(FINAIS)}<p class="muted" style="margin-top:14px">A tabela completa de todas as sílabas está em <a href="/pinyin#tabela">Pinyin e tons</a>.</p></section>`;
  }
  if (tipo === 'tons') {
    const ma = [['妈', 'mā', 'mãe'], ['麻', 'má', 'cânhamo'], ['马', 'mǎ', 'cavalo'], ['骂', 'mà', 'ralhar'], ['吗', 'ma', 'pergunta']];
    alvo.innerHTML = `<section class="bloco"><h2 class="t2">Ouve as cinco melodias</h2><div class="tons">${ma.map(([c, py, pt], i) => `<button type="button" class="tom" data-falar="${c}">${curva(i + 1)}<b>${pinyinCor(py)} <span class="zh">${c}</span></b><small>${i < 4 ? `${i + 1}.º tom` : 'tom neutro'} · ${pt}</small></button>`).join('')}</div><p class="muted" style="margin-top:14px">Treina mais no <a href="/pinyin#ditado">ditado de tons</a> e no <a href="/pinyin#espelho">espelho de voz</a>.</p></section>`;
  }
  if (tipo === 'dedos') {
    const nomes = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
    const py = ['yī', 'èr', 'sān', 'sì', 'wǔ', 'liù', 'qī', 'bā', 'jiǔ', 'shí'];
    alvo.innerHTML = `<section class="bloco"><h2 class="t2">Contar com uma mão</h2><div class="maos">${nomes.map((c, i) => `<button type="button" class="mao" data-falar="${c}">${mao(i + 1)}<b class="zh">${c}</b><small>${i + 1} · ${pinyinCor(py[i])}</small></button>`).join('')}</div></section>`;
  }
  if (tipo === 'tracos') {
    alvo.innerHTML = `<section class="bloco"><h2 class="t2">Os oito traços</h2><div class="tracos">${TRACOS.map(([n, py, pt, c]) => `<button type="button" class="traco" data-c="${c}"><span class="quadro mini">${grelhaSvg}</span><b class="zh">${n}</b><small>${pinyinCor(py)} · ${pt}</small></button>`).join('')}</div></section>`;
    const HW = await hanziWriter();
    alvo.querySelectorAll('.traco').forEach((b) => {
      const w = HW.create(b.querySelector('.quadro'), b.dataset.c, { ...opcoesEscrita, width: 110, height: 110, padding: 8 });
      b.addEventListener('click', () => w.animateCharacter());
    });
  }
  if (tipo === 'blocos') {
    alvo.innerHTML = `<section class="bloco"><h2 class="t2">Junta as peças</h2><p class="muted">Toca numa conta para ouvir o resultado.</p><div class="contas">${BLOCOS.map(([pecas, r, py, pt]) => `<button type="button" class="conta" data-falar="${r}"><span class="zh">${pecas.join(' + ')} =</span> <b class="zh">${r}</b><small>${pinyinCor(py)} · ${pt}</small></button>`).join('')}</div><p class="muted" style="margin-top:14px">Monta mais em <a href="/radicais">Radicais e peças</a>.</p></section>`;
  }
  if (tipo === 'radicais') {
    alvo.innerHTML = `<section class="bloco"><p class="muted">Os 32 radicais mais úteis, com exemplos, estão em <a href="/radicais">Radicais e peças</a>.</p></section>`;
  }
}
