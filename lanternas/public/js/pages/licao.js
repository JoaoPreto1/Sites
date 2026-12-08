import { api, avaliarFala, aviso, dadosIniciais, esc, falar, grelhaSvg, hanziWriter, opcoesEscrita, pinyinCor, temReconhecimento } from '../comum.js';
import { atividade } from './atividades.js';

const raiz = document.querySelector('[data-licao]');
const { id } = dadosIniciais();
const PASSOS = [
  ['aprender', 'Aprender'],
  ['ouvir', 'Ouvir'],
  ['tracar', 'Traçar'],
  ['falar', 'Falar'],
  ['ler', 'Ler'],
  ['teste', 'Teste'],
];

let L;
let passo = 'aprender';
const feitos = new Set();
const baralhar = (a) => [...a].sort(() => Math.random() - 0.5);
const significado = (it) => it.pt ?? it.en?.[0] ?? '';

async function iniciar() {
  try {
    L = await api(`/licao/${encodeURIComponent(id)}`);
  } catch (err) {
    raiz.innerHTML = `<p class="muted">${esc(err.message)}</p>`;
    return;
  }
  document.title = `${L.licao.titulo} · ${L.ano.titulo} · Lanternas`;
  // traduz para português os significados que ainda só existem em inglês
  const faltam = L.itens.filter((i) => !i.pt && i.en?.length).map((i) => i.en[0]);
  if (faltam.length) {
    api('/traduzir', { method: 'POST', body: { textos: faltam } })
      .then(({ traducoes }) => {
        for (const it of L.itens) if (!it.pt && traducoes[it.en?.[0]]) it.pt = traducoes[it.en[0]];
        if (passo === 'aprender') mostrar('aprender');
      })
      .catch(() => {});
  }
  mostrar('aprender');
}

function cabecalho() {
  return `<div class="licao__topo"><div><p class="k">${esc(L.nivel.nome)} · ${esc(L.ano.titulo)} · lição ${L.ano.indice + 1} de ${L.ano.total}</p><h1>${esc(L.licao.titulo)}</h1>${L.licao.resumo ? `<p class="muted zh">${esc(L.licao.resumo)}</p>` : ''}</div>${L.feita ? `<p class="k">Já acendeste esta lanterna · ${L.feita.nota}%</p>` : ''}</div>
  <nav class="passos" aria-label="Passos da lição">${PASSOS.map(([k, t], i) => `<button type="button" data-passo="${k}" class="${k === passo ? 'on' : ''}${feitos.has(k) ? ' feito' : ''}">${i + 1}. ${t}</button>`).join('')}</nav>`;
}

function mostrar(p) {
  passo = p;
  const corpo = { aprender, ouvir, tracar, falarPasso, ler, teste }[p === 'falar' ? 'falarPasso' : p]();
  raiz.innerHTML = cabecalho() + '<div data-corpo></div>' + navegacao();
  const alvo = raiz.querySelector('[data-corpo]');
  if (typeof corpo === 'string') alvo.innerHTML = corpo;
  else corpo(alvo);
  raiz.querySelectorAll('[data-passo]').forEach((b) => b.addEventListener('click', () => mostrar(b.dataset.passo)));
  raiz.querySelector('[data-seguinte]')?.addEventListener('click', () => {
    feitos.add(passo);
    const i = PASSOS.findIndex(([k]) => k === passo);
    mostrar(PASSOS[Math.min(i + 1, PASSOS.length - 1)][0]);
    window.scrollTo({ top: raiz.offsetTop - 80, behavior: 'smooth' });
  });
}

const navegacao = () =>
  passo === 'teste'
    ? ''
    : `<div class="navlicao">${L.anterior ? `<a class="btn sec" href="/licao/${L.anterior}">← Lição anterior</a>` : '<span></span>'}<button class="btn" type="button" data-seguinte>Passo seguinte →</button></div>`;

