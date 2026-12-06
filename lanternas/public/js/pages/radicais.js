import { api, esc, pinyinCor } from '../comum.js';

// Peças que aparecem em muitos caracteres
const PECAS = ['女', '子', '口', '木', '日', '月', '亻', '氵', '讠', '扌', '艹', '心', '忄', '土', '门', '人', '火', '田', '力', '宀', '马', '鸟', '目', '王', '又', '大', '小', '石', '米', '禾', '纟', '钅', '贝', '车', '足', '页', '山', '工', '白', '寸'];
const caixa = document.querySelector('[data-montar]');
const escolhidas = new Set();

caixa.innerHTML = `<p class="muted">Escolhe uma ou mais peças. Por exemplo 女 + 子 dá 好 (bom): uma mulher com um filho.</p>
  <div class="montar__pecas" role="group" aria-label="Peças">${PECAS.map((p) => `<button type="button" data-p="${p}" aria-pressed="false">${p}</button>`).join('')}</div>
  <div class="escrever__acoes"><button class="btn sec" type="button" data-limpar>Limpar</button></div>
  <div class="montar__resultado" data-resultado aria-live="polite"></div>`;
const res = caixa.querySelector('[data-resultado]');

async function atualizar() {
  if (!escolhidas.size) {
    res.innerHTML = '';
    return;
  }
  const { caracteres } = await api(`/montar?p=${encodeURIComponent([...escolhidas].join(''))}`);
  res.innerHTML = caracteres.length
    ? caracteres
        .map((c) => `<a href="/dicionario?q=${encodeURIComponent(c.c)}"><span class="zh">${esc(c.c)}</span><span>${pinyinCor(c.p)}</span><small>${esc(c.d.split(';')[0])}</small></a>`)
        .join('')
    : '<p class="muted">Nenhum carácter junta estas peças. Experimenta outra combinação.</p>';
}

caixa.addEventListener('click', (e) => {
  const b = e.target.closest('[data-p]');
  if (b) {
    const p = b.dataset.p;
    escolhidas.has(p) ? escolhidas.delete(p) : escolhidas.add(p);
    b.classList.toggle('on', escolhidas.has(p));
    b.setAttribute('aria-pressed', String(escolhidas.has(p)));
    atualizar();
  }
  if (e.target.closest('[data-limpar]')) {
    escolhidas.clear();
    caixa.querySelectorAll('[data-p]').forEach((x) => {
      x.classList.remove('on');
      x.setAttribute('aria-pressed', 'false');
    });
    atualizar();
  }
});
