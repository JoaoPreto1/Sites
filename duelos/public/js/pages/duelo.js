import { api } from '../api.js';
import { clearErrors, showErrors } from '../forms.js';
import { currentUser } from '../session.js';
import { announce, contar, esc, ha, num, pct, toast } from '../utils.js';

const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const arena = document.querySelector('[data-duelo]');
const slug = arena?.dataset.duelo;
let meuVoto = null;
let ultimo = null;

// ---------- Relógio: dias, horas, minutos e segundos até fechar (ou abrir) ----------
function relogio(el) {
  const alvo = Date.parse(el.dataset.relogio);
  const campos = Object.fromEntries([...el.querySelectorAll('[data-r]')].map((b) => [b.dataset.r, b]));
  const tic = () => {
    const falta = Math.max(0, alvo - Date.now());
    const s = Math.floor(falta / 1000);
    campos.d.textContent = Math.floor(s / 86400);
    campos.h.textContent = String(Math.floor((s % 86400) / 3600)).padStart(2, '0');
    campos.m.textContent = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    campos.s.textContent = String(s % 60).padStart(2, '0');
    if (!falta) {
      clearInterval(id);
      // Fechou (ou abriu): recarrega para mostrar o resultado
      setTimeout(() => location.reload(), 1500);
    }
  };
  const id = setInterval(tic, 1000);
  tic();
}
document.querySelectorAll('[data-relogio]').forEach(relogio);

// ---------- Ao vivo ----------
const vivo = document.querySelector('[data-vivo]');
const comDuelo = vivo?.dataset.vivoDuelo !== 'nao';
function pintarVivo(lista) {
  if (!vivo || !lista?.length) return;
  const vistos = new Set([...vivo.querySelectorAll('[data-id]')].map((li) => li.dataset.id));
  const novos = lista.filter((a) => !vistos.has(a.id));
  if (!novos.length && vistos.size) {
    vivo.querySelectorAll('time[data-ha]').forEach((t) => (t.textContent = ha(t.dateTime)));
    return;
  }
  vivo.innerHTML = lista
    .map(
      (a) => `<li class="vivo__i vivo__i--${a.tipo} vivo__i--${a.lado}" data-id="${esc(a.id)}"${vistos.size && !vistos.has(a.id) ? '' : ' style="animation:none"'}><span class="vivo__q">${a.tipo === 'super' ? `+${num(a.qtd)} super` : `+${num(a.qtd)}`}</span><span class="vivo__tx">${a.tipo === 'super' ? (a.qtd === 1 ? 'Um super-voto' : `${num(a.qtd)} super-votos`) : a.qtd === 1 ? 'Um voto' : `${num(a.qtd)} votos`} para <b>${esc(a.nome)}</b>${comDuelo ? ` <a href="/duelos/${esc(a.slug)}">ver duelo</a>` : ''}</span><time datetime="${esc(a.createdAt)}" data-ha>${ha(a.createdAt)}</time></li>`,
    )
    .join('');
}

// ---------- Os tubos ----------
function pintar(d) {
  for (const k of ['a', 'b']) {
    const l = d[k];
    const tubo = arena.querySelector(`[data-tubo="${k}"]`);
    if (!tubo) continue;
    tubo.querySelector('[data-gratis]').style.height = `${l.enchimento.gratis}%`;
    const pago = tubo.querySelector('[data-pago]');
    pago.style.bottom = `${l.enchimento.gratis}%`;
    pago.style.height = `${l.enchimento.pago}%`;
    tubo.setAttribute('aria-label', `${l.nome}: ${pct(l.pct)} dos pontos`);
    arena.querySelector(`[data-pct="${k}"]`).textContent = pct(l.pct);
    contar(arena.querySelector(`[data-gratis-n="${k}"]`), l.gratis);
    contar(arena.querySelector(`[data-super-n="${k}"]`), l.super);
    if (ultimo && l.pontos > ultimo[k].pontos && !calmo) {
      tubo.classList.remove('sobe');
      void tubo.offsetWidth;
      tubo.classList.add('sobe');
    }
  }
  ultimo = d;
}