// 1. Aprender: explicação e cartões
function aprender() {
  return (alvo) => {
    alvo.innerHTML = `${L.licao.explicacao.length ? `<div class="explica">${L.licao.explicacao.map((p) => `<p>${esc(p)}</p>`).join('')}</div>` : ''}
    <div data-atividade></div>
    <div class="cartoes">${L.itens.map(cartao).join('')}</div>`;
    if (L.licao.atividade) atividade(L.licao.atividade, alvo.querySelector('[data-atividade]'), L);
  };
}

function cartao(it) {
  const um = [...it.h].length === 1 ? it.chars[0] : null;
  const pecas = L.itens.length && it.chars.filter((c) => c.pecas.length).slice(0, 2);
  return `<article class="cartao">
    <div class="cartao__zh${[...it.h].length > 3 ? ' longo' : ''}">${esc(it.h)}</div>
    <div class="cartao__py">${pinyinCor(it.p)}</div>
    <div class="cartao__pt">${esc(significado(it)) || '<span class="muted">a traduzir…</span>'}</div>
    ${it.pt && it.en?.length ? `<div class="cartao__en">${esc(it.en.slice(0, 2).join('; '))}</div>` : ''}
    ${it.auto && it.pt ? '<p class="cartao__auto">Tradução automática: confirma pelo inglês.</p>' : ''}
    ${pecas.map((c) => `<div class="pecas"><span class="zh">${c.c}</span> = ${c.pecas.map((p) => `<span class="peca" title="${esc(p.definicao)}">${p.c}</span>`).join(' + ')}</div>`).join('')}
    ${um?.origem?.hint ? `<p class="origem">${esc(um.origem.hint)}</p>` : ''}
    ${it.t !== it.h ? `<p class="cartao__en">Tradicional: <span class="zh">${esc(it.t)}</span></p>` : ''}
    <div class="cartao__acoes"><button class="ic-btn ouvir" type="button" data-falar="${esc(it.h)}" aria-label="Ouvir ${esc(it.h)}"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></button><button class="ic-btn repetir" type="button" data-repetir="${esc(it.h)}" aria-label="Repetir ${esc(it.h)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button><a href="/dicionario?q=${encodeURIComponent(it.h)}">dicionário</a><a href="/escrever?c=${encodeURIComponent([...it.h][0])}">escrever</a></div>
  </article>`;
}

// 2. Ouvir: ouve e escolhe
function ouvir() {
  return (alvo) => {
    const ordem = baralhar(L.itens);
    let i = 0;
    let certas = 0;
    const ronda = () => {
      if (i >= ordem.length) {
        feitos.add('ouvir');
        alvo.innerHTML = `<div class="exercicio"><p class="resultado">${certas} / ${ordem.length}</p><p>${certas === ordem.length ? 'Ouvido perfeito!' : 'Volta a ouvir as que falhaste nos cartões.'}</p></div>`;
        return;
      }
      const it = ordem[i];
      const opcoes = baralhar([it, ...baralhar(L.itens.filter((x) => x !== it)).slice(0, 3)]);
      alvo.innerHTML = `<div class="exercicio"><div class="barra"><i style="width:${(i / ordem.length) * 100}%"></i></div><p class="pergunta">Ouve e escolhe o que ouviste</p><button class="btn" type="button" data-tocar>▶ Ouvir outra vez</button><div class="opcoes">${opcoes.map((o) => `<button type="button" data-h="${esc(o.h)}"><span class="zh">${esc(o.h)}</span></button>`).join('')}</div></div>`;
      falar(it.h);
      alvo.querySelector('[data-tocar]').onclick = () => falar(it.h);
      alvo.querySelectorAll('[data-h]').forEach((b) =>
        b.addEventListener('click', () => {
          // só conta o primeiro toque: os outros botões ficam bloqueados até à pergunta seguinte
          if (alvo.querySelector('.opcoes.respondida')) return;
          alvo.querySelector('.opcoes').classList.add('respondida');
          alvo.querySelectorAll('.opcoes button').forEach((x) => (x.disabled = true));
          const ok = b.dataset.h === it.h;
          if (ok) certas++;
          b.classList.add(ok ? 'certa' : 'errada');
          alvo.querySelector(`[data-h="${CSS.escape(it.h)}"]`).classList.add('certa');
          b.insertAdjacentHTML('beforeend', `<br><small>${pinyinCor(it.p)}</small>`);
          setTimeout(() => {
            if (!alvo.isConnected) return; // mudaste de passo entretanto
            i++;
            ronda();
          }, ok ? 700 : 1600);
        }),
      );
    };
    ronda();
  };
}

