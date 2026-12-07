import { api, aviso, esc, falar, pinyinCor, tomDe } from '../comum.js';

// ---------- Acentos do pinyin ----------
const ACENTOS = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' };
export function marcar(sil, tom) {
  const s = sil.replace(/v/g, 'ü');
  if (tom < 1 || tom > 4) return s;
  // regra: a ou e levam o acento; em “ou” vai no o; senão vai na última vogal
  let i = s.search(/[ae]/);
  if (i < 0) i = s.indexOf('ou');
  if (i < 0) {
    const vs = [...s.matchAll(/[iouü]/g)];
    i = vs.length ? vs[vs.length - 1].index : -1;
  }
  if (i < 0) return s;
  return s.slice(0, i) + ACENTOS[s[i]][tom - 1] + s.slice(i + 1);
}

// ---------- Tabela ----------
const INICIAIS = ['', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'zh', 'ch', 'sh', 'r', 'z', 'c', 's'];
const FINAIS = ['a', 'o', 'e', '-i', 'er', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'i', 'ia', 'ie', 'iao', 'iu', 'ian', 'in', 'iang', 'ing', 'iong', 'u', 'ua', 'uo', 'uai', 'ui', 'uan', 'un', 'uang', 'ueng', 'ü', 'üe', 'üan', 'ün'];
const SEM_INICIAL = { yi: 'i', ya: 'ia', ye: 'ie', yao: 'iao', you: 'iu', yan: 'ian', yin: 'in', yang: 'iang', ying: 'ing', yong: 'iong', wu: 'u', wa: 'ua', wo: 'uo', wai: 'uai', wei: 'ui', wan: 'uan', wen: 'un', wang: 'uang', weng: 'ueng', yu: 'ü', yue: 'üe', yuan: 'üan', yun: 'ün' };

function partir(s) {
  if (SEM_INICIAL[s]) return ['', SEM_INICIAL[s]];
  const ini = ['zh', 'ch', 'sh'].find((x) => s.startsWith(x)) ?? (INICIAIS.includes(s[0]) ? s[0] : '');
  let fin = s.slice(ini.length).replace(/v/g, 'ü');
  if (['j', 'q', 'x'].includes(ini)) fin = fin.replace(/^u/, 'ü');
  if (fin === 'i' && ['zh', 'ch', 'sh', 'r', 'z', 'c', 's'].includes(ini)) fin = '-i';
  return [ini, fin];
}

const caixaTabela = document.querySelector('[data-tabela]');
let silabas = {};
let tomAtual = 1;

function desenharTabela() {
  const grelha = new Map();
  const usadas = new Set();
  for (const s of Object.keys(silabas).filter((x) => x !== "biang")) {
    const [ini, fin] = partir(s);
    if (!FINAIS.includes(fin)) continue;
    grelha.set(`${ini}|${fin}`, s);
    usadas.add(fin);
  }
  const cols = FINAIS.filter((f) => usadas.has(f));
  caixaTabela.innerHTML = `<table><thead><tr><th scope="col"><span class="sr">Inicial</span></th>${cols.map((f) => `<th scope="col">${f === '-i' ? 'i' : f}</th>`).join('')}</tr></thead><tbody>${INICIAIS.map(
    (ini) =>
      `<tr><th scope="row">${ini || '—'}</th>${cols
        .map((f) => {
          const s = grelha.get(`${ini}|${f}`);
          if (!s) return '<td></td>';
          const c = silabas[s][tomAtual];
          const txt = marcar(s, tomAtual);
          return c ? `<td><button type="button" data-falar="${c}" aria-label="${txt}, como em ${c}"><span class="tom${tomAtual}">${txt}</span></button></td>` : "<td></td>";
        })
        .join('')}</tr>`,
  ).join('')}</tbody></table>`;
}

api('/silabas')
  .then((d) => {
    silabas = d.silabas;
    desenharTabela();
  })
  .catch(() => (caixaTabela.textContent = 'Não consegui carregar a tabela.'));

document.querySelectorAll('[data-tom]').forEach((b) =>
  b.addEventListener('click', () => {
    tomAtual = Number(b.dataset.tom);
    document.querySelectorAll('[data-tom]').forEach((x) => x.classList.toggle('on', x === b));
    desenharTabela();
  }),
);

