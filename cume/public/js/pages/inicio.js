// A página inicial: o nome e a montanha afastam-se a ritmos diferentes ao rolar (profundidade),
// e na subida as fotografias trocam e a altitude conta conforme o passo que está no ecrã.
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt = (n) => `${Math.round(n).toLocaleString('pt-PT')} m`;

const heroi = document.querySelector('[data-heroi]');
const nome = heroi?.querySelector('.heroi__nome');
const monte = heroi?.querySelector('.heroi__m');
const subida = document.querySelector('[data-subida]');
const passos = [...document.querySelectorAll('[data-passo]')];
const fotos = [...document.querySelectorAll('[data-foto]')];
const altEl = document.querySelector('[data-alt]');
const reg = document.querySelector('[data-reg]');
const ALT_MIN = 2732;
const ALT_MAX = 4061;

let pedido = false;
let ativo = 0;

function atualizar() {
  pedido = false;
  const y = scrollY;
  const h = innerHeight;
  if (!calmo && heroi && y < h * 1.2) {
    // o nome sobe mais devagar do que a montanha: parece que estamos a subir
    nome.style.transform = `translate(-50%, ${y * 0.45}px)`;
    monte.style.transform = `translateY(${y * 0.12}px) scale(${1 + y / h / 12})`;
  }
  if (subida && altEl) {
    const r = subida.getBoundingClientRect();
    const prog = Math.min(1, Math.max(0, -r.top / (r.height - h)));
    // a altitude acompanha o passo do meio do ecrã e anda entre um e o seguinte
    const pos = prog * (passos.length - 1);
    const i = Math.min(passos.length - 1, Math.floor(pos));
    const a0 = Number(passos[i].dataset.alt);
    const a1 = Number(passos[Math.min(passos.length - 1, i + 1)].dataset.alt);
    altEl.textContent = fmt(a0 + (a1 - a0) * (pos - i));
    reg.style.height = `${((a0 + (a1 - a0) * (pos - i) - ALT_MIN) / (ALT_MAX - ALT_MIN)) * 100}%`;
    const novo = Math.round(pos);
    if (novo !== ativo) {
      fotos[ativo]?.classList.remove('on');
      fotos[novo]?.classList.add('on');
      ativo = novo;
    }
  }
}

addEventListener('scroll', () => {
  if (!pedido) {
    pedido = true;
    requestAnimationFrame(atualizar);
  }
}, { passive: true });
addEventListener('resize', atualizar);
atualizar();
