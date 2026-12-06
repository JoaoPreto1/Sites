import { api, esc, grelhaSvg, hanziWriter, opcoesEscrita, pinyinCor, traduzirMarcados } from '../comum.js';

const form = document.querySelector('[data-dic-form]');
const lista = document.querySelector('[data-lista]');
const ficha = document.querySelector('[data-ficha]');
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
const MIC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
let resultados = [];

async function procurar(q) {
  if (!q) return;
  history.replaceState(null, '', `?q=${encodeURIComponent(q)}`);
  lista.innerHTML = '<p class="muted">A procurar…</p>';
  ficha.innerHTML = '';
  try {
    const d = await api(`/dicionario?q=${encodeURIComponent(q)}`);
    resultados = d.resultados;
    if (!resultados.length) {
      lista.innerHTML = `<p class="muted">Nada encontrado para «${esc(q)}».${d.ingles ? ` (Procurei também por «${esc(d.ingles)}».)` : ''}</p>`;
      return;
    }
    lista.innerHTML = `${d.ingles ? `<p class="muted">Em inglês: «${esc(d.ingles)}»</p>` : ''}${resultados
      .map((r, i) => `<button type="button" class="entrada" data-i="${i}"><span class="zh">${esc(r.s)}</span><span>${pinyinCor(r.p)}<small${r.pt ? "" : ` data-en="${esc(r.m[0])}"`}>${esc(r.pt ?? r.m[0])}</small></span>${r.l ? `<span class="hsk">HSK ${r.l === 7 ? '7-9' : r.l}</span>` : '<span></span>'}</button>`)
      .join('')}`;
    traduzirMarcados(lista);
    abrir(0);
  } catch (err) {
    lista.innerHTML = `<p class="muted">${esc(err.message)}</p>`;
  }
}

async function abrir(i) {
  const r = resultados[i];
  lista.querySelectorAll('.entrada').forEach((b) => b.classList.toggle('on', Number(b.dataset.i) === i));
  const chars = [...r.s].filter((c) => /\p{Script=Han}/u.test(c));
  ficha.innerHTML = `<div class="ficha__topo"><span class="ficha__zh">${esc(r.s)}</span><div><div class="cartao__py">${pinyinCor(r.p)}</div>${r.t !== r.s ? `<small class="muted">Tradicional: <span class="zh">${esc(r.t)}</span></small>` : ''}${r.l ? `<div><span class="hsk-tag">HSK ${r.l === 7 ? '7-9' : r.l}</span></div>` : ''}</div>
      <div class="cartao__acoes"><button class="ic-btn ouvir" type="button" data-falar="${esc(r.s)}" aria-label="Ouvir">${PLAY}</button><button class="ic-btn repetir" type="button" data-repetir="${esc(r.s)}" aria-label="Repetir em voz alta">${MIC}</button><a href="/escrever?c=${encodeURIComponent(chars[0] ?? '')}">Escrever</a></div></div>
    <div><h3>Significados</h3><ol class="ficha__sig" data-sig>${r.m.map((m) => `<li><span data-en="${esc(m)}">${esc(m)}</span></li>`).join('')}</ol>${r.cl ? `<p class="muted">Classificador (a palavra de medida que se usa com ${esc(r.s)}): <a class="peca" href="/dicionario?q=${encodeURIComponent(r.cl.split(/[ ,]/)[0])}">${esc(r.cl)}</a></p>` : ''}</div>
    <div><h3>Traços</h3><div class="mini-quadros">${chars.map((c) => `<button type="button" class="quadro mini" data-anim="${esc(c)}" aria-label="Animar os traços de ${esc(c)}">${grelhaSvg}</button>`).join('')}</div></div>
    <div data-chars></div>
    <div><h3>Frases reais (Tatoeba)</h3><ul class="frases-reais" data-frases><li class="muted">A procurar frases…</li></ul></div>`;

  // significados em português (traduzidos pela MyMemory e guardados)
  api('/traduzir', { method: 'POST', body: { textos: r.m.slice(0, 8) } })
    .then(({ traducoes }) => {
      ficha.querySelectorAll('[data-en]').forEach((el) => {
        const pt = traducoes[el.dataset.en];
        if (pt && pt.toLowerCase() !== el.dataset.en.toLowerCase()) el.innerHTML = `${esc(pt)} <small class="muted">· ${esc(el.dataset.en)}</small>`;
      });
    })
    .catch(() => {});

  // animação dos traços em cada carácter
  const HanziWriter = await hanziWriter();
  const escritores = [...ficha.querySelectorAll('[data-anim]')].map((q) => {
    const w = HanziWriter.create(q, q.dataset.anim, { ...opcoesEscrita, width: 110, height: 110, padding: 6, showOutline: true, onLoadCharDataError: () => {} });
    q.addEventListener('click', () => w.animateCharacter());
    return w;
  });
  (async () => {
    for (const w of escritores) await new Promise((ok) => w.animateCharacter({ onComplete: ok }));
  })().catch(() => {});

  // peças e origem de cada carácter
  const infos = await Promise.all(chars.slice(0, 4).map((c) => api(`/caractere/${encodeURIComponent(c)}`).catch(() => null)));
  ficha.querySelector('[data-chars]').innerHTML = infos
    .filter(Boolean)
    .map(
      (d) => `<div class="cartao"><div><span class="zh" style="font-size:36px">${esc(d.c)}</span> ${pinyinCor(d.pinyin.join(', '))} · <small class="muted" data-en="${esc(d.definicao)}">${esc(d.definicao)}</small></div>
      ${d.pecas.length ? `<div class="pecas">Peças: ${d.pecas.map((p) => `<a class="peca" href="/dicionario?q=${encodeURIComponent(p.c)}" title="${esc(p.definicao)}">${esc(p.c)}</a>`).join('')}</div>` : ''}
      ${d.origem?.hint ? `<p class="origem" data-en="${esc(d.origem.hint)}">${esc(d.origem.hint)}</p>` : ''}</div>`,
    )
    .join('');
  traduzirMarcados(ficha.querySelector('[data-chars]'));

  // frases do Tatoeba com tradução portuguesa
  const fr = await api(`/frases?q=${encodeURIComponent(r.s)}`).catch(() => ({ frases: [] }));
  const ul = ficha.querySelector('[data-frases]');
  if (!ul) return;
  const frases = Array.isArray(fr.frases) ? fr.frases : [];
  ul.innerHTML = frases.length
    ? frases.map((f) => `<li><div><div class="zh">${esc(f.zh)}</div>${f.py ? `<div class="py">${esc(f.py)}</div>` : ''}<div class="pt">${esc(f.pt)}</div></div><button class="ic-btn ouvir" type="button" data-falar="${esc(f.zh)}" aria-label="Ouvir a frase">${PLAY}</button></li>`).join('')
    : `<li class="muted">${fr.frases?.erro ?? 'Não há frases com tradução portuguesa para esta palavra.'}</li>`;
}

lista.addEventListener('click', (e) => {
  const b = e.target.closest('[data-i]');
  if (b) abrir(Number(b.dataset.i));
});
form.addEventListener('submit', (e) => {
  e.preventDefault();
  procurar(form.q.value.trim());
});

procurar(new URLSearchParams(location.search).get('q') || form.q.value.trim() || '你好');
