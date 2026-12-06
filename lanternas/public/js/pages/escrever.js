import { api, aviso, esc, grelhaSvg, hanziWriter, opcoesEscrita, pinyinCor, traduzirMarcados } from '../comum.js';

const form = document.querySelector('[data-procura-c]');
const quadro = document.querySelector('[data-quadro]');
const info = document.querySelector('[data-info-c]');
const sugestoes = document.querySelector('[data-sugestoes]');
let escritor = null;
let atual = null;
let contorno = true;

async function traduzirPt(texto) {
  if (!texto) return '';
  const partes = texto.split(/;\s*/).slice(0, 3);
  try {
    const { traducoes } = await api('/traduzir', { method: 'POST', body: { textos: partes } });
    return partes.map((p) => traducoes[p] ?? p).join('; ');
  } catch {
    return texto;
  }
}

async function abrir(c) {
  if (!c || !/\p{Script=Han}/u.test(c)) return aviso('Escreve um carácter chinês.');
  atual = c;
  form.c.value = c;
  history.replaceState(null, '', `?c=${encodeURIComponent(c)}`);
  const HanziWriter = await hanziWriter();
  quadro.innerHTML = grelhaSvg;
  const tamanho = quadro.clientWidth || 340;
  escritor = HanziWriter.create(quadro, c, { ...opcoesEscrita, width: tamanho, height: tamanho, showOutline: contorno, onLoadCharDataError: () => (quadro.innerHTML = '<p class="muted" style="padding:20px">Não há ordem de traços para este carácter.</p>') });

  info.innerHTML = '<p class="muted">A carregar…</p>';
  const d = await api(`/caractere/${encodeURIComponent(c)}`);
  const [pt, dica] = await Promise.all([traduzirPt(d.definicao), d.origem?.hint ? traduzirPt(d.origem.hint) : null]);
  if (dica) d.origem.hint = dica;
  info.innerHTML = `<div class="ficha__topo"><span class="zh-info">${esc(c)}</span><div><div class="cartao__py">${pinyinCor(d.pinyin.join(', '))}</div><div>${esc(pt)}</div><small class="muted">${esc(d.definicao)}</small></div>
      <button class="ic-btn ouvir" type="button" data-falar="${esc(c)}" aria-label="Ouvir ${esc(c)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></button></div>
    <div class="escrever__acoes">
      <button class="btn" type="button" data-acao="animar">Ver a ordem dos traços</button>
      <button class="btn" type="button" data-acao="quiz">Escrever eu</button>
      <button class="btn sec" type="button" data-acao="contorno" aria-pressed="${contorno}">${contorno ? 'Esconder' : 'Mostrar'} o contorno</button>
    </div>
    <p class="muted" data-estado aria-live="polite"></p>
    ${d.pecas.length ? `<div class="pecas">Peças: ${d.pecas.map((p) => `<button class="peca" type="button" data-abrir="${esc(p.c)}" title="${esc(p.definicao)}">${esc(p.c)}</button>`).join('')}${d.radical ? ` · radical <span class="peca">${esc(d.radical)}</span>` : ''}</div>` : ''}
    ${d.origem ? `<p class="origem">${origemTexto(d.origem)}</p>` : ''}
    ${d.tradicional !== c ? `<p class="muted">Em tradicional (Taiwan, Hong Kong, Macau): <span class="zh" style="font-size:28px">${esc(d.tradicional)}</span></p>` : ''}
    ${d.hsk ? `<p class="muted">Palavra do HSK ${d.hsk === 7 ? '7-9' : d.hsk}</p>` : ''}
    ${d.palavras.length ? `<div><h3 class="k">Palavras com ${esc(c)}</h3><ul class="frases-reais">${d.palavras.slice(0, 6).map((w) => `<li><div><span class="zh">${esc(w.s)}</span> <span class="py">${pinyinCor(w.p)}</span><div class="pt" data-en="${esc(w.m ?? '')}">${esc(w.m ?? '')}</div></div><button class="ic-btn ouvir" type="button" data-falar="${esc(w.s)}" aria-label="Ouvir ${esc(w.s)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></button></li>`).join('')}</ul></div>` : ''}`;
  traduzirMarcados(info);
}

const TIPOS = { pictographic: 'Pictograma: era um desenho', ideographic: 'Ideograma: junta ideias', pictophonetic: 'Som e sentido: uma peça dá o sentido, outra o som' };
function origemTexto(o) {
  const partes = [TIPOS[o.type] ?? ''];
  if (o.semantic) partes.push(`sentido de ${o.semantic}`);
  if (o.phonetic) partes.push(`som de ${o.phonetic}`);
  if (o.hint) partes.push(o.hint);
  return esc(partes.filter(Boolean).join(' · '));
}

info.addEventListener('click', (e) => {
  const abrirBtn = e.target.closest('[data-abrir]');
  if (abrirBtn) return abrir(abrirBtn.dataset.abrir);
  const b = e.target.closest('[data-acao]');
  if (!b || !escritor) return;
  const estado = info.querySelector('[data-estado]');
  if (b.dataset.acao === 'animar') escritor.animateCharacter();
  if (b.dataset.acao === 'contorno') {
    contorno = !contorno;
    contorno ? escritor.showOutline() : escritor.hideOutline();
    b.textContent = `${contorno ? 'Esconder' : 'Mostrar'} o contorno`;
    b.setAttribute('aria-pressed', String(contorno));
  }
  if (b.dataset.acao === 'quiz') {
    estado.textContent = 'Escreve no quadro, traço a traço.';
    escritor.quiz({
      showHintAfterMisses: 2,
      onMistake: (s) => (estado.textContent = `Traço ${s.strokeNum + 1}: não é bem assim. ${s.mistakesOnStroke >= 2 ? 'Segue a dica a laranja.' : 'Tenta outra vez.'}`),
      onCorrectStroke: (s) => (estado.textContent = `Traço ${s.strokeNum + 1} certo. Faltam ${s.strokesRemaining}.`),
      onComplete: (s) => {
        estado.textContent = s.totalMistakes ? `Feito, com ${s.totalMistakes} engano(s).` : 'Perfeito, sem enganos!';
        api('/escrita', { method: 'POST', body: { c: atual } }).catch(() => {});
      },
    });
  }
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  abrir([...form.c.value.trim()][0]);
});

// Sugestões: os caracteres do HSK 1, mais os clássicos para treinar traços
const CLASSICOS = ['永', '一', '二', '三', '人', '大', '口', '日', '月', '木', '水', '火', '山', '中', '国', '我', '你', '好', '爱', '学'];
sugestoes.innerHTML = `<p class="k" style="width:100%">Para treinar</p>${CLASSICOS.map((c) => `<button type="button" data-abrir="${c}">${c}</button>`).join('')}`;
api('/palavras?hsk=1&n=24&chars=true')
  .then(({ palavras }) => {
    const novos = palavras.map((w) => w.s).filter((c) => !CLASSICOS.includes(c));
    sugestoes.insertAdjacentHTML('beforeend', `<p class="k" style="width:100%">Do HSK 1, ao acaso</p>${novos.map((c) => `<button type="button" data-abrir="${c}">${c}</button>`).join('')}`);
  })
  .catch(() => {});
sugestoes.addEventListener('click', (e) => {
  const b = e.target.closest('[data-abrir]');
  if (b) {
    abrir(b.dataset.abrir);
    quadro.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
  }
});

abrir(new URLSearchParams(location.search).get('c') || form.c.value || '永');
