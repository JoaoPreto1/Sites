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
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  const l = { 'zh-TW': 'zh-TW', 'zh-HK': 'yue' }[lang] ?? 'zh-CN';
  audio = new Audio(`/api/voz?l=${l}&t=${encodeURIComponent(texto.slice(0, 180))}`);
  audio.playbackRate = velocidade;
  audio.play().catch(() => aviso('Não há voz chinesa no browser nem ligação à voz online.'));
  return { lang, name: 'online' };
}

export function falar(texto, lang = 'zh-CN') {
  // pára sempre o som anterior, venha ele da voz do browser ou da voz online (que pode chegar atrasada)
  if (audio) {
    audio.pause();
    audio.removeAttribute('src');
    audio = null;
  }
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

// ---------- Microfone e reconhecimento de voz ----------
// O reconhecimento de voz (Chrome, Edge, Chrome do Android) manda o som para o Google, por isso precisa de internet.
// Sem ele (Firefox, sem rede) há o modo "gravar e comparar": gravas-te e ouves-te logo a seguir ao modelo.
const Reconhecimento = window.SpeechRecognition || window.webkitSpeechRecognition;
export const temReconhecimento = Boolean(Reconhecimento);
const noTelemovel = matchMedia('(pointer: coarse)').matches;
const limparZh = (t) => t.replace(/[\s，。？！、,.?!“”"'：:；;…]/g, '');

const COMO_PERMITIR = noTelemovel
  ? 'No Chrome do telemóvel: toca no cadeado (ou no ⓘ) ao lado do endereço > Permissões > Microfone > Permitir.'
  : 'Clica no cadeado ao lado do endereço > Microfone > Permitir, e recarrega a página.';
const COMO_ESCOLHER = noTelemovel ? '' : ' No Windows, escolhe o microfone certo em Definições > Sistema > Som > Entrada.';
const MENSAGENS = {
  'not-allowed': `O microfone está bloqueado. ${COMO_PERMITIR}`,
  'service-not-allowed': noTelemovel ? 'O reconhecimento de voz está desligado no telemóvel: confirma que a app Google está instalada e ativa.' : 'Este browser não deixa usar o reconhecimento de voz. Usa o Chrome ou o Edge.',
  'audio-capture': `Não encontrei nenhum microfone a funcionar.${COMO_ESCOLHER}`,
  network: 'O reconhecimento de voz precisa de internet. Sem rede, usa “Gravar e comparar”.',
  'no-speech': 'Não ouvi nada. Fala logo a seguir ao sinal, mais perto do microfone.',
  'language-not-supported': 'Este browser não reconhece chinês. Usa o Chrome ou o Edge.',
  aborted: 'Parei de ouvir.',
  'sem-reconhecimento': 'Este browser não tem reconhecimento de voz (usa o Chrome ou o Edge). Podes gravar-te e comparar.',
  NotAllowedError: `O microfone está bloqueado. ${COMO_PERMITIR}`,
  NotFoundError: `Não encontrei nenhum microfone.${COMO_ESCOLHER}`,
  NotReadableError: 'O microfone está a ser usado por outra app (uma chamada, o Discord…). Fecha-a e tenta outra vez.',
  'sem-acesso': 'Este endereço não pode usar o microfone. Abre o Lanternas em localhost ou na app instalada.',
};
// erros em que vale a pena oferecer o modo "gravar e comparar"
const SEM_RECONHECIMENTO = ['sem-reconhecimento', 'network', 'service-not-allowed', 'language-not-supported'];

export class ErroMicrofone extends Error {
  constructor(codigo) {
    super(MENSAGENS[codigo] ?? `O microfone deu um erro (${codigo}).`);
    this.codigo = codigo;
  }
}

// Pede o microfone uma vez (assim o browser mostra o pedido de permissão e sabe-se logo se há microfone)
let microfoneOk = false;
async function pedirMicrofone() {
  if (microfoneOk) return;
  if (!navigator.mediaDevices?.getUserMedia) throw new ErroMicrofone('sem-acesso');
  try {
    const s = await navigator.mediaDevices.getUserMedia({ audio: true });
    // larga logo o microfone: no Android o reconhecimento falha se outra coisa o estiver a usar
    s.getTracks().forEach((t) => t.stop());
    microfoneOk = true;
  } catch (err) {
    throw new ErroMicrofone(err.name in MENSAGENS ? err.name : 'audio-capture');
  }
}

let aOuvir = null;
export async function ouvirMicrofone(lang = 'zh-CN', { aoOuvir } = {}) {
  if (!Reconhecimento) throw new ErroMicrofone('sem-reconhecimento');
  // a voz do modelo a tocar estraga o reconhecimento (e no Android chega a pará-lo)
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  audio?.pause();
  await pedirMicrofone();
  aOuvir?.abort();
  return new Promise((resolve, reject) => {
    const r = new Reconhecimento();
    aOuvir = r;
    r.lang = lang;
    r.maxAlternatives = 5;
    r.interimResults = true;
    r.continuous = false;
    let finais = null;
    let parcial = '';
    let erro = null;
    // se a pessoa não parar de falar (ou houver barulho), pára ao fim de 8 segundos
    const limite = setTimeout(() => r.stop(), 8000);
    r.onresult = (e) => {
      const res = e.results[e.results.length - 1];
      if (res.isFinal) finais = [...res].map((a) => a.transcript);
      else {
        parcial = res[0].transcript;
        aoOuvir?.(parcial);
      }
    };
    r.onerror = (e) => (erro = e.error);
    r.onend = () => {
      clearTimeout(limite);
      if (aOuvir === r) aOuvir = null;
      if (finais?.length) resolve(finais);
      else if (parcial) resolve([parcial]);
      else reject(new ErroMicrofone(erro ?? 'no-speech'));
    };
    try {
      r.start();
    } catch {
      clearTimeout(limite);
      reject(new ErroMicrofone('aborted'));
    }
  });
}

// Pinyin sem tons e com tons, só letras (para comparar o que se disse com o que se queria)
const semTons = (p = '') => p.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]/g, '');
const soLetras = (p = '') => p.normalize('NFC').toLowerCase().replace(/[^\p{L}]/gu, '');
// igual, ou o alvo dentro do que se ouviu (só para alvos compridos, para "ma" não contar dentro de "shima")
const bate = (ouvido, alvo, minimo) => Boolean(ouvido && alvo) && (ouvido === alvo || (alvo.length >= minimo && ouvido.includes(alvo)));

// Compara o que se ouviu com o alvo pelos caracteres e pelo som (o chinês tem muitos caracteres com o mesmo som)
export async function avaliarFala(alvo, opcoes) {
  const alternativas = (await ouvirMicrofone('zh-CN', opcoes)).map((t) => t.trim()).filter(Boolean);
  const pinyinDe = (t) => api(`/pinyin?t=${encodeURIComponent(t)}`).then((r) => r.pinyin).catch(() => '');
  const [pAlvo, ...pOuvidos] = await Promise.all([alvo, ...alternativas].map(pinyinDe));
  const a = limparZh(alvo);
  const avaliadas = alternativas.map((t, i) => {
    const z = limparZh(t);
    const p = pOuvidos[i];
    // 4: os mesmos caracteres; 3: outros caracteres com o mesmo som e os mesmos tons; 2: o mesmo som com outros tons; 1: metade dos caracteres
    const nota = bate(z, a, 2) ? 4 : bate(soLetras(p), soLetras(pAlvo), 4) ? 3 : bate(semTons(p), semTons(pAlvo), 4) ? 2 : [...a].filter((c) => z.includes(c)).length / a.length >= 0.5 ? 1 : 0;
    return { t, p, nota };
  });
  const melhor = avaliadas.sort((x, y) => y.nota - x.nota)[0] ?? { t: '', p: '', nota: 0 };
  return { certo: melhor.nota >= 3, sonsCertos: melhor.nota === 2, parecido: melhor.nota === 1, ouvido: melhor.t, pinyinOuvido: melhor.p, pinyinAlvo: pAlvo };
}

// Gravar e comparar: grava 3 segundos e toca o modelo seguido da tua gravação
export async function gravarComparar(texto, caixa) {
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) throw new ErroMicrofone('sem-acesso');
  let s;
  try {
    s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
  } catch (err) {
    throw new ErroMicrofone(err.name in MENSAGENS ? err.name : 'audio-capture');
  }
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  const partes = [];
  const rec = new MediaRecorder(s);
  rec.ondataavailable = (e) => e.data.size && partes.push(e.data);
  const parado = new Promise((ok) => (rec.onstop = ok));
  rec.start();
  for (let n = 3; n > 0; n--) {
    caixa.innerHTML = `<span class="mic-gravar">● A gravar… ${n}</span> Diz «<span class="zh">${esc(texto)}</span>».`;
    await new Promise((ok) => setTimeout(ok, 1000));
  }
  rec.stop();
  await parado;
  s.getTracks().forEach((t) => t.stop());
  const url = URL.createObjectURL(new Blob(partes, { type: rec.mimeType }));
  const eu = new Audio(url);
  caixa.innerHTML = `Ouve o modelo e depois a tua voz. <button class="btn sec mini" type="button" data-falar="${esc(texto)}">Modelo</button> <button class="btn sec mini" type="button" data-ouvir-me>A minha voz</button>`;
  caixa.querySelector('[data-ouvir-me]').onclick = () => eu.play();
  falar(texto);
  setTimeout(() => eu.play().catch(() => {}), Math.max(1400, [...texto].length * 450));
}