// 3. Traçar: cada carácter, um de cada vez, com correção traço a traço
function tracar() {
  return async (alvo) => {
    const chars = [...new Set(L.itens.flatMap((it) => [...it.h].filter((c) => /\p{Script=Han}/u.test(c))))];
    let i = 0;
    const HW = await hanziWriter();
    const proximo = () => {
      if (i >= chars.length) {
        feitos.add('tracar');
        alvo.innerHTML = `<div class="exercicio"><p class="resultado">${chars.length} caracteres traçados</p><p>A mão também aprende: repete amanhã na revisão.</p></div>`;
        return;
      }
      const c = chars[i];
      const it = L.itens.find((x) => x.h.includes(c));
      alvo.innerHTML = `<div class="exercicio"><div class="barra"><i style="width:${(i / chars.length) * 100}%"></i></div><p class="pergunta">Carácter ${i + 1} de ${chars.length} · ${pinyinCor(it?.p ?? '')} · ${esc(significado(it ?? {}))}</p>
        <div class="quadros tres-quadros">
          <figure><div class="quadro" data-ver>${grelhaSvg}</div><figcaption>1. Vê a ordem</figcaption></figure>
          <figure><div class="quadro" data-escrever>${grelhaSvg}</div><figcaption>2. Copia por cima</figcaption></figure>
          <figure class="bloqueado" data-memoria-fig><div class="quadro" data-memoria>${grelhaSvg}<span class="quadro__tampa" aria-hidden="true">?</span></div><figcaption>3. De memória</figcaption></figure>
        </div>
        <p class="muted" data-estado aria-live="polite">Vê a ordem dos traços e copia no segundo quadro. Depois escreves sem ver.</p><div class="cartao__acoes"><button class="btn sec" type="button" data-animar>Ver outra vez</button><button class="btn sec" type="button" data-saltar>Saltar</button></div></div>`;
      const lado = Math.min(240, alvo.querySelector('[data-escrever]').clientWidth || 240);
      const ladoVer = Math.min(240, alvo.querySelector('[data-ver]').clientWidth || 240);
      const ver = HW.create(alvo.querySelector('[data-ver]'), c, { ...opcoesEscrita, width: ladoVer, height: ladoVer, showOutline: true });
      ver.animateCharacter();
      const esc2 = HW.create(alvo.querySelector('[data-escrever]'), c, { ...opcoesEscrita, width: lado, height: lado, showCharacter: false, showOutline: true, showHintAfterMisses: 2 });
      const mem = HW.create(alvo.querySelector('[data-memoria]'), c, { ...opcoesEscrita, width: lado, height: lado, showCharacter: false, showOutline: false });
      const estado = alvo.querySelector('[data-estado]');
      const seguinte = () =>
        setTimeout(() => {
          i++;
          proximo();
        }, 1300);
      // 3.º quadro: o modelo fica tapado e escreve-se sem contorno; a dica só aparece ao fim de 3 enganos
      const deMemoria = () => {
        ver.hideCharacter();
        ver.hideOutline();
        alvo.querySelector('[data-ver]').classList.add('tapado');
        alvo.querySelector('[data-memoria-fig]').classList.remove('bloqueado');
        alvo.querySelector('[data-animar]').remove();
        estado.textContent = 'Agora sem ver: escreve no terceiro quadro, de memória.';
        // no telemóvel os quadros ficam uns por baixo dos outros: mostra o terceiro
        alvo.querySelector('[data-memoria-fig]').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
        mem.quiz({
          showHintAfterMisses: 3,
          onMistake: (d) => (estado.textContent = d.mistakesOnStroke >= 3 ? `Segue a dica a laranja.` : `Esse traço não bate com nenhum dos que faltam.`),
          onCorrectStroke: (d) => (estado.textContent = `Traço ${d.strokeNum + 1} certo, de memória!`),
          onComplete: (d) => {
            ver.showCharacter();
            alvo.querySelector('[data-ver]').classList.remove('tapado');
            estado.textContent = d.totalMistakes ? `De memória, com ${d.totalMistakes} engano(s).` : 'De memória e sem enganos. Muito bem!';
            api('/escrita', { method: 'POST', body: { c } }).catch(() => {});
            falar(c);
            seguinte();
          },
        });
      };
      esc2.quiz({
        onMistake: (d) => (estado.textContent = `Esse traço não está certo (${d.totalMistakes} erro${d.totalMistakes > 1 ? 's' : ''}).`),
        onCorrectStroke: (d) => (estado.textContent = `Traço ${d.strokeNum + 1} certo!`),
        onComplete: (d) => {
          estado.textContent = d.totalMistakes ? `Copiado, com ${d.totalMistakes} erro(s). Agora de memória…` : 'Copiado! Agora de memória…';
          setTimeout(deMemoria, 900);
        },
      });
      alvo.querySelector('[data-animar]').onclick = () => ver.animateCharacter();
      alvo.querySelector('[data-saltar]').onclick = () => {
        i++;
        proximo();
      };
    };
    proximo();
  };
}