// ---------- Os quatro tons ----------
const CURVAS = ['M8 10 L92 10', 'M8 40 L92 10', 'M8 26 L40 52 L92 14', 'M8 8 L92 52', 'M40 36 L60 36'];
const curva = (t) => `<svg viewBox="0 0 100 60" aria-hidden="true"><path d="M0 12h100M0 24h100M0 36h100M0 48h100" stroke="rgba(255,255,255,.08)"/><path d="${CURVAS[t - 1]}" fill="none" stroke="var(--t${Math.min(t, 4)}, #ccc)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const TONS = [
  ['1.º tom · alto e plano', 'Como quem canta uma nota comprida: “mããã”.', '妈', 'mā', 'mãe'],
  ['2.º tom · a subir', 'Como uma pergunta surpreendida: “Ã?!”', '麻', 'má', 'cânhamo'],
  ['3.º tom · desce e sobe', 'Desce até ao fundo da voz. Na prática, quase sempre só desce e fica baixo.', '马', 'mǎ', 'cavalo'],
  ['4.º tom · a cair', 'Seco e decidido, como uma ordem: “Não!”', '骂', 'mà', 'ralhar'],
  ['Tom neutro', 'Curto e leve, sem esforço. Aparece em partículas como 吗 e 的.', '吗', 'ma', 'partícula de pergunta'],
];
document.querySelector('[data-tons]').innerHTML = TONS.map(
  ([t, d, c, py, pt], i) => `<div class="tom">${curva(i + 1)}<b>${t}</b><small>${d}</small><button class="btn sec" type="button" data-falar="${c}"><span class="zh">${c}</span> ${pinyinCor(py)} · ${pt}</button></div>`,
).join('') ;

// ---------- Ditado de tons ----------
const caixaDitado = document.querySelector('[data-ditado]');
const silabasDe = (py) => py.match(/[^aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]*[aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+(?:ng|n(?![aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ])|r(?![aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]))?/gi) ?? [];
const ditado = { fila: [], pos: 0, certas: 0, total: 0, fase: 1 };

async function encherDitado() {
  const nivel = Math.min(3, ditado.fase);
  const { palavras } = await api(`/palavras?hsk=${nivel}&n=40${ditado.fase === 1 ? '&chars=true' : ''}`);
  ditado.fila = palavras
    .map((w) => ({ ...w, tons: silabasDe(w.p.replace(/\s/g, '')).map(tomDe) }))
    .filter((w) => w.tons.length === (ditado.fase === 1 ? 1 : 2) && w.tons.every((t) => t < 5) && [...w.s].length === w.tons.length);
  ditado.pos = 0;
}

function opcoesDe(tons) {
  if (tons.length === 1) return [[1], [2], [3], [4]];
  const certa = tons.join('');
  const set = new Set([certa]);
  while (set.size < 4) set.add(`${1 + Math.floor(Math.random() * 4)}${1 + Math.floor(Math.random() * 4)}`);
  return [...set].sort().map((x) => [...x].map(Number));
}

async function proximoDitado() {
  if (ditado.pos >= ditado.fila.length) await encherDitado();
  const w = ditado.fila[ditado.pos++];
  if (!w) return;
  const nomes = ['1.º', '2.º', '3.º', '4.º'];
  caixaDitado.innerHTML = `<p class="k">${ditado.fase === 1 ? 'Sílabas soltas' : 'Palavras de duas sílabas'} · ${ditado.certas} de ${ditado.total} certas</p>
    <button class="btn" type="button" data-ouvir-ditado>Ouvir outra vez</button>
    <div class="opcoes" role="group" aria-label="Qual é o tom?">${opcoesDe(w.tons)
      .map((o) => `<button type="button" data-op="${o.join('')}">${o.length === 1 ? `${nomes[o[0] - 1]} tom` : o.map((t) => curvaMini(t)).join(' ')}<span class="sr">${o.join(' e ')}</span></button>`)
      .join('')}</div>
    <div class="ditado__res" aria-live="polite"></div>
    <div class="escrever__acoes"><button class="btn sec" type="button" data-fase>${ditado.fase === 1 ? 'Passar a palavras de duas sílabas' : 'Voltar às sílabas soltas'}</button></div>`;
  const ouvirW = () => falar(w.s);
  setTimeout(ouvirW, 250);
  caixaDitado.querySelector('[data-ouvir-ditado]').onclick = ouvirW;
  caixaDitado.querySelector('[data-fase]').onclick = async () => {
    ditado.fase = ditado.fase === 1 ? 2 : 1;
    await encherDitado();
    proximoDitado();
  };
  caixaDitado.querySelectorAll('[data-op]').forEach((b) =>
    b.addEventListener('click', () => {
      if (caixaDitado.querySelector('.certa')) return;
      const ok = b.dataset.op === w.tons.join('');
      ditado.total++;
      if (ok) ditado.certas++;
      b.classList.add(ok ? 'certa' : 'errada');
      caixaDitado.querySelector(`[data-op="${w.tons.join('')}"]`).classList.add('certa');
      caixaDitado.querySelector('.ditado__res').innerHTML = `<div class="zh" style="font-size:54px">${esc(w.s)}</div><div>${pinyinCor(w.p)} · <span data-sig>${esc(w.pt ?? w.m)}</span></div><button class="btn" type="button" data-seguinte>Seguinte</button>`;
      if (!w.pt)
        api('/traduzir', { method: 'POST', body: { textos: [w.m] } })
          .then(({ traducoes }) => {
            const el = caixaDitado.querySelector('[data-sig]');
            if (el && traducoes[w.m]) el.textContent = traducoes[w.m];
          })
          .catch(() => {});
      caixaDitado.querySelector('[data-seguinte]').onclick = proximoDitado;
      caixaDitado.querySelector('[data-seguinte]').focus();
    }),
  );
}
function curvaMini(t) {
  return `<svg viewBox="0 0 100 60" width="44" height="26" aria-hidden="true"><path d="${CURVAS[t - 1]}" fill="none" stroke="var(--t${t})" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