// Testar o microfone: mostra qual é e o nível do som durante 5 segundos
export async function testarMicrofone(caixa) {
  if (!navigator.mediaDevices?.getUserMedia) return (caixa.textContent = MENSAGENS['sem-acesso']);
  // o AudioContext cria-se já, ainda dentro do toque (no telemóvel, depois do pedido de permissão ficaria parado)
  const ctx = new AudioContext();
  let s;
  try {
    s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true } });
  } catch (err) {
    ctx.close();
    caixa.textContent = (MENSAGENS[err.name] ?? MENSAGENS['audio-capture']);
    return;
  }
  await ctx.resume();
  const nome = s.getAudioTracks()[0]?.label || 'microfone';
  const outros = (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === 'audioinput' && d.deviceId !== 'default' && d.deviceId !== 'communications' && d.label && !nome.includes(d.label));
  caixa.innerHTML = `<p>A usar: <b>${esc(nome)}</b></p><div class="mic-nivel" role="meter" aria-label="Nível do som" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div><p class="muted" data-mic-msg>Fala durante 5 segundos (diz 你好).</p>`;
  const barra = caixa.querySelector('.mic-nivel');
  const an = ctx.createAnalyser();
  an.fftSize = 1024;
  ctx.createMediaStreamSource(s).connect(an);
  const buf = new Float32Array(an.fftSize);
  let maximo = 0;
  const inicio = performance.now();
  await new Promise((fim) => {
    const passo = () => {
      an.getFloatTimeDomainData(buf);
      let q = 0;
      for (const v of buf) q += v * v;
      const rms = Math.sqrt(q / buf.length);
      maximo = Math.max(maximo, rms);
      const pct = Math.min(100, Math.round(Math.sqrt(rms / 0.2) * 100));
      barra.firstElementChild.style.width = `${pct}%`;
      barra.setAttribute('aria-valuenow', String(pct));
      if (performance.now() - inicio < 5000) requestAnimationFrame(passo);
      else fim();
    };
    passo();
  });
  s.getTracks().forEach((t) => t.stop());
  ctx.close();
  const msg = caixa.querySelector('[data-mic-msg]');
  if (maximo < 0.003) msg.textContent = `Não chegou som nenhum. Confirma que o microfone não está em silêncio (há auscultadores com um botão para isso).${outros.length ? ` Há outros microfones neste aparelho (${outros.map((d) => d.label).join(', ')}): escolhe o certo como predefinido.${COMO_ESCOLHER}` : COMO_ESCOLHER}`;
  else if (maximo < 0.02) msg.textContent = `Chega som, mas muito baixo. Fala mais perto do microfone ou aumenta o volume de entrada.${COMO_ESCOLHER}`;
  else msg.textContent = temReconhecimento ? 'O microfone está a funcionar. Já podes usar os botões de repetir.' : 'O microfone está a funcionar, mas este browser não reconhece a fala: usa “Gravar e comparar” ou o Chrome/Edge.';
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
  if (rep) return repetir(rep);
  const teste = e.target.closest('[data-testar-mic]');
  if (teste) {
    let caixa = teste.parentElement.querySelector('.mic-teste');
    if (!caixa) {
      caixa = document.createElement('div');
      caixa.className = 'mic-teste';
      caixa.setAttribute('aria-live', 'polite');
      teste.insertAdjacentElement('afterend', caixa);
    }
    teste.disabled = true;
    await testarMicrofone(caixa).catch((err) => (caixa.textContent = err.message));
    teste.disabled = false;
    return;
  }
  const gravar = e.target.closest('[data-gravar-comparar]');
  if (gravar) {
    gravar.disabled = true;
    const caixa = gravar.closest('.voz-res');
    await gravarComparar(gravar.dataset.gravarComparar, caixa).catch((err) => (caixa.textContent = err.message));
  }
});