function marcarVoto(lado) {
  meuVoto = lado ?? meuVoto;
  arena.querySelectorAll('[data-votar]').forEach((b) => {
    b.disabled = true;
    if (b.dataset.votar === lado) {
      b.classList.add('votado');
      b.innerHTML = 'Votou aqui <span aria-hidden="true">✓</span>';
    }
  });
  if (meuVoto) arena.querySelector('[data-depois-voto]')?.removeAttribute('hidden');
}

if (arena) {
  const msg = arena.querySelector('[data-msg]');
  const naInicial = document.body.classList.contains('inicio');

  const atualizar = async () => {
    try {
      const r = await api(`/duelos/${slug}`, { auth: true });
      pintar(r.duelo);
      if (r.meuVoto) marcarVoto(r.meuVoto);
      if (!naInicial) pintarVivo(r.atividade);
      if (r.duelo.estado !== arena.className.match(/arena--(\w+)/)?.[1]) location.reload();
    } catch {
      /* sem rede: tenta outra vez na próxima volta */
    }
    if (naInicial) {
      try {
        pintarVivo((await api('/atividade?limite=8')).atividade);
      } catch {}
    }
  };

  arena.querySelectorAll('[data-votar]').forEach((b) =>
    b.addEventListener('click', async () => {
      const lado = b.dataset.votar;
      arena.querySelectorAll('[data-votar]').forEach((x) => (x.disabled = true));
      msg.classList.remove('erro');
      try {
        const { duelo } = await api(`/duelos/${slug}/votos`, { method: 'POST', body: { lado }, auth: true });
        pintar(duelo);
        marcarVoto(lado);
        msg.textContent = `Voto contado para ${duelo[lado].nome}. Quer dar mais força? Use um super-voto.`;
        announce(msg.textContent);
      } catch (err) {
        msg.classList.add('erro');
        msg.textContent = err.message;
        if (err.status === 409) marcarVoto(null);
        else arena.querySelectorAll('[data-votar]').forEach((x) => (x.disabled = false));
      }
    }),
  );

  // Os tubos enchem em direto: pergunta ao servidor de poucos em poucos segundos,
  // e pára quando o separador não está à vista
  atualizar();
  let timer = setInterval(atualizar, 5000);
  document.addEventListener('visibilitychange', () => {
    clearInterval(timer);
    if (!document.hidden) {
      atualizar();
      timer = setInterval(atualizar, 5000);
    }
  });
}