// 4. Falar: ouvir e repetir cada palavra
function falarPasso() {
  return (alvo) => {
    alvo.innerHTML = `<div class="explica"><p>${temReconhecimento ? 'Ouve cada palavra e toca no microfone para a repetires. O site diz se acertaste nos sons e nos tons (precisa de internet).' : 'Este browser não reconhece a fala: toca no microfone para te gravares e ouvires logo a seguir ao modelo. Para teres correção, usa o Chrome ou o Edge.'}</p><button class="btn sec mini" type="button" data-testar-mic>Testar o microfone</button></div>`;
    alvo.insertAdjacentHTML(
      'beforeend',
      `<ul class="frases">${L.itens.map((it) => `<li><div class="f__zh zh">${esc(it.h)}</div><div class="f__py">${pinyinCor(it.p)}</div><div class="f__pt">${esc(significado(it))}</div><div class="f__acoes"><button class="ic-btn" type="button" data-falar="${esc(it.h)}" aria-label="Ouvir"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></button><button class="ic-btn repetir" type="button" data-repetir="${esc(it.h)}" aria-label="Repetir"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button></div></li>`).join('')}</ul>`,
    );
  };
}

// 5. Ler: frases reais do Tatoeba com tradução em português
function ler() {
  return async (alvo) => {
    alvo.innerHTML = '<p class="muted">A procurar frases reais no Tatoeba…</p>';
    const palavrasLicao = L.itens.filter((it) => [...it.h].length <= 4).slice(0, 6);
    const blocos = await Promise.all(palavrasLicao.map((it) => api(`/frases?q=${encodeURIComponent(it.h.replace(/[？?！!。]/g, ''))}`).then((r) => [it, r.frases]).catch(() => [it, []])));
    const com = blocos.filter(([, f]) => Array.isArray(f) && f.length);
    if (!com.length) {
      alvo.innerHTML = '<div class="explica"><p>Não encontrei frases (ou não há ligação à internet). Volta a tentar mais tarde.</p></div>';
      return;
    }
    alvo.innerHTML = com
      .map(([it, fs]) => `<section class="bloco"><h2 class="t2"><span class="zh">${esc(it.h)}</span> em frases</h2><ul class="frases-reais">${fs.slice(0, 3).map((f) => `<li><div><div class="zh">${esc(f.zh)}</div>${f.py ? `<div class="py">${esc(f.py)}</div>` : ''}<details><summary class="muted">Ver tradução</summary><div class="pt">${esc(f.pt)}</div></details></div><button class="ic-btn" type="button" data-falar="${esc(f.zh)}" aria-label="Ouvir a frase"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></button></li>`).join('')}</ul></section>`)
      .join('') + '<p class="muted">Frases do Tatoeba (CC BY 2.0 FR), escritas e traduzidas por voluntários.</p>';
  };
}