caixaDitado.innerHTML = '<button class="btn" type="button" data-comecar>Começar o ditado</button>';
caixaDitado.querySelector('[data-comecar]').onclick = async () => {
  await encherDitado();
  proximoDitado();
};

// ---------- Espelho de voz ----------
const caixaEspelho = document.querySelector('[data-espelho]');
const ALVOS = [['妈', 'mā', 1], ['麻', 'má', 2], ['马', 'mǎ', 3], ['骂', 'mà', 4], ['书', 'shū', 1], ['学', 'xué', 2], ['好', 'hǎo', 3], ['是', 'shì', 4]];
let alvo = ALVOS[0];
caixaEspelho.innerHTML = `<div class="tom-escolha" role="group" aria-label="Sílaba">${ALVOS.map(([c, py], i) => `<button type="button" data-alvo="${i}"${i === 0 ? ' class="on"' : ''}><span class="zh">${c}</span> ${py}</button>`).join('')}</div>
  <canvas width="720" height="240" aria-label="Curva do tom: a linha larga é a certa, a fina é a tua voz"></canvas>
  <div class="escrever__acoes"><button class="btn sec" type="button" data-espelho-ouvir>Ouvir o modelo</button><button class="btn" type="button" data-gravar>Gravar a minha voz</button><button class="btn sec" type="button" data-testar-mic>Testar o microfone</button></div>
  <p class="muted" data-espelho-msg aria-live="polite">A curva larga mostra o tom certo. Grava e compara a forma da tua linha.</p>`;
const cv = caixaEspelho.querySelector('canvas');
const g = cv.getContext('2d');
const corTom = (t) => getComputedStyle(document.documentElement).getPropertyValue(`--t${t}`).trim() || '#ffb36b';

