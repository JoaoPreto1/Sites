import { api } from '../api.js';
import { requireRole } from '../session.js';
import { copiaProgresso, guardarProgresso } from '../store.js';
import { dayLong, dayShort, esc, nf } from '../utils.js';

const raiz = document.querySelector('[data-progresso]');
const corpo = raiz.querySelector('[data-g-corpo]');
const SENS = { custou: 'Custou', bem: 'Correu bem', facil: 'Fácil' };

const user = await requireRole('pessoa');
if (user) carregar();

async function carregar() {
  let dados;
  let offline = false;
  try {
    dados = await api('/progresso', { auth: true });
    guardarProgresso(dados);
  } catch (err) {
    raiz.querySelector('[data-carrega]').hidden = true;
    corpo.hidden = false;
    if (err.status === 404) {
      corpo.innerHTML = '<div class="vazio"><h2>Ainda não tens plano</h2><p>O progresso aparece aqui depois dos primeiros treinos.</p><a class="bt bt--lima" href="/criar">Criar o meu plano</a></div>';
      return;
    }
    if (err.status !== 0 || !(dados = copiaProgresso())) {
      corpo.innerHTML = `<div class="vazio"><h2>Não foi possível abrir o progresso</h2><p>${esc(err.message)}</p></div>`;
      return;
    }
    offline = true;
  }
  offline ||= !navigator.onLine;
  raiz.querySelector('[data-offline]').hidden = !offline;
  mostrar(dados);
}

// ---------- gráficos ----------

const W = 420;
const H = 210;
const M = { t: 18, r: 12, b: 30, l: 34 };

function barrasSemana(semanas, atual) {
  const max = Math.max(1, ...semanas.map((s) => s.planeadas));
  const iw = W - M.l - M.r;
  const ih = H - M.t - M.b;
  const bw = iw / semanas.length;
  const y = (v) => M.t + ih - (v / max) * ih;
  const ref = Array.from({ length: max + 1 }, (_, v) => `<line class="ref" x1="${M.l}" x2="${W - M.r}" y1="${y(v)}" y2="${y(v)}"/><text x="${M.l - 10}" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('');
  const barras = semanas
    .map((s, i) => {
      const x = M.l + i * bw + bw * 0.18;
      const w = bw * 0.64;
      return `<rect class="b-p" x="${x}" y="${y(s.planeadas)}" width="${w}" height="${y(0) - y(s.planeadas)}" rx="5"/>
        ${s.feitas ? `<rect class="b-f" x="${x}" y="${y(Math.min(s.feitas, max))}" width="${w}" height="${y(0) - y(Math.min(s.feitas, max))}" rx="5"/>` : ''}
        <text x="${x + w / 2}" y="${H - 10}" text-anchor="middle"${s.semana === atual ? ' class="v"' : ''}>S${s.semana}</text>`;
    })
    .join('');
  const desc = semanas.map((s) => `semana ${s.semana}: ${s.feitas} de ${s.planeadas}`).join('; ');
  return `<svg class="graf" viewBox="0 0 ${W} ${H}" role="img" aria-label="Treinos feitos por semana. ${desc}">${ref}${barras}</svg>`;
}

function linha(pontos, { min = 0, max, rotulo, cls = '', fmt = (v) => v }) {
  const iw = W - M.l - M.r;
  const ih = H - M.t - M.b;
  const top = max ?? Math.max(...pontos.map((p) => p.v)) * 1.15;
  const bot = Math.min(min, ...pontos.map((p) => p.v));
  const x = (i) => M.l + (pontos.length === 1 ? iw / 2 : (i / (pontos.length - 1)) * iw);
  const y = (v) => M.t + ih - ((v - bot) / (top - bot || 1)) * ih;
  const passos = 4;
  const ref = Array.from({ length: passos + 1 }, (_, k) => {
    const v = bot + ((top - bot) * k) / passos;
    return `<line class="ref" x1="${M.l}" x2="${W - M.r}" y1="${y(v)}" y2="${y(v)}"/><text x="${M.l - 10}" y="${y(v) + 4}" text-anchor="end">${Math.round(v)}</text>`;
  }).join('');
  const d = pontos.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(' ');
  const marcas = pontos.map((p, i) => `<circle class="p ${cls ? 'p--lima' : ''}" cx="${x(i)}" cy="${y(p.v)}" r="4.5"/>`).join('');
  const eixo = pontos.map((p, i) => (pontos.length <= 8 || i % Math.ceil(pontos.length / 8) === 0 || i === pontos.length - 1 ? `<text x="${x(i)}" y="${H - 10}" text-anchor="middle">${esc(p.r)}</text>` : '')).join('');
  const ult = pontos.at(-1);
  const desc = pontos.map((p) => `${p.r}: ${fmt(p.v)}`).join('; ');
  return `<svg class="graf" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(rotulo)}. ${esc(desc)}">${ref}<path class="l ${cls}" d="${d}"/>${marcas}${eixo}<text class="v" x="${x(pontos.length - 1)}" y="${y(ult.v) - 12}" text-anchor="middle">${esc(fmt(ult.v))}</text></svg>`;
}