// Repetir: ouve a pessoa e diz se acertou nos caracteres, só nos sons, ou não
async function repetir(rep) {
  if (rep.classList.contains('ativo')) return;
  const linha = rep.closest('li, .cartao, .exercicio') ?? rep.parentElement;
  let res = linha.querySelector('.voz-res');
  if (!res) {
    res = document.createElement('div');
    res.className = 'voz-res';
    res.setAttribute('aria-live', 'polite');
    linha.append(res);
  }
  const texto = rep.dataset.repetir;
  // sem reconhecimento de voz no browser, vai direto para gravar e comparar
  if (!temReconhecimento) {
    rep.classList.add('ativo');
    await gravarComparar(texto, res).catch((err) => (res.textContent = err.message));
    rep.classList.remove('ativo');
    return;
  }
  rep.classList.add('ativo');
  res.innerHTML = '<span class="mic-gravar">● A ouvir…</span> fala agora.';
  try {
    const r = await avaliarFala(texto, { aoOuvir: (t) => (res.innerHTML = `<span class="mic-gravar">● A ouvir…</span> <span class="zh">${esc(t)}</span>`) });
    const ouvi = `Ouvi «<span class="zh">${esc(r.ouvido)}</span>» · ${pinyinCor(r.pinyinOuvido)}`;
    res.innerHTML = r.certo
      ? `<span class="ok">Muito bem!</span> ${ouvi}`
      : r.sonsCertos
        ? `<span class="quase">Os sons estão certos, faltam os tons.</span> ${ouvi}. Devia ser ${pinyinCor(r.pinyinAlvo)}: ouve outra vez e repara na subida e descida da voz.`
        : `<span class="no">${r.parecido ? 'Quase.' : 'Ainda não.'}</span> ${ouvi}. Devia ser ${pinyinCor(r.pinyinAlvo)}. Ouve outra vez e repete.`;
  } catch (err) {
    const codigo = err.codigo ?? '';
    res.innerHTML = `${esc(err.message)}${SEM_RECONHECIMENTO.includes(codigo) ? ` <button class="btn sec mini" type="button" data-gravar-comparar="${esc(texto)}">Gravar e comparar</button>` : ''}${['no-speech', 'audio-capture', 'NotFoundError'].includes(codigo) ? ' <button class="btn sec mini" type="button" data-testar-mic>Testar o microfone</button>' : ''}`;
  } finally {
    rep.classList.remove('ativo');
  }
}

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