// ---------- Argumentos ----------
const secArgs = document.querySelector('[data-argumentos]');
if (secArgs) {
  const form = secArgs.querySelector('[data-form-arg]');
  const entrar = secArgs.querySelector('[data-arg-entrar]');
  const user = currentUser();
  if (form && user?.role === 'cliente') {
    form.hidden = false;
    entrar.hidden = true;
  }

  const cartao = (a) => `<li class="arg arg--${a.lado}" data-arg="${esc(a.id)}">
    <p class="arg__tx">${esc(a.texto)}</p>
    <p class="arg__pe"><span class="arg__autor">${esc(a.autor)} · ${ha(a.createdAt)}</span>
    <span class="arg__acoes">${a.meu ? `<button class="arg__mini" type="button" data-apagar-arg="${esc(a.id)}">Apagar</button>` : `<button class="arg__mini" type="button" data-denunciar="${esc(a.id)}">Denunciar</button>`}
    <button class="arg__apoio" type="button" data-apoiar="${esc(a.id)}" aria-pressed="${a.apoiei}" aria-label="Apoiar este argumento (${num(a.apoios)} apoios)"><span aria-hidden="true">▲</span> <b>${num(a.apoios)}</b></button></span></p>
  </li>`;

  const pintarArgs = (r) => {
    for (const k of ['a', 'b']) {
      const ol = secArgs.querySelector(`[data-args="${k}"]`);
      const nome = secArgs.querySelector(`.args__c--${k} .args__t`).textContent.replace(/^Porquê\s*/, '').replace(/\?$/, '');
      ol.innerHTML = r[k].length ? r[k].map(cartao).join('') : `<li class="args__vazio">Ainda ninguém defendeu ${esc(nome)}.</li>`;
    }
  };
  const carregar = async () => pintarArgs(await api(`/duelos/${secArgs.dataset.argumentos}/argumentos`, { auth: true }));
  carregar().catch(() => {});

  secArgs.addEventListener('click', async (e) => {
    const apoiar = e.target.closest('[data-apoiar]');
    const denunciar = e.target.closest('[data-denunciar]');
    const apagar = e.target.closest('[data-apagar-arg]');
    try {
      if (apoiar) {
        const r = await api(`/argumentos/${apoiar.dataset.apoiar}/apoiar`, { method: 'POST' });
        apoiar.setAttribute('aria-pressed', String(r.apoiei));
        apoiar.querySelector('b').textContent = num(r.apoios);
        apoiar.setAttribute('aria-label', `Apoiar este argumento (${num(r.apoios)} apoios)`);
      } else if (denunciar) {
        if (!confirm('Denunciar este argumento? Com várias denúncias fica escondido até a equipa o ver.')) return;
        await api(`/argumentos/${denunciar.dataset.denunciar}/denunciar`, { method: 'POST' });
        denunciar.textContent = 'Denunciado';
        denunciar.disabled = true;
      } else if (apagar) {
        if (!confirm('Apagar o seu argumento?')) return;
        await api(`/argumentos/${apagar.dataset.apagarArg}`, { method: 'DELETE', auth: true });
        toast('Argumento apagado');
        carregar();
      }
    } catch (err) {
      toast(err.message, { erro: true });
    }
  });

  if (form) {
    const texto = form.querySelector('textarea');
    const conta = form.querySelector('[data-conta-letras]');
    texto.addEventListener('input', () => (conta.textContent = `${texto.value.length} / 160`));
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const box = form.querySelector('[data-form-error]');
      clearErrors(form, box);
      try {
        await api(`/duelos/${secArgs.dataset.argumentos}/argumentos`, { method: 'POST', auth: true, body: { lado: form.lado.value, texto: texto.value } });
        form.reset();
        conta.textContent = '0 / 160';
        toast('Argumento publicado');
        carregar();
      } catch (err) {
        showErrors(form, box, err);
      }
    });
  }
}

// ---------- Partilhar ----------
const url = location.origin + location.pathname;
document.querySelector('[data-copiar]')?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(url);
    toast('Ligação copiada');
  } catch {
    toast(url);
  }
});
const wa = document.querySelector('[data-whatsapp]');
if (wa) wa.href += encodeURIComponent(url);
const partilhar = document.querySelector('[data-partilhar]');
if (partilhar && navigator.share) {
  partilhar.hidden = false;
  partilhar.addEventListener('click', () => navigator.share({ title: document.title, url }).catch(() => {}));
}

