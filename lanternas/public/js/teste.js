// Motor de perguntas de escolha múltipla, usado na aula diária, nos testes e nas revisões.
import { api, esc, falar, pinyinCor } from './comum.js';

const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
const ENUNCIADO = {
  significado: (p) => `<p class="pergunta">O que quer dizer?</p><div class="t-grande zh">${esc(p.h)}</div>`,
  inverso: (p) => `<p class="pergunta">Como se escreve?</p><div class="t-medio">${esc(p.pt)}</div>`,
  ouvir: () => `<p class="pergunta">O que ouviste?</p><button class="t-ouvir" type="button" data-t-ouvir aria-label="Ouvir outra vez">${PLAY}</button>`,
  pinyin: (p) => `<p class="pergunta">Como se lê?</p><div class="t-grande zh">${esc(p.h)}</div>`,
};

/**
 * Corre um teste dentro de `caixa`.
 * opcoes: { titulo, tipo, perguntas, registar (grava no histórico), adaptativo (teste de nível),
 *           aoResponder(pergunta, certo), aoAcabar(resultado), botoesFim: [[texto, função]] }
 */
export function correrTeste(caixa, { titulo, tipo, perguntas, registar = true, adaptativo = false, aoResponder, aoAcabar, botoesFim = [] }) {
  let i = 0;
  let certas = 0;
  let respondida = false;
  const erros = [];
  const porNivel = {};
  let nivelFinal = null;
  const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;

  caixa.classList.add('teste');
  if (!perguntas.length) {
    caixa.innerHTML = '<p class="muted">Não há perguntas para este teste.</p>';
    return;
  }

  function mostrar() {
    const p = perguntas[i];
    respondida = false;
    const texto = (o) => (p.tipo === 'significado' ? esc(o) : p.tipo === 'pinyin' ? pinyinCor(o) : `<span class="zh">${esc(o)}</span>`);
    caixa.innerHTML = `<div class="t-topo"><span class="k">${esc(titulo)}${p.nivel ? ` · HSK ${p.nivel}` : ''}</span><span class="t-conta">${i + 1} / ${perguntas.length}</span></div>
      <div class="barra" role="progressbar" aria-label="Progresso do teste" aria-valuemin="0" aria-valuemax="${perguntas.length}" aria-valuenow="${i}"><i style="width:${(i / perguntas.length) * 100}%"></i></div>
      <div class="t-enunciado">${ENUNCIADO[p.tipo](p)}</div>
      <div class="opcoes t-opcoes${p.tipo === 'significado' ? ' texto' : ''}" role="group" aria-label="Respostas">${p.opcoes
        .map((o, k) => `<button type="button" data-op="${k}"><kbd aria-hidden="true">${k + 1}</kbd>${texto(o)}</button>`)
        .join('')}</div>
      <div class="t-feedback" aria-live="polite"></div>`;
    if (p.tipo === 'ouvir') setTimeout(() => falar(p.h), 200);
    caixa.querySelector('[data-t-ouvir]')?.addEventListener('click', () => falar(p.h));
    caixa.querySelectorAll('[data-op]').forEach((b) => b.addEventListener('click', () => responder(Number(b.dataset.op))));
    caixa.querySelector('[data-op]').focus({ preventScroll: true });
  }

  async function responder(k) {
    if (respondida) return;
    respondida = true;
    const p = perguntas[i];
    const certo = k === p.certa;
    if (certo) certas++;
    else erros.push(p);
    if (p.nivel) {
      porNivel[p.nivel] ??= { certas: 0, total: 0 };
      porNivel[p.nivel].total++;
      if (certo) porNivel[p.nivel].certas++;
    }
    caixa.querySelectorAll('[data-op]').forEach((b) => {
      b.disabled = true;
      if (Number(b.dataset.op) === p.certa) b.classList.add('certa');
      else if (Number(b.dataset.op) === k) b.classList.add('errada');
    });
    caixa.querySelector('.t-feedback').innerHTML = `<div class="t-res ${certo ? 'ok' : 'no'}">${certo ? 'Certo!' : 'Não é essa.'}</div>
      <div class="t-palavra"><span class="zh">${esc(p.h)}</span> ${pinyinCor(p.p)} · ${esc(p.pt)} <button class="ic-btn" type="button" data-falar="${esc(p.h)}" aria-label="Ouvir ${esc(p.h)}">${PLAY}</button></div>
      <button class="btn" type="button" data-t-seguinte>${i + 1 < perguntas.length ? 'Seguinte' : 'Ver o resultado'} <kbd aria-hidden="true">↵</kbd></button>`;
    if (p.tipo !== 'ouvir') falar(p.h);
    caixa.querySelector('[data-t-seguinte]').addEventListener('click', seguinte);
    caixa.querySelector('[data-t-seguinte]').focus({ preventScroll: true });
    try {
      await aoResponder?.(p, certo);
    } catch {}
  }

  function seguinte() {
    const p = perguntas[i];
    i++;
    // teste de nível: no fim de cada bloco de um nível, pára se acertou menos de 3 em 5
    if (adaptativo && p.nivel && perguntas[i]?.nivel !== p.nivel) {
      const b = porNivel[p.nivel];
      if (b.certas / b.total < 0.6) {
        nivelFinal = p.nivel - 1;
        return acabar();
      }
      nivelFinal = p.nivel;
    }
    if (i >= perguntas.length) return acabar();
    mostrar();
  }

  async function acabar() {
    const total = adaptativo ? Object.values(porNivel).reduce((s, b) => s + b.total, 0) : perguntas.length;
    const nota = Math.round((certas / Math.max(1, total)) * 100);
    const resultado = { certas, total, nota, erros, nivel: nivelFinal };
    if (registar) await api('/teste', { method: 'POST', body: { tipo, titulo, certas, total } }).catch(() => {});
    const frase = adaptativo
      ? nivelFinal
        ? `O teu nível anda pelo <b>HSK ${nivelFinal}</b>. Começa no ano desse nível para consolidar.`
        : 'Ainda estás no início: começa pela <b>primária</b>.'
      : nota >= 90
        ? 'Excelente! Estas palavras já são tuas.'
        : nota >= 60
          ? 'Bom trabalho. Revê as que falhaste.'
          : 'Ainda custa: revê as palavras e tenta outra vez.';
    caixa.innerHTML = `<div class="t-fim">
      <p class="k">${esc(titulo)}</p>
      <div class="t-anel" style="--p:${nota}"><span>${nota}%</span></div>
      <p class="t-certas">${certas} certas em ${total}</p>
      <p>${frase}</p>
      ${erros.length ? `<details class="t-erros"><summary>As que falhaste (${erros.length})</summary><ul>${erros.map((p) => `<li><span class="zh">${esc(p.h)}</span> ${pinyinCor(p.p)} · ${esc(p.pt)} <button class="ic-btn" type="button" data-falar="${esc(p.h)}" aria-label="Ouvir ${esc(p.h)}">${PLAY}</button></li>`).join('')}</ul></details>` : ''}
      <div class="cartao__acoes t-botoes">${botoesFim.map(([t], k) => `<button class="btn${k ? ' sec' : ''}" type="button" data-fim="${k}">${esc(t)}</button>`).join('')}</div>
    </div>`;
    caixa.querySelectorAll('[data-fim]').forEach((b) => b.addEventListener('click', () => botoesFim[Number(b.dataset.fim)][1]()));
    if (!reduzido) caixa.querySelector('.t-anel').animate([{ transform: 'scale(.8)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 400, easing: 'ease-out' });
    aoAcabar?.(resultado);
  }

  // teclado: 1 a 4 para responder, Enter para seguir
  const teclas = (e) => {
    if (!document.body.contains(caixa) || !caixa.querySelector('.t-opcoes')) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (/^[1-4]$/.test(e.key) && !respondida) responder(Number(e.key) - 1);
  };
  // um só ouvinte por caixa, mesmo que se corram vários testes seguidos
  if (caixa._teclas) document.removeEventListener('keydown', caixa._teclas);
  caixa._teclas = teclas;
  document.addEventListener('keydown', teclas);
  mostrar();
}

// Pede um teste ao servidor e corre-o
export async function abrirTeste(caixa, tipo, id, extra = {}) {
  caixa.innerHTML = '<p class="muted">A preparar as perguntas…</p>';
  const t = await api(`/teste?tipo=${tipo}${id ? `&id=${encodeURIComponent(id)}` : ''}`);
  correrTeste(caixa, { titulo: t.titulo, tipo, perguntas: t.perguntas, adaptativo: tipo === 'nivel', ...extra });
}