function desenharEspelho(voz = []) {
  const W = cv.width;
  const H = cv.height;
  g.clearRect(0, 0, W, H);
  g.strokeStyle = 'rgba(255,255,255,.08)';
  g.lineWidth = 1;
  for (let i = 1; i < 5; i++) {
    g.beginPath();
    g.moveTo(0, (H * i) / 5);
    g.lineTo(W, (H * i) / 5);
    g.stroke();
  }
  // curva modelo (escala de 1 a 5, como nos manuais chineses)
  const modelos = { 1: [5, 5], 2: [3, 5], 3: [2, 1, 4], 4: [5, 1] };
  const m = modelos[alvo[2]];
  const y = (v) => H - ((v - 0.5) / 5) * H;
  g.strokeStyle = corTom(alvo[2]);
  g.globalAlpha = 0.35;
  g.lineWidth = 22;
  g.lineCap = g.lineJoin = 'round';
  g.beginPath();
  m.forEach((v, i) => {
    const x = 60 + (i / (m.length - 1)) * (W - 120);
    i ? g.lineTo(x, y(v)) : g.moveTo(x, y(v));
  });
  g.stroke();
  g.globalAlpha = 1;
  if (!voz.length) return;
  // a voz: semitons em relação ao meio da gama da pessoa (cerca de 1 nível por 2,5 semitons)
  const validos = voz.filter((v) => v);
  if (validos.length < 4) return;
  const st = validos.map((f) => 12 * Math.log2(f));
  const min = Math.min(...st);
  const max = Math.max(...st);
  const meio = (min + max) / 2;
  g.strokeStyle = '#fff';
  g.lineWidth = 4;
  g.beginPath();
  let primeiro = true;
  const ini = voz.findIndex(Boolean);
  const fim = voz.length - [...voz].reverse().findIndex(Boolean);
  for (let i = ini; i < fim; i++) {
    if (!voz[i]) continue;
    const x = 60 + ((i - ini) / Math.max(1, fim - ini - 1)) * (W - 120);
    const v = 3 + (12 * Math.log2(voz[i]) - meio) / 2.5;
    const yy = y(Math.max(0.6, Math.min(5.4, v)));
    primeiro ? g.moveTo(x, yy) : g.lineTo(x, yy);
    primeiro = false;
  }
  g.stroke();
}
desenharEspelho();

caixaEspelho.querySelectorAll('[data-alvo]').forEach((b) =>
  b.addEventListener('click', () => {
    alvo = ALVOS[Number(b.dataset.alvo)];
    caixaEspelho.querySelectorAll('[data-alvo]').forEach((x) => x.classList.toggle('on', x === b));
    desenharEspelho();
  }),
);
caixaEspelho.querySelector('[data-espelho-ouvir]').onclick = () => falar(alvo[0]);

// Deteção da altura da voz: autocorrelação normalizada (método de McLeod), que funciona também com microfones baixos
function altura(buf, taxa) {
  const N = buf.length;
  let rms = 0;
  for (const v of buf) rms += v * v;
  if (Math.sqrt(rms / N) < 0.004) return 0;
  const minL = Math.floor(taxa / 600);
  const maxL = Math.min(Math.floor(taxa / 65), N - 2);
  const nsdf = new Float32Array(maxL + 2);
  let max = 0;
  for (let l = minL; l <= maxL + 1; l++) {
    let ac = 0;
    let m = 0;
    for (let i = 0; i < N - l; i++) {
      ac += buf[i] * buf[i + l];
      m += buf[i] * buf[i] + buf[i + l] * buf[i + l];
    }
    nsdf[l] = m ? (2 * ac) / m : 0;
    if (l <= maxL) max = Math.max(max, nsdf[l]);
  }
  // pouco periódico: é ruído, não é voz
  if (max < 0.5) return 0;
  for (let l = minL + 1; l <= maxL; l++) {
    if (nsdf[l] >= 0.85 * max && nsdf[l] >= nsdf[l - 1] && nsdf[l] >= nsdf[l + 1]) {
      const d = nsdf[l - 1] - 2 * nsdf[l] + nsdf[l + 1];
      return taxa / (l + (d ? (0.5 * (nsdf[l - 1] - nsdf[l + 1])) / d : 0));
    }
  }
  return 0;
}