// Imagem "Eu votei" (1080 × 1350) feita no próprio browser, para descarregar ou partilhar
async function criarImagem() {
  if (!ultimo) return;
  if (!meuVoto) return toast('Vote primeiro, depois crie a imagem com o seu voto.', { erro: true });
  const d = ultimo;
  const c = document.createElement('canvas');
  c.width = 1080;
  c.height = 1350;
  const g = c.getContext('2d');
  await Promise.all([document.fonts.load('400 120px Anton'), document.fonts.load('700 40px Manrope')]).catch(() => {});
  const carregar = (src) => new Promise((ok, falha) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = falha;
    img.src = src;
  });
  // Quem não tem fotografia (cartaz) fica com um fundo da cor do lado e as iniciais
  const [ia, ib] = await Promise.all(['a', 'b'].map((k) => {
    const img = arena.querySelector(`.foto--${k} img`);
    return img ? carregar(img.currentSrc) : Promise.resolve({ cartaz: arena.querySelector(`.foto--${k} .cartaz__i`)?.textContent ?? '', lado: k });
  }));
  g.fillStyle = '#07090d';
  g.fillRect(0, 0, 1080, 1350);
  const desenhar = (img, x, apagado) => {
    g.save();
    g.beginPath();
    g.rect(x, 0, 540, 760);
    g.clip();
    if (img.cartaz !== undefined) {
      const fundo = g.createLinearGradient(x, 0, x + 540, 760);
      fundo.addColorStop(0, img.lado === 'a' ? '#15466b' : '#5a4209');
      fundo.addColorStop(1, '#07090d');
      g.fillStyle = fundo;
      g.globalAlpha = apagado ? 0.45 : 1;
      g.fillRect(x, 0, 540, 760);
      g.strokeStyle = 'rgba(255,255,255,.6)';
      g.lineWidth = 4;
      g.font = '400 300px Anton, Impact';
      g.textAlign = 'center';
      g.strokeText(img.cartaz, x + 270, 470);
      g.restore();
      return;
    }
    const escala = Math.max(540 / img.width, 760 / img.height);
    g.filter = apagado ? 'grayscale(1) brightness(0.5)' : 'none';
    g.drawImage(img, x + (540 - img.width * escala) / 2, 0, img.width * escala, img.height * escala);
    g.restore();
  };
  desenhar(ia, 0, meuVoto !== 'a');
  desenhar(ib, 540, meuVoto !== 'b');
  const grad = g.createLinearGradient(0, 520, 0, 780);
  grad.addColorStop(0, 'rgba(7,9,13,0)');
  grad.addColorStop(1, '#07090d');
  g.fillStyle = grad;
  g.fillRect(0, 520, 1080, 260);
  const cor = meuVoto === 'a' ? '#6ec6ff' : '#f5c542';
  g.textAlign = 'center';
  g.fillStyle = '#a9b3c1';
  g.font = '700 34px Manrope, Arial';
  g.fillText('EU VOTEI', 540, 840);
  g.fillStyle = cor;
  g.font = '400 150px Anton, Impact';
  g.fillText(d[meuVoto].nome.toUpperCase(), 540, 990, 1000);
  // Barra dos dois lados
  const x0 = 90;
  const w = 900;
  const wa = Math.round((w * d.a.pct) / 100);
  g.fillStyle = '#6ec6ff';
  g.fillRect(x0, 1060, wa, 40);
  g.fillStyle = '#f5c542';
  g.fillRect(x0 + wa, 1060, w - wa, 40);
  g.font = '800 34px Manrope, Arial';
  g.textAlign = 'left';
  g.fillStyle = '#6ec6ff';
  g.fillText(`${d.a.nome} ${pct(d.a.pct)}`, x0, 1150, 440);
  g.textAlign = 'right';
  g.fillStyle = '#f5c542';
  g.fillText(`${pct(d.b.pct)} ${d.b.nome}`, x0 + w, 1150, 440);
  g.textAlign = 'center';
  g.fillStyle = '#eef2f7';
  g.font = '400 54px Anton, Impact';
  g.fillText('DUELOS.IO', 540, 1270);
  const blob = await new Promise((ok) => c.toBlob(ok, 'image/png'));
  const ficheiro = new File([blob], `eu-votei-${d[meuVoto].nome.toLowerCase().replace(/\s+/g, '-')}.png`, { type: 'image/png' });
  if (navigator.canShare?.({ files: [ficheiro] })) {
    await navigator.share({ files: [ficheiro], title: 'Eu votei', text: `${d.pergunta} ${url}` }).catch(() => {});
  } else {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = ficheiro.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast('Imagem descarregada');
  }
}
document.querySelectorAll('[data-imagem]').forEach((b) => b.addEventListener('click', () => criarImagem().catch(() => toast('Não foi possível criar a imagem', { erro: true }))));