// 6. Teste final
function teste() {
  return (alvo) => {
    const tipos = ['sig', 'zh', 'ouvir', 'py'];
    const perguntas = baralhar(L.itens).slice(0, 10).map((it, i) => ({ it, tipo: tipos[i % tipos.length] }));
    let i = 0;
    let certas = 0;
    const fim = async () => {
      const nota = Math.round((certas / perguntas.length) * 100);
      let html = `<div class="exercicio"><p class="resultado">${nota}%</p>`;
      if (nota >= 60) {
        await api('/progresso/licao', { method: 'POST', body: { id: L.licao.id, nota, itens: L.itens.map((it) => [it.h, it.p, significado(it)]) } });
        html += `<p>Acendeste a lanterna desta lição. As ${L.itens.length} palavras entraram na tua revisão.</p><div class="cartao__acoes">${new URLSearchParams(location.search).get('de') === 'hoje' ? '<a class="btn" href="/hoje">Voltar à aula de hoje</a>' : ''}${L.seguinte ? `<a class="btn${new URLSearchParams(location.search).get('de') === 'hoje' ? ' sec' : ''}" href="/licao/${L.seguinte}">Lição seguinte →</a>` : ''}<a class="btn sec" href="/niveis">Ver os níveis</a></div>`;
      } else {
        html += '<p>Precisas de 60% para acender a lanterna. Revê os cartões e tenta outra vez.</p><button class="btn" type="button" data-repetir-teste>Repetir o teste</button>';
      }
      alvo.innerHTML = `${html}</div>`;
      alvo.querySelector('[data-repetir-teste]')?.addEventListener('click', () => mostrar('teste'));
    };
    const ronda = () => {
      if (i >= perguntas.length) return fim();
      const { it, tipo } = perguntas[i];
      const outros = baralhar(L.itens.filter((x) => x !== it)).slice(0, 3);
      const opcoes = baralhar([it, ...outros]);
      const enunciado = {
        sig: `<p class="pergunta">O que quer dizer?</p><div class="grande">${esc(it.h)}</div>`,
        zh: `<p class="pergunta">Como se escreve «${esc(significado(it))}»?</p>`,
        ouvir: '<p class="pergunta">Ouve e escolhe</p><button class="btn sec" type="button" data-tocar>▶ Ouvir</button>',
        py: `<p class="pergunta">Como se lê?</p><div class="grande">${esc(it.h)}</div>`,
      }[tipo];
      const rotulo = (o) => (tipo === 'sig' ? esc(significado(o)) : tipo === 'py' ? pinyinCor(o.p) : `<span class="zh">${esc(o.h)}</span>`);
      alvo.innerHTML = `<div class="exercicio"><div class="barra"><i style="width:${(i / perguntas.length) * 100}%"></i></div>${enunciado}<div class="opcoes">${opcoes.map((o, k) => `<button type="button" data-k="${k}">${rotulo(o)}</button>`).join('')}</div></div>`;
      if (tipo === 'ouvir') {
        falar(it.h);
        alvo.querySelector('[data-tocar]').onclick = () => falar(it.h);
      }
      alvo.querySelectorAll('[data-k]').forEach((b) =>
        b.addEventListener('click', () => {
          if (alvo.querySelector('.opcoes.respondida')) return;
          alvo.querySelector('.opcoes').classList.add('respondida');
          alvo.querySelectorAll('.opcoes button').forEach((x) => (x.disabled = true));
          const ok = opcoes[Number(b.dataset.k)] === it;
          if (ok) certas++;
          b.classList.add(ok ? 'certa' : 'errada');
          alvo.querySelector(`[data-k="${opcoes.indexOf(it)}"]`).classList.add('certa');
          setTimeout(() => {
            if (!alvo.isConnected) return;
            i++;
            ronda();
          }, ok ? 600 : 1500);
        }),
      );
    };
    ronda();
  };
}

iniciar();
