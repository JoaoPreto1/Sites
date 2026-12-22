// Blocos usados em mais do que uma página
import { diagrama } from '../../public/js/shared/diagrama.js';
import { posicao } from '../../public/js/shared/xadrez.js';
import { esc, initialData } from './html.js';

export const pontos = (n) => (n % 1 ? `${Math.floor(n) || ''}½` : String(n));
export const sinal = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : '0');
export const hora = (h) => h.replace(':', 'h');

export function notaDe(p, n) {
  if (p.notas[n]) return p.notas[n];
  if (!n) return 'As peças estão no sítio. Carrega em Seguinte para ver a partida lance a lance.';
  return `${n % 2 ? 'Jogam as brancas' : 'Respondem as pretas'}, lance ${Math.ceil(n / 2)}.`;
}

export const cartaz = (id) => ({
  img: `<picture class="palco__cartaz"><source media="(max-width: 1099px)" srcset="/img/cartazes/${id}-tel.webp" width="780" height="860"><img src="/img/cartazes/${id}.webp" width="1360" height="900" alt="" fetchpriority="high"></picture>`,
  preload: [
    `<link rel="preload" as="image" type="image/webp" href="/img/cartazes/${id}.webp" media="(min-width: 1100px)" fetchpriority="high">`,
    `<link rel="preload" as="image" type="image/webp" href="/img/cartazes/${id}-tel.webp" media="(max-width: 1099px)" fetchpriority="high">`,
  ],
});

// Palco da partida: o lance em letras gigantes, o tabuleiro 3D e a folha de lances
export function palco(p, { titulo, cartao = '', comCartaz = true, h1Folha = false }) {
  const n = p.lances.length;
  const pares = [];
  for (let i = 0; i < n; i += 2) {
    const bt = (k) => (p.lances[k] ? `<button type="button" data-n="${k + 1}"${k + 1 === n ? ' aria-current="step"' : ''}>${esc(p.lances[k].san)}</button>` : '');
    pares.push(`<li><span>${i / 2 + 1}</span>${bt(i)}${bt(i + 1)}</li>`);
  }
  const H = h1Folha ? 'h1' : 'h2';
  return `<section class="palco" data-palco>
  <p class="lance" data-lance style="--n:${p.lances.at(-1).san.length}">${esc(p.lances.at(-1).san)}</p>
  <div class="palco__nota">${titulo ?? ''}<p data-nota aria-live="polite">${esc(notaDe(p, n))}</p></div>
  <div class="palco__vista">${comCartaz ? cartaz(p.id).img : ''}<canvas data-tabuleiro role="img" aria-label="Tabuleiro 3D com a partida. A posição também se lê na lista de lances."></canvas></div>
  <div class="folha">
    <${H} class="folha__t">${esc(p.brancas)} contra ${esc(p.pretas)}, ${esc(p.local)}, ${p.ano}</${H}>
    <ol class="lances" data-lances tabindex="0" aria-label="Lances da partida">${pares.join('')}</ol>
    <div class="ctl"><button type="button" data-ir="0">Início</button><button type="button" data-ir="-1">Anterior</button><button type="button" data-ir="1">Seguinte</button></div>
  </div>
  ${cartao}
  ${initialData({ lances: p.lances, notas: p.notas, cartaz: comCartaz })}
</section>`;
}

export function mesa(j) {
  const casas = posicao(j.lances).casas;
  const [b, p] = [j.brancas, j.pretas];
  if (!p) return `<article class="mesa mesa--folga"><p>${esc(b.nome)} folga nesta ronda e recebe um ponto.</p></article>`;
  const vezBrancas = j.lances.length % 2 === 0;
  const lado = (x, relogio, vez) => `<p${vez && !j.resultado ? ' class="vez"' : ''}><a href="/jogadores/${x.id}">${esc(x.nome)}</a><span>${relogio ?? ''}</span></p>`;
  const estado = j.resultado ? `Resultado: ${j.resultado}` : j.proposta ? `${j.proposta.resultado}, por confirmar` : j.lances.length ? `Jogam as ${vezBrancas ? 'brancas' : 'pretas'}` : 'Por jogar';
  return `<article class="mesa">
  ${diagrama(casas, { ultimo: j.lances.at(-1), titulo: `Mesa ${j.mesa}: posição entre ${esc(b.nome)} e ${esc(p.nome)}` })}
  ${lado(p, j.relogioP, !vezBrancas)}${lado(b, j.relogioB, vezBrancas)}
  <p class="mesa__e">${estado}</p>
</article>`;
}

// Linha com o Elo ao longo do tempo
export function linhaElo(historico, atual, { w = 200, h = 40, classe = 'linha' } = {}) {
  const v = [...historico.map((x) => x.elo), ...(historico.length ? [] : [atual, atual])];
  if (v.length === 1) v.unshift(v[0]);
  const [min, max] = [Math.min(...v), Math.max(...v)];
  const pts = v.map((y, i) => [((i / (v.length - 1)) * (w - 8) + 4).toFixed(1), (h - 5 - ((y - min) / (max - min || 1)) * (h - 10)).toFixed(1)]);
  return `<svg class="${classe}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="M${pts.map((p) => p.join(' ')).join('L')}"/><circle cx="${pts.at(-1)[0]}" cy="${pts.at(-1)[1]}" r="4"/></svg>`;
}
