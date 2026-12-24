// A manhã da barbearia: desmarcar alguém, ver quem é avisado e quem se senta a seguir.
// Sem WebGL a história conta-se na mesma, com as horas e a lista de espera.
const { cadeiras, fila } = JSON.parse(document.getElementById('initial-data').textContent);
const lugares = cadeiras.map(([hora, nome, dur]) => ({ hora, nome, dur }));
const $ = (id) => document.getElementById(id);
const calma = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esperar = (ms) => new Promise((r) => setTimeout(r, calma ? Math.min(ms, 600) : ms));
const botoes = [...document.querySelectorAll('[data-lugar]')];
let cena = null;
let ocupado = false;
let vaga = { i: 4, saiu: 'Hugo' };

function escreverHoras() {
  botoes.forEach((b, i) => {
    const l = lugares[i];
    b.className = l.nome ? (ocupado ? 'espera' : '') : 'livre';
    b.disabled = !l.nome;
    b.setAttribute('aria-disabled', String(ocupado));
    b.children[1].textContent = l.nome ?? 'livre';
    b.children[2].textContent = l.nome ? ', desmarcar' : '';
  });
}

const el = (tag, texto, classe) => Object.assign(document.createElement(tag), { textContent: texto, className: classe ?? '' });

// quem: a pessoa que já aceitou, se houver
function escreverFila(quem = null) {
  const l = lugares[vaga.i];
  const h = $('vaga');
  h.className = `fila__hora${quem ? ' cheia' : ''}`;
  h.replaceChildren(el('h2', quem ? `${l.hora} já está ocupada` : `${l.hora} ficou livre`), el('p', quem ? `O ${quem.nome} vem no lugar que era do ${vaga.saiu}. A cadeira não ficou vazia.` : `${l.dur} minutos com o Duarte. O ${vaga.saiu} desmarcou às 08:42.`));
  let vez = 0;
  $('fila').replaceChildren(
    ...fila.slice(0, 3).map((p) => {
      const cabe = p.dur <= l.dur && p.nome !== vaga.saiu;
      if (cabe) vez++;
      const vem = p === quem;
      const li = el('li', '', vem ? 'vem' : !cabe ? 'nao' : vez === 1 && !quem ? 'responde' : '');
      li.append(el('h3', p.nome), el('p', p.nota), el('p', vem ? `Aceitou, vem às ${l.hora}` : quem ? 'Continua à espera' : p.nome === vaga.saiu ? 'Quer outra hora' : !cabe ? 'Não cabe nesta hora' : vez === 1 ? 'A responder, até às 08:53' : 'A seguir', 'estado'));
      return li;
    }),
  );
  const primeira = quem ?? fila.find((p) => p.dur <= l.dur && p.nome !== vaga.saiu);
  $('elo').replaceChildren(
    el('h3', quem ? 'E a cadeia' : `Se o ${primeira.nome} aceitar`),
    el('p', primeira.tem ? (quem ? `A hora que tinha, ${primeira.tem}, já foi oferecida ao Zeca.` : `A hora que tem, ${primeira.tem}, é oferecida a seguir.`) : 'Não tinha outra hora marcada, por isso a cadeia acaba aqui.'),
    el('p', 'A vaga em cadeia', 'estado'),
  );
}

const avisar = (t) => ($('avisos').textContent = t);

async function preencher() {
  const l = lugares[vaga.i];
  const quem = fila.find((p) => p.dur <= l.dur && p.nome !== vaga.saiu);
  l.nome = quem.nome;
  escreverFila(quem);
  avisar(`O ${quem.nome} aceitou e vem às ${l.hora}.`);
  await cena?.entrar(quem.nome, vaga.i);
  escreverHoras();
  await esperar(500);
  fila.splice(fila.indexOf(quem), 1);
}

async function desmarcar(i) {
  if (ocupado || !lugares[i]?.nome) return;
  ocupado = true;
  const l = lugares[i];
  const saiu = l.nome;
  vaga = { i, saiu };
  await cena?.focar(i);
  marcarFoco(i);
  l.nome = null;
  if (!fila.some((p) => p.nome === saiu)) fila.push({ nome: saiu, dur: l.dur, nota: `Tinha as ${l.hora} e quer outra hora.` });
  escreverHoras();
  escreverFila();
  avisar(`O ${saiu} desmarcou as ${l.hora}.`);
  await cena?.sair(i);
  await esperar(1300);
  await preencher();
  ocupado = false;
  escreverHoras();
  botoes[i].focus({ preventScroll: true });
  $('dica').textContent = 'Carrega noutra pessoa e repete.';
}

function marcarFoco(i, modo = calma ? 'auto' : 'smooth') {
  botoes.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
  const faixa = $('horas');
  if (faixa.scrollWidth > faixa.clientWidth + 4) {
    const b = botoes[i].parentElement;
    faixa.scrollTo({ left: b.offsetLeft - (faixa.clientWidth - b.offsetWidth) / 2, behavior: modo });
  }
}

botoes.forEach((b, i) => b.addEventListener('click', async () => {
  await ligar();
  desmarcar(i);
}));

// O 3D só é carregado quando alguém mexe na página. Até lá fica a imagem, que é igual.
let ligando = null;
function ligar() {
  ligando ??= (async () => {
    try {
      const { criarCena } = await import('../cena/cadeiras.js');
      const tela = $('tela');
      cena = criarCena(tela, lugares.map((l) => l.nome), { calma, sombra: innerWidth < 760 ? 1536 : 3072 });
      document.documentElement.classList.add('com-cena');
      const sala = document.querySelector('.hero');
      sala.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'mouse') cena.olhar(e);
      });
      tela.addEventListener('click', (e) => {
        cena.olhar(e);
        const i = cena.lugarEm(e);
        if (i >= 0) desmarcar(i);
      });
    } catch (err) {
      console.info('Sem 3D neste browser, fica a imagem.', err.message);
    }
    // a primeira história corre sozinha uma vez
    if (!ocupado && !lugares[vaga.i].nome) {
      ocupado = true;
      escreverHoras();
      await esperar(900);
      await preencher();
      ocupado = false;
      escreverHoras();
    }
  })();
  return ligando;
}
marcarFoco(4, 'auto');
for (const ev of ['pointermove', 'pointerdown', 'touchstart', 'wheel', 'keydown', 'scroll']) addEventListener(ev, () => ligar(), { once: true, passive: true });

// ---------- andar no tempo
const tempo = $('tempo');
const momentos = [...document.querySelectorAll('.momento')];
tempo.addEventListener('input', () => {
  const n = Number(tempo.value);
  const hora = momentos[n].querySelector('h3').textContent;
  momentos.forEach((m, i) => m.classList.toggle('depois', i > n));
  tempo.nextElementSibling.textContent = hora;
  tempo.setAttribute('aria-valuetext', hora);
});
