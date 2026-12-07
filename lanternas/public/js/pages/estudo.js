import { api, esc, falar, grelhaSvg, hanziWriter, opcoesEscrita, pinyinCor } from '../comum.js';

// Sala de estudo: folha de caderno com uma linha por carácter.
// Em cada linha: o modelo, 2 ou 3 quadros para copiar por cima (com contorno) e o resto de memória (sem contorno).
const form = document.querySelector('[data-estudo-form]');
const sugestoes = document.querySelector('[data-estudo-sugestoes]');
const bloco = document.querySelector('[data-estudo-folha-bloco]');
const folha = document.querySelector('[data-estudo-folha]');
const palavraEl = document.querySelector('[data-estudo-palavra]');
const conta = document.querySelector('[data-estudo-conta]');
const han = (t) => [...t].filter((c) => /\p{Script=Han}/u.test(c));

let atual = { palavra: '', linhas: 2 };
let feitos = 0;
let total = 0;

// 10 quadros por linha no computador, 5 em tablets pequenos e 4 no telemóvel (quadros maiores para o dedo)
const quadrosPorLinha = () => (matchMedia('(max-width: 480px)').matches ? 4 : matchMedia('(max-width: 720px)').matches ? 5 : 10);
const atualizarConta = () => (conta.textContent = `${feitos} de ${total} quadros feitos`);

async function linha(c, primeira) {
  const HW = await hanziWriter();
  const n = quadrosPorLinha();
  const copiar = n >= 10 ? 3 : 2;
  const el = document.createElement('div');
  el.className = 'folha__linha';
  el.style.gridTemplateColumns = `repeat(${n}, var(--cel))`;
  el.innerHTML = Array.from({ length: n }, (_, i) => {
    const tipo = i === 0 ? 'modelo' : primeira && i <= copiar ? 'copiar' : 'memoria';
    const rotulo = { modelo: `Modelo de ${c}: toca para ver a ordem dos traços`, copiar: `Copia ${c} por cima`, memoria: `Escreve ${c} de memória` }[tipo];
    return `<div class="folha__cel ${tipo}" data-tipo="${tipo}" role="${tipo === 'modelo' ? 'button' : 'img'}" tabindex="${tipo === 'modelo' ? 0 : -1}" aria-label="${esc(rotulo)}">${grelhaSvg}</div>`;
  }).join('');
  folha.append(el);
  for (const cel of el.querySelectorAll('.folha__cel')) {
    const lado = cel.clientWidth || 80;
    const tipo = cel.dataset.tipo;
    const base = { ...opcoesEscrita, width: lado, height: lado, padding: Math.round(lado * 0.08), drawingWidth: Math.max(10, Math.round(lado / 9)) };
    if (tipo === 'modelo') {
      const w = HW.create(cel, c, { ...base, showOutline: true });
      const animar = () => w.animateCharacter();
      cel.addEventListener('click', animar);
      cel.addEventListener('keydown', (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), animar()));
      continue;
    }
    total++;
    const w = HW.create(cel, c, { ...base, showCharacter: false, showOutline: tipo === 'copiar' });
    w.quiz({
      showHintAfterMisses: tipo === 'copiar' ? 2 : 3,
      onMistake: () => {
        cel.classList.remove('erro');
        void cel.offsetWidth;
        cel.classList.add('erro');
      },
      onComplete: (d) => {
        cel.classList.add(d.totalMistakes ? 'feito-erros' : 'feito');
        feitos++;
        atualizarConta();
        api('/escrita', { method: 'POST', body: { c } }).catch(() => {});
        if (feitos === total) conta.textContent = `Folha completa: ${total} quadros! 好！`;
      },
    });
  }
  atualizarConta();
}

async function abrir(palavra, linhas = atual.linhas) {
  const chars = han(palavra);
  if (!chars.length) return;
  atual = { palavra: chars.join(''), linhas };
  form.p.value = atual.palavra;
  form.linhas.value = String(linhas);
  history.replaceState(null, '', `?p=${encodeURIComponent(atual.palavra)}&linhas=${linhas}`);
  bloco.hidden = false;
  folha.innerHTML = '';
  feitos = 0;
  total = 0;
  palavraEl.innerHTML = `<span class="zh estudo__zh">${esc(atual.palavra)}</span> <span class="estudo__py" data-py></span> <button class="ic-btn ouvir" type="button" data-falar="${esc(atual.palavra)}" aria-label="Ouvir ${esc(atual.palavra)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></button><span class="muted estudo__pt" data-pt></span>`;
  api(`/pinyin?t=${encodeURIComponent(atual.palavra)}`)
    .then((r) => (palavraEl.querySelector('[data-py]').innerHTML = pinyinCor(r.pinyin)))
    .catch(() => {});
  api(`/dicionario?q=${encodeURIComponent(atual.palavra)}`)
    .then((r) => {
      const e = r.resultados.find((x) => x.s === atual.palavra);
      if (e) palavraEl.querySelector('[data-pt]').textContent = [...new Set((e.pt ?? e.m[0]).split(/;\s*/))].join('; ');
    })
    .catch(() => {});
  for (const c of chars) for (let l = 0; l < linhas; l++) await linha(c, l === 0);
  bloco.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  abrir(form.p.value.trim(), Number(form.linhas.value));
});
document.querySelector('[data-estudo-mais]').addEventListener('click', async () => {
  // mais uma linha de memória para cada carácter
  for (const c of han(atual.palavra)) await linha(c, false);
});
document.querySelector('[data-estudo-limpar]').addEventListener('click', () => abrir(atual.palavra));
folha.addEventListener('click', (e) => {
  if (e.target.closest('.folha__cel.modelo')) falar(atual.palavra);
});

// Sugestões: a matéria de ontem, os caracteres para escrever hoje e alguns clássicos
const CLASSICOS = ['你好', '学习', '中国', '谢谢', '永', '爱', '朋友', '汉字'];
function mostrarSugestoes(listas) {
  sugestoes.innerHTML = listas
    .filter(([, l]) => l.length)
    .map(([titulo, l]) => `<p class="k" style="width:100%">${esc(titulo)}</p>${[...new Set(l)].slice(0, 12).map((p) => `<button type="button" data-abrir="${esc(p)}">${esc(p)}</button>`).join('')}`)
    .join('');
}
mostrarSugestoes([['Para treinar', CLASSICOS]]);
api('/hoje')
  .then((d) => mostrarSugestoes([['Matéria de ontem', d.ontem?.palavras?.map((w) => w.h) ?? []], ['Para escrever hoje', d.escrever ?? []], ['Para treinar', CLASSICOS]]))
  .catch(() => {});
sugestoes.addEventListener('click', (e) => {
  const b = e.target.closest('[data-abrir]');
  if (b) abrir(b.dataset.abrir);
});

const q = new URLSearchParams(location.search);
if (q.get('p')) abrir(q.get('p'), Math.min(3, Math.max(1, Number(q.get('linhas')) || 2)));
