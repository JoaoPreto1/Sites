import { api } from '../api.js';
import { announce, num, pct, toast } from '../utils.js';

const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const arena = document.querySelector('[data-duelo]');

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

if (arena) {
  const slug = arena.dataset.duelo;
  const msg = arena.querySelector('[data-msg]');
  let ultimo = null;

  // Atualiza os dois tubos, as percentagens e os números
  const pintar = (d) => {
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
      arena.querySelector(`[data-gratis-n="${k}"]`).textContent = num(l.gratis);
      arena.querySelector(`[data-super-n="${k}"]`).textContent = num(l.super);
      if (ultimo && l.pontos > ultimo[k].pontos && !calmo) {
        tubo.classList.remove('sobe');
        void tubo.offsetWidth;
        tubo.classList.add('sobe');
      }
    }
    ultimo = d;
  };

  const marcarVoto = (lado) => {
    arena.querySelectorAll('[data-votar]').forEach((b) => {
      b.disabled = true;
      if (b.dataset.votar === lado) {
        b.classList.add('votado');
        b.textContent = 'Votou aqui ✓';
      }
    });
  };

  const atualizar = async () => {
    try {
      const { duelo, meuVoto } = await api(`/duelos/${slug}`);
      pintar(duelo);
      if (meuVoto) marcarVoto(meuVoto);
      if (duelo.estado !== arena.className.match(/arena--(\w+)/)?.[1]) location.reload();
    } catch {
      /* sem rede: tenta outra vez na próxima volta */
    }
  };

  arena.querySelectorAll('[data-votar]').forEach((b) =>
    b.addEventListener('click', async () => {
      const lado = b.dataset.votar;
      arena.querySelectorAll('[data-votar]').forEach((x) => (x.disabled = true));
      msg.classList.remove('erro');
      try {
        const { duelo } = await api(`/duelos/${slug}/votos`, { method: 'POST', body: { lado } });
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

// Partilhar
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
