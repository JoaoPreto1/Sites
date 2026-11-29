import { api } from '../api.js';
import { clearErrors, showErrors } from '../forms.js';
import { currentUser, loginUrl } from '../session.js';
import { announce, esc, euros, hora, num } from '../utils.js';

const raiz = document.querySelector('[data-compra]');
const form = raiz?.querySelector('[data-form-compra]');
const box = form?.querySelector('[data-form-error]');
const slug = raiz?.dataset.slug;
const nomes = Object.fromEntries([...(form?.querySelectorAll('.lado') ?? [])].map((l) => [l.querySelector('input').value, l.querySelector('b').textContent]));

let mult = 1;
let limites = null;
const inicial = JSON.parse(document.getElementById("initial-data")?.textContent ?? "{}");

// Quantidade escolhida: um dos pacotes ou o número escrito em "outro"
const quantidade = () => {
  if (form.pacote.value !== "outro") return Number(form.pacote.value);
  const n = Math.round(Number(form.querySelector("#c-qtd").value));
  return Number.isFinite(n) ? Math.min(50, Math.max(1, n)) : 1;
};

// O tubo antes e depois da compra (os dois lados contam, porque a parte é relativa)
function previsao(qtd, lado) {
  const extra = qtd * 10 * mult;
  const a = inicial.a + (lado === "a" ? extra : 0);
  const b = inicial.b + (lado === "b" ? extra : 0);
  const total0 = inicial.a + inicial.b || 1;
  const antes = Math.round(((lado === "a" ? inicial.a : inicial.b) / total0) * 10000) / 100;
  const depois = Math.round(((lado === "a" ? a : b) / (a + b || 1)) * 10000) / 100;
  const dec = (n) => n.toLocaleString("pt-PT", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const prev = raiz.querySelector("[data-prev]");
  prev.style.setProperty("--c", lado === "a" ? "var(--a)" : "var(--b)");
  raiz.querySelector("[data-prev-antes]").style.height = `${antes}%`;
  // A parte nova fica por cima da que já existia (com um mínimo para se ver)
  const novo = raiz.querySelector("[data-prev-depois]");
  novo.style.bottom = `${antes}%`;
  novo.style.height = `${Math.max(3, depois - antes)}%`;
  novo.style.opacity = depois > antes ? "1" : "0";
  raiz.querySelector("[data-prev-nome]").textContent = nomes[lado];
  raiz.querySelector("[data-prev-de]").textContent = `${dec(antes)}%`;
  raiz.querySelector("[data-prev-para]").textContent = `${dec(depois)}% (+${extra.toLocaleString("pt-PT")} pontos)`;
}

function resumo() {
  const qtd = quantidade();
  const lado = form.lado.value;
  form.querySelector("[data-outro]").hidden = form.pacote.value !== "outro";
  previsao(qtd, lado);
  form.querySelector('[data-r-pontos]').textContent = num(qtd * 10 * mult);
  form.querySelector('[data-r-lado]').textContent = nomes[lado];
  form.querySelector('[data-r-total]').textContent = num(qtd);
  if (limites) {
    const g = form.querySelector('[data-r-gasto]');
    g.textContent = limites.pausaAte
      ? 'A sua conta está em pausa: não é possível comprar super-votos.'
      : `Hoje já gastou ${euros(limites.gasto)} de ${euros(limites.limite)}. Pode gastar mais ${euros(limites.disponivel)}.`;
    form.querySelector('[data-pagar]').disabled = Boolean(limites.pausaAte) || qtd > limites.disponivel;
    form.querySelectorAll('[name=pacote]').forEach((i) => (i.closest('.pacote').title = i.value !== 'outro' && Number(i.value) > limites.disponivel ? 'Passa do seu limite de hoje' : ''));
  }
}

async function iniciar() {
  // Sem sessão guardada vai logo entrar, sem pedir nada ao servidor
  if (!currentUser()) return window.location.replace(loginUrl());
  try {
    const r = await api('/conta/limites', { auth: true });
    limites = r.limites;
    if (r.horaDupla.ativa) {
      mult = r.horaDupla.multiplicador;
      raiz.querySelector('[data-hd-txt]').innerHTML = `<strong>Hora dupla até às ${esc(hora(r.horaDupla.fim))}: cada super-voto vale ${10 * mult} votos.</strong>`;
    }
    resumo();
  } catch (err) {
    if (err.status === 401) window.location.replace(loginUrl());
    else if (err.status === 403) {
      box.textContent = 'Os super-votos são para contas de cliente. Entre com outra conta.';
      box.hidden = false;
    }
  }
}

if (form) {
  const tel = form.querySelector('[data-tel]');
  const cartao = form.querySelector('[data-cartao]');
  form.querySelector('#c-qtd').addEventListener('input', resumo);
  form.addEventListener('change', () => {
    const mb = form.metodo.value === 'mbway';
    tel.hidden = !mb;
    cartao.hidden = mb;
    resumo();
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors(form, box);
    const botao = form.querySelector('[data-pagar]');
    botao.disabled = true;
    const dados = {
      slug,
      lado: form.lado.value,
      qtd: quantidade(),
      metodo: form.metodo.value,
      telefone: form.metodo.value === 'mbway' ? form.telefone.value : undefined,
      maior18: form.maior18.checked,
      semPremio: form.semPremio.checked,
    };
    try {
      const { order, duelo, limites: novos } = await api('/super-votos', { method: 'POST', body: dados, auth: true });
      limites = novos;
      const feito = raiz.querySelector('[data-feito]');
      const l = duelo[order.lado];
      feito.innerHTML = `<h2>${num(order.pontos)} pontos para ${esc(l.nome)}</h2>
        <p>${num(order.qtd)} ${order.qtd === 1 ? 'super-voto' : 'super-votos'} · ${euros(order.euros)} · fatura ${esc(order.numero)} (pagamento de teste)${order.multiplicador > 1 ? ' · hora dupla' : ''}.</p>
        <p>${esc(l.nome)} tem agora ${String(l.pct).replace('.', ',')}% dos pontos. Hoje já gastou ${euros(novos.gasto)} de ${euros(novos.limite)}.</p>
        <div class="feito__bts"><a class="bt bt--cheio" href="/duelos/${esc(slug)}">Ver o tubo a encher</a><a class="bt bt--linha" href="/conta">A minha conta</a></div>`;
      form.hidden = true;
      feito.hidden = false;
      feito.focus();
      announce(`Pagamento aceite. ${order.pontos} pontos para ${l.nome}.`);
    } catch (err) {
      if (err.status === 401) return window.location.replace(loginUrl());
      // O pacote não é um campo da API: o erro da quantidade aparece junto dos pacotes
      showErrors(form, box, err);
      botao.disabled = false;
      resumo();
    }
  });

  resumo();
  iniciar();
}