caixaEspelho.querySelector('[data-gravar]').onclick = async (e) => {
  const btn = e.currentTarget;
  const msg = caixaEspelho.querySelector('[data-espelho-msg]');
  if (!navigator.mediaDevices?.getUserMedia) return aviso('Este endereço não pode usar o microfone.');
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  // o AudioContext cria-se ainda dentro do toque: no telemóvel, depois do pedido de permissão ficaria parado
  const ctx = new AudioContext();
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: true } });
  } catch (err) {
    ctx.close();
    return aviso(err.name === 'NotFoundError' ? 'Não encontrei nenhum microfone.' : err.name === 'NotReadableError' ? 'O microfone está a ser usado por outra app.' : 'O microfone está bloqueado: permite-o no cadeado ao lado do endereço.');
  }
  await ctx.resume();
  btn.disabled = true;
  msg.textContent = `Diz “${alvo[1]}” agora…`;
  const fonte = ctx.createMediaStreamSource(stream);
  const an = ctx.createAnalyser();
  an.fftSize = 2048;
  fonte.connect(an);
  const buf = new Float32Array(an.fftSize);
  const voz = [];
  const inicio = performance.now();
  await new Promise((fim) => {
    const passo = () => {
      an.getFloatTimeDomainData(buf);
      const f = altura(buf, ctx.sampleRate);
      voz.push(f > 65 && f < 600 ? f : 0);
      desenharEspelho(voz);
      if (performance.now() - inicio < 2500) requestAnimationFrame(passo);
      else fim();
    };
    passo();
  });
  stream.getTracks().forEach((t) => t.stop());
  ctx.close();
  btn.disabled = false;
  msg.innerHTML = voz.filter(Boolean).length < 4 ? 'Não ouvi bem. Fala mais perto do microfone. <button class="btn sec mini" type="button" data-testar-mic>Testar o microfone</button>' : 'Compara a tua linha branca com a curva larga. A forma é o que importa, não a altura.';
};

// ---------- Sons difíceis ----------
const PARES = [
  ['zh · z · j', 'Três “dj” diferentes: zh com a língua enrolada para trás, z com a ponta nos dentes, j com um sorriso.', [['知', 'zhī', 'saber'], ['资', 'zī', 'recursos'], ['鸡', 'jī', 'galinha']]],
  ['ch · c · q', 'O mesmo, com sopro: ch enrolado, c como “ts”, q como “tch” a sorrir.', [['吃', 'chī', 'comer'], ['次', 'cì', 'vez'], ['七', 'qī', 'sete']]],
  ['sh · s · x', 'sh enrolado, s normal, x como “ch” de chave a sorrir.', [['是', 'shì', 'ser'], ['四', 'sì', 'quatro'], ['西', 'xī', 'oeste']]],
  ['ü e u', 'Para o ü diz “i” e põe os lábios em bico. Depois de j, q, x e y escreve-se u mas lê-se ü.', [['女', 'nǚ', 'mulher'], ['努', 'nǔ', 'esforçar-se'], ['绿', 'lǜ', 'verde'], ['路', 'lù', 'estrada']]],
  ['b/p · d/t · g/k', 'Não é surdo contra sonoro como em português: o p, o t e o k levam um sopro forte; o b, o d e o g não.', [['爸', 'bà', 'pai'], ['怕', 'pà', 'ter medo'], ['大', 'dà', 'grande'], ['他', 'tā', 'ele']]],
  ['O e e o r', 'O e é um “â” fechado, lá atrás na garganta. O r fica entre o j de “já” e o r inglês.', [['饿', 'è', 'ter fome'], ['车', 'chē', 'carro'], ['日', 'rì', 'dia'], ['热', 'rè', 'calor']]],
  ['-n e -ng', 'O -n acaba com a língua nos dentes; o -ng acaba lá atrás, como em “manga” sem o a.', [['山', 'shān', 'montanha'], ['伤', 'shāng', 'ferida'], ['新', 'xīn', 'novo'], ['星', 'xīng', 'estrela']]],
  ['-en e -eng', 'Repara como o “eng” soa mais aberto e lá atrás.', [['门', 'mén', 'porta'], ['梦', 'mèng', 'sonho'], ['很', 'hěn', 'muito'], ['冷', 'lěng', 'frio']]],
  ['O h', 'Nunca é mudo: é raspado na garganta, como o j espanhol.', [['好', 'hǎo', 'bom'], ['喝', 'hē', 'beber'], ['和', 'hé', 'e'], ['黑', 'hēi', 'preto']]],
];
document.querySelector('[data-pares]').innerHTML = PARES.map(
  ([t, d, ex]) => `<div class="par"><h3>${t}</h3><p>${d}</p><ul>${ex.map(([c, py, pt]) => `<li><button class="ic-btn ouvir" type="button" data-falar="${c}" aria-label="Ouvir ${c}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></button><span class="zh">${c}</span>${pinyinCor(py)} <small class="muted">${pt}</small></li>`).join('')}</ul></div>`,
).join('');