// ---------- página ----------

function mostrar(d) {
  raiz.querySelector('[data-carrega]').hidden = true;
  raiz.querySelector('[data-g-sub]').textContent = `${d.plano.nome} · semana ${d.semanaAtual} de ${d.plano.semanas}`;
  corpo.hidden = false;
  const t = d.total;
  const pct = t.passadas ? Math.round((t.feitas / t.passadas) * 100) : 0;
  const comEsforco = d.semanas.filter((s) => s.esforco !== null);

  const frase = t.feitas
    ? `Fizeste <b>${t.feitas} de ${t.passadas}</b> treinos até hoje${t.seguidas > 1 ? `, os últimos <b>${t.seguidas} seguidos</b>` : ''}. São <b>${nf(t.reps)} repetições</b> e <b>${nf(t.minutos)} minutos</b> a mexer.`
    : 'Ainda não registaste treinos. Quando fizeres o primeiro, a evolução aparece aqui.';

  corpo.innerHTML = `
  <div class="prog__res">
    <section class="painel-c"><h2 class="k">Até agora</h2><p class="frase">${frase}</p>
      ${t.passadas ? `<p class="nota">${pct}% dos treinos marcados até hoje. Faltam ${t.planeadas - t.passadas} até ${dayShort(d.plano.fim)}.</p>` : ''}</section>
    <section class="painel-c"><h2 class="k">Treinos por semana</h2>${barrasSemana(d.semanas, d.semanaAtual)}
      <p class="leg"><span><i class="b-f-i"></i>Feitos</span><span><i class="b-p-i"></i>Marcados</span></p></section>
  </div>
  <div class="prog__g">
    <section class="painel-c"><h2 class="k">Esforço sentido por semana (1 a 10)</h2>
      ${comEsforco.length ? linha(comEsforco.map((s) => ({ v: s.esforco, r: `S${s.semana}` })), { min: 0, max: 10, rotulo: 'Esforço médio por semana', fmt: (v) => String(v).replace('.', ',') }) : '<p class="nota">Aparece quando registares o esforço nos treinos.</p>'}
      <p class="nota">Se sobe muito de semana para semana, abranda: o plano já fica mais difícil sozinho.</p></section>
    <section class="painel-c"><h2 class="k">Melhor série por exercício</h2>
      ${
        d.exercicios.length
          ? `<label class="campo"><span>Exercício</span><select data-ex>${d.exercicios.map((e, i) => `<option value="${i}">${esc(e.nome)}</option>`).join('')}</select></label><div data-ex-graf></div>`
          : '<p class="nota">Aparece quando tiveres o mesmo exercício registado em dois treinos.</p>'
      }</section>
  </div>
  <div class="prog__g">
    <section class="painel-c"><h2 class="k">Últimos treinos</h2>
      ${
        d.historico.length
          ? `<ul class="hist">${d.historico
              .map((r) => {
                const series = r.itens.reduce((n, it) => n + it.series.length, 0);
                return `<li><time datetime="${r.data}">${esc(dayLong(r.data))}</time><span>${series} séries${r.duracao ? ` · ${r.duracao} min` : ''}${r.sensacao ? ` · ${SENS[r.sensacao]}` : ''}${r.notas ? ` · “${esc(r.notas)}”` : ''}</span><em>${r.esforco ? `esforço ${r.esforco}` : ''}</em></li>`;
              })
              .join('')}</ul>`
          : '<p class="nota">Ainda sem registos.</p>'
      }</section>
    <section class="painel-c"><h2 class="k">Semana a semana</h2>
      <table class="tabela-sem"><caption class="sr">Resumo de cada semana do plano</caption>
        <thead><tr><th scope="col">Semana</th><th scope="col">Treinos</th><th scope="col">Reps</th><th scope="col">Min</th><th scope="col">Esforço</th></tr></thead>
        <tbody>${d.semanas
          .map((s) => `<tr${s.semana === d.semanaAtual ? ' aria-current="true"' : ''}><th scope="row">${s.semana} · ${dayShort(s.inicio)}</th><td>${s.feitas}/${s.planeadas}</td><td>${nf(s.reps)}</td><td>${s.minutos}</td><td>${s.esforco === null ? '—' : String(s.esforco).replace('.', ',')}</td></tr>`)
          .join('')}</tbody></table></section>
  </div>`;

  const sel = corpo.querySelector('[data-ex]');
  if (sel) {
    const desenhar = () => {
      const e = d.exercicios[sel.value];
      const s = e.unidade === 's';
      corpo.querySelector('[data-ex-graf]').innerHTML = linha(
        e.pontos.map((p) => ({ v: p.melhor, r: dayShort(p.data) })),
        { cls: 'l--lima', rotulo: `Melhor série de ${e.nome}`, fmt: (v) => (s ? `${v} s` : `${v} reps`) },
      );
    };
    sel.addEventListener('change', desenhar);
    desenhar();
  }
}
