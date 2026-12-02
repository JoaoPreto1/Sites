import { api } from '../api.js';
import { clearErrors, showErrors } from '../forms.js';
import { currentUser, loginUrl } from '../session.js';
import { figureSvg } from '../shared/figura.js';
import { paintFabric } from '../shared/tecido.js';
import { announce, esc, euros, initialData } from '../utils.js';

const { fabrics = [], garments = [] } = initialData();
const form = document.querySelector('[data-desenho]');
const box = form?.querySelector('[data-form-error]');
const figure = document.querySelector('[data-figura]');
const stage = document.querySelector('[data-palco]');
const caption = document.querySelector('[data-legenda]');
const quoteBox = document.querySelector('[data-orcamento]');
const done = document.querySelector('[data-feito]');
const OPTION_KEYS = ['lapela', 'botoes', 'forro', 'bolsos'];

// Textura de cada tecido, desenhada uma vez e guardada
const textures = new Map();
function textureOf(slug) {
  if (!textures.has(slug)) {
    const f = fabrics.find((x) => x.slug === slug);
    textures.set(slug, paintFabric(document.createElement('canvas'), f, 384).toDataURL('image/jpeg', 0.85));
  }
  return textures.get(slug);
}

function state() {
  const data = new FormData(form);
  const garment = data.get('garment');
  const g = garments.find((x) => x.slug === garment);
  const options = Object.fromEntries(OPTION_KEYS.filter((k) => g.options.includes(k)).map((k) => [k, data.get(k)]));
  return { garment, fabric: data.get('fabric'), options, notes: data.get('notes') ?? '' };
}

function draw(s) {
  figure.innerHTML = figureSvg({ garment: s.garment, options: s.options, textureUrl: textureOf(s.fabric) });
  const g = garments.find((x) => x.slug === s.garment);
  const f = fabrics.find((x) => x.slug === s.fabric);
  caption.textContent = `${g.name} em ${f.name.replace(/^./, (c) => c.toLowerCase())}`;
}

// Opções e tecidos que não servem para a peça escolhida
function syncAvailability(s) {
  const g = garments.find((x) => x.slug === s.garment);
  document.querySelectorAll('[data-opcao]').forEach((fs) => (fs.hidden = !g.options.includes(fs.dataset.opcao)));
  form.querySelectorAll('input[name=fabric]').forEach((input) => {
    const f = fabrics.find((x) => x.slug === input.value);
    const short = f.metres < g.metres;
    input.closest('.escolha').classList.toggle('escolha--off', short);
    const small = input.closest('.escolha').querySelector('small');
    small.textContent = short ? 'Sem metros para esta peça' : `${f.tierLabel}${f.extra ? ` · +${euros(f.extra)}` : ''}`;
  });
}

let timer;
let seq = 0;
async function refreshQuote(s) {
  const mine = ++seq;
  try {
    const { quote } = await api('/orcamento', { method: 'POST', body: { garment: s.garment, fabric: s.fabric, options: s.options } });
    if (mine !== seq) return;
    quoteBox.innerHTML = `<h2 class="mono">A tua conta</h2>
      <ul>${quote.lines.map((l) => `<li><span>${esc(l.label)}</span><span>${euros(l.value)}</span></li>`).join('')}</ul>
      <p class="conta__t"><span>Total</span><b>${euros(quote.total)}</b></p>
      <p class="conta__s">Sinal de ${euros(quote.deposit)} · ${quote.metres.toLocaleString('pt-PT')} m de tecido · pronto em ${quote.weeks} semanas</p>`;
  } catch {
    /* o preço anterior fica à vista */
  }
}

function update() {
  const s = state();
  syncAvailability(s);
  draw(s);
  // O endereço guarda a escolha: dá para partilhar e volta igual depois de entrar na conta
  const q = new URLSearchParams({ peca: s.garment, tecido: s.fabric, ...s.options });
  history.replaceState(null, '', `/desenhar?${q}`);
  clearTimeout(timer);
  timer = setTimeout(() => refreshQuote(s), 120);
}

if (form) {
  form.addEventListener('change', (e) => {
    if (e.target.name === 'notes') return;
    update();
    if (e.target.name === 'garment' || e.target.name === 'fabric') announce(caption.textContent);
  });
  update();

  // A peça inclina-se para o lado do rato, como num espelho de provador
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    stage.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      figure.style.transform = `rotateY(${x * 28}deg) rotateX(${-y * 8}deg)`;
    });
    stage.addEventListener('pointerleave', () => (figure.style.transform = ''));
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors(form, box);
    if (!currentUser()) {
      window.location.href = loginUrl(window.location.pathname + window.location.search);
      return;
    }
    const button = form.querySelector('[type=submit]');
    button.disabled = true;
    const s = state();
    try {
      const { order } = await api('/encomendas', { method: 'POST', auth: true, body: { garment: s.garment, fabric: s.fabric, options: s.options, notes: s.notes } });
      form.hidden = true;
      done.hidden = false;
      done.innerHTML = `<p class="mono ouro">Encomenda n.º ${order.number}</p>
        <h2>Está na mesa <br><i>de corte.</i></h2>
        <p>${esc(order.garmentName)} em ${esc(order.fabricName.replace(/^./, (c) => c.toLowerCase()))}, ${euros(order.price)}. O sinal de ${euros(order.deposit)} paga-se na primeira consulta, quando tirarmos as medidas.</p>
        <p class="heroi__ac"><a class="bt" href="/marcar?tipo=consulta&amp;encomenda=${encodeURIComponent(order.id)}">Marcar a consulta</a><a class="lk" href="/conta">Ver na minha conta</a></p>`;
      done.focus();
    } catch (err) {
      if (err.status === 401) {
        window.location.href = loginUrl(window.location.pathname + window.location.search);
        return;
      }
      showErrors(form, box, err);
      button.disabled = false;
    }
  });
}
