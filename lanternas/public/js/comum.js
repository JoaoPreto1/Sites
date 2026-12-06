// Peças comuns: API, vozes, reconhecimento de voz, Hanzi Writer, menu e avisos.

export async function api(caminho, { method = 'GET', body } = {}) {
  const res = await fetch(`/api${caminho}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : {},
    body: body ? JSON.stringify(body) : undefined,
  });
  if (res.status === 204) return null;
  const dados = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(dados.erro ?? 'Algo correu mal');
  return dados;
}

export const dadosIniciais = () => {
  try {
    return JSON.parse(document.getElementById('dados')?.textContent ?? 'null');
  } catch {
    return null;
  }
};

export const esc = (v = '') => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function aviso(texto) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.setAttribute('role', 'status');
  t.textContent = texto;
  document.body.append(t);
  setTimeout(() => t.remove(), 3200);
}

// Cores dos tons no pinyin (cada sílaba com a cor do seu tom)
const MARCAS = ['āēīōūǖ', 'áéíóúǘ', 'ǎěǐǒǔǚ', 'àèìòùǜ'];
export const tomDe = (sil) => {
  for (let t = 0; t < 4; t++) if ([...MARCAS[t]].some((m) => sil.toLowerCase().includes(m))) return t + 1;
  return 5;
};
export function pinyinCor(py = '') {
  // separa em sílabas: cada sílaba acaba numa vogal acentuada + consoantes finais (n, ng, r)
  return esc(py).replace(/[A-Za-zÀ-ɏüÜ]+/g, (palavra) => {
    const silabas = palavra.match(/[^aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜAEIOU]*[aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜAEIOU]+(?:ng|n(?![aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ])|r(?![aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]))?/gi) ?? [palavra];
    return silabas.map((s) => `<span class="tom${tomDe(s)}">${s}</span>`).join('');
  });
}

// ---------- Vozes ----------
let vozes = [];
const carregarVozes = () => (vozes = speechSynthesis.getVoices());
if ('speechSynthesis' in window) {
  carregarVozes();
  speechSynthesis.addEventListener('voiceschanged', carregarVozes);
}

export function escolherVoz(lang = 'zh-CN') {
  const pref = {
    'zh-CN': [/zh[-_]CN/i, /cmn/i],
    'zh-TW': [/zh[-_]TW/i],
    'zh-HK': [/zh[-_]HK/i, /yue/i],
  }[lang] ?? [/zh/i];
  const candidatas = vozes.filter((v) => pref.some((r) => r.test(v.lang)));
  // as vozes naturais (online) soam melhor do que as locais
  return candidatas.find((v) => /natural|online|google/i.test(v.name)) ?? candidatas[0] ?? null;
}

export let velocidade = Number(localStorage.getItem('lanternas.vel') ?? 0.85);
export const definirVelocidade = (v) => {
  velocidade = v;
  try {
    localStorage.setItem('lanternas.vel', String(v));
  } catch {}
};

// Sem voz chinesa no browser: toca a voz online (o servidor guarda cada som em mp3)
let audio = null;
function falarOnline(texto, lang) {
  audio?.pause();
  const l = { 'zh-TW': 'zh-TW', 'zh-HK': 'yue' }[lang] ?? 'zh-CN';
  audio = new Audio(`/api/voz?l=${l}&t=${encodeURIComponent(texto.slice(0, 180))}`);
  audio.playbackRate = velocidade;
  audio.play().catch(() => aviso('Não há voz chinesa no browser nem ligação à voz online.'));
  return { lang, name: 'online' };
}

export function falar(texto, lang = 'zh-CN') {
  if (!('speechSynthesis' in window)) return falarOnline(texto, lang);
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(texto);
  // a voz do browser só serve se for da variante pedida; senão a voz online acerta no sotaque
  const voz = escolherVoz(lang);
  if (!voz) return falarOnline(texto, lang);
  u.voice = voz;
  u.lang = voz.lang;
  u.rate = velocidade;
  speechSynthesis.speak(u);
  return voz;
}

// ---------- Reconhecimento de voz ----------
const Reconhecimento = window.SpeechRecognition || window.webkitSpeechRecognition;
export const temReconhecimento = Boolean(Reconhecimento);
const limparZh = (t) => t.replace(/[\s，。？！、,.?!“”"'：:；;…]/g, '');

export function ouvirMicrofone(lang = 'zh-CN') {
  return new Promise((resolve, reject) => {
    if (!Reconhecimento) return reject(new Error('O reconhecimento de voz precisa do Chrome ou do Edge.'));
    const r = new Reconhecimento();
    r.lang = lang;
    r.maxAlternatives = 5;
    r.interimResults = false;
    let ok = false;
    r.onresult = (e) => {
      ok = true;
      resolve([...e.results[0]].map((a) => a.transcript));
    };
    r.onerror = (e) => reject(new Error(e.error === 'not-allowed' ? 'O microfone não tem permissão.' : e.error === 'no-speech' ? 'Não ouvi nada. Tenta outra vez.' : `Erro: ${e.error}`));
    r.onend = () => !ok && reject(new Error('Não ouvi nada. Tenta outra vez.'));
    r.start();
  });
}

// Compara o que se ouviu com o alvo: devolve { certo, ouvido, parecido }
export async function avaliarFala(alvo) {
  const alternativas = await ouvirMicrofone();
  const a = limparZh(alvo);
  const melhor = alternativas.find((t) => limparZh(t) === a) ?? alternativas.find((t) => limparZh(t).includes(a)) ?? alternativas[0];
  const certo = limparZh(melhor) === a || limparZh(melhor).includes(a);
  // parecido: mesmos caracteres na maioria
  const comuns = [...a].filter((c) => limparZh(melhor).includes(c)).length;
  return { certo, ouvido: melhor, parecido: !certo && comuns / a.length >= 0.5 };
}

// ---------- Hanzi Writer ----------
let carregar = null;
export function hanziWriter() {
  carregar ??= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = '/vendor/hanzi-writer.js';
    s.onload = () => resolve(window.HanziWriter);
    s.onerror = reject;
    document.head.append(s);
  });
  return carregar;
}
export const grelhaSvg = '<svg class="grelha" viewBox="0 0 100 100" aria-hidden="true"><rect x="1" y="1" width="98" height="98" fill="none" stroke="#c8463e" stroke-width="1"/><path d="M0 50h100M50 0v100M0 0l100 100M100 0L0 100" stroke="#c8463e" stroke-width=".5" stroke-dasharray="3 3" opacity=".55"/></svg>';
export const opcoesEscrita = {
  padding: 12,
  strokeColor: '#1b1410',
  radicalColor: '#b4231d',
  outlineColor: '#d9ccb3',
  drawingColor: '#1b1410',
  drawingWidth: 26,
  highlightColor: '#ff6a3d',
  strokeAnimationSpeed: 1.2,
  delayBetweenStrokes: 220,
  charDataLoader: (c, ok, falhou) => fetch(`/hanzi/${encodeURIComponent(c)}.json`).then((r) => (r.ok ? r.json() : Promise.reject(new Error('sem dados')))).then(ok).catch(falhou),
};

// ---------- Botões globais: ouvir e repetir ----------
document.addEventListener('click', async (e) => {
  const falarBtn = e.target.closest('[data-falar]');
  if (falarBtn) {
    const voz = falar(falarBtn.dataset.falar, falarBtn.dataset.voz || 'zh-CN');
    if (voz && falarBtn.dataset.voz && falarBtn.dataset.voz !== 'zh-CN' && !voz.lang.toLowerCase().includes(falarBtn.dataset.voz.slice(3).toLowerCase())) {
      aviso('Não há voz desta variante no browser: estás a ouvir a voz de Pequim.');
    }
    return;
  }
  const rep = e.target.closest('[data-repetir]');
  if (rep) {
    const linha = rep.closest('li, .cartao, .exercicio') ?? rep.parentElement;
    let res = linha.querySelector('.voz-res');
    if (!res) {
      res = document.createElement('div');
      res.className = 'voz-res';
      res.setAttribute('aria-live', 'polite');
      linha.append(res);
    }
    rep.classList.add('ativo');
    res.textContent = 'A ouvir… fala agora.';
    try {
      const { certo, ouvido, parecido } = await avaliarFala(rep.dataset.repetir);
      const { pinyin } = await api(`/pinyin?t=${encodeURIComponent(ouvido)}`);
      res.innerHTML = certo
        ? `<span class="ok">Muito bem!</span> Ouvi «<span class="zh">${esc(ouvido)}</span>» · ${pinyinCor(pinyin)}`
        : `<span class="no">${parecido ? 'Quase.' : 'Ainda não.'}</span> Ouvi «<span class="zh">${esc(ouvido)}</span>» · ${pinyinCor(pinyin)}. Ouve outra vez e repete.`;
    } catch (err) {
      res.textContent = err.message;
    } finally {
      rep.classList.remove('ativo');
    }
  }
});

// ---------- Menu do telemóvel ----------
const menuBtn = document.querySelector('.menu-btn');
const gaveta = document.getElementById('gaveta');
const maisBtn = document.querySelector('.barra-app__mais');
function alternarGaveta(forcar) {
  const aberto = forcar ?? !gaveta.classList.contains('aberta');
  gaveta.classList.toggle('aberta', aberto);
  menuBtn?.setAttribute('aria-expanded', String(aberto));
  maisBtn?.setAttribute('aria-expanded', String(aberto));
}
menuBtn?.addEventListener('click', () => alternarGaveta());
maisBtn?.addEventListener('click', () => alternarGaveta());
document.addEventListener('keydown', (e) => e.key === 'Escape' && alternarGaveta(false));

// ---------- App no telemóvel: service worker e botão de instalar ----------
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  navigator.serviceWorker.register('/sw.js').catch(() => {});
}
let pedidoInstalar = null;
addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  pedidoInstalar = e;
  document.querySelectorAll('[data-instalar]').forEach((b) => (b.hidden = false));
});
document.addEventListener('click', async (e) => {
  if (!e.target.closest('[data-instalar]') || !pedidoInstalar) return;
  pedidoInstalar.prompt();
  await pedidoInstalar.userChoice;
  pedidoInstalar = null;
  document.querySelectorAll('[data-instalar]').forEach((b) => (b.hidden = true));
});

// ---------- Contador de revisões ----------
api('/progresso')
  .then((p) => {
    const b = document.querySelector('[data-revisoes]');
    if (b) b.textContent = p.revisoes;
    const nb = document.querySelector('[data-revisoes-barra]');
    if (nb) {
      nb.textContent = p.revisoes;
      nb.hidden = !p.revisoes;
    }
    document.dispatchEvent(new CustomEvent('progresso', { detail: p }));
  })
  .catch(() => {});

// Traduz para português os textos em inglês marcados com data-en (os significados do dicionário)
export async function traduzirMarcados(raiz = document) {
  const els = [...raiz.querySelectorAll('[data-en]:not([data-pt-feito])')];
  if (!els.length) return;
  const textos = [...new Set(els.map((e) => e.dataset.en))].slice(0, 30);
  try {
    const { traducoes } = await api('/traduzir', { method: 'POST', body: { textos } });
    for (const el of els) {
      const pt = traducoes[el.dataset.en];
      el.dataset.ptFeito = '';
      if (pt && pt.toLowerCase() !== el.dataset.en.toLowerCase()) el.textContent = pt;
    }
  } catch {}
}
