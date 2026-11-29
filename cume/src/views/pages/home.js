import { EXPEDITIONS, GUIDES, LEVELS, SITE } from '../../config/site.js';
import { dayMonth } from '../../utils/dates.js';
import { esc, euros, levelDots, metres, photo, seats, statusBadge } from '../html.js';

export const HERO_SIZES = '100vw';
export const heroSrcset = () => [480, 800, 1200, 1920].map((w) => `/img/fotos/heroi-frente-${w}.webp ${w}w`).join(', ');

// As cinco montanhas desenhadas lado a lado, com a altura certa de cada uma
export function skyline() {
  const W = 1200, H = 360, base = 330, max = 4805;
  const list = [...EXPEDITIONS].sort((a, b) => a.summit - b.summit);
  const step = W / list.length;
  const peaks = list.map((e, i) => {
    const cx = step * i + step / 2;
    const h = (e.summit / max) * 290;
    const half = 90 + h * 0.45;
    const top = base - h;
    const snow = e.summit > 3000 ? `<path class="sky__neve" d="M${cx - 26} ${top + 34} L${cx} ${top} L${cx + 26} ${top + 34} L${cx + 12} ${top + 28} L${cx} ${top + 40} L${cx - 12} ${top + 28}Z"/>` : '';
    return `<a class="sky__p" href="/expedicoes/${e.slug}" aria-label="${esc(e.name)}, ${metres(e.summit)}">
      <path class="sky__m" d="M${cx - half} ${base} L${cx} ${top} L${cx + half} ${base}Z"/>${snow}
      <line class="sky__l" x1="${cx}" y1="${top - 14}" x2="${cx}" y2="${top - 52}"/>
      <text class="sky__alt" x="${cx}" y="${top - 62}" text-anchor="middle">${metres(e.summit)}</text>
      <text class="sky__n" x="${cx}" y="${base + 26}" text-anchor="middle">${esc(e.name)}</text>
    </a>`;
  }).join('');
  return `<svg class="sky" viewBox="0 0 ${W} ${H + 10}"><title>As cinco montanhas por altitude</title>${peaks}<line class="sky__chao" x1="0" y1="${base}" x2="${W}" y2="${base}"/></svg>`;
}

export const expeditionCard = (e, next) => `<li class="exp">
  <a href="/expedicoes/${e.slug}">
    <span class="exp__f">${photo(e.photos[0], { sizes: '(max-width: 760px) 92vw, (max-width: 1200px) 46vw, 31vw' })}<span class="exp__alt">${metres(e.summit)}</span></span>
    <span class="exp__m"><span class="mono">${esc(e.region)}</span>${levelDots(e.level)}</span>
    <span class="exp__t">${esc(e.name)}</span>
    <span class="exp__l">${esc(e.lead)}</span>
    <span class="exp__p"><span>${e.days} dias · desde ${euros(e.price)}</span><span>${next ? `Próxima: ${dayMonth(next.start)}` : 'Sem datas'}</span></span>
  </a>
</li>`;

export const departureRow = (d) => `<li class="saida${d.bookable ? '' : ' saida--off'}">
  <span class="saida__d"><b>${dayMonth(d.start)}</b><small>${d.days} dias</small></span>
  <a class="saida__n" href="/expedicoes/${d.slug}">${esc(d.name)}<small>${esc(d.region)}</small></a>
  <span class="saida__niv">${levelDots(d.level)}<small>${esc(d.levelLabel)}</small></span>
  <span class="saida__lug"><span class="barra" role="img" aria-label="${d.taken} de ${d.capacity} lugares ocupados">${Array.from({ length: d.capacity }, (_, i) => `<i${i < d.taken ? ' class="on"' : ''}></i>`).join('')}</span><small>${seats(d)}</small></span>
  <span class="saida__e">${statusBadge(d.status)}</span>
  ${d.bookable ? `<a class="saida__go" href="/reservar?saida=${encodeURIComponent(d.id)}" aria-label="Reservar ${esc(d.name)}, ${dayMonth(d.start)}">Reservar</a>` : '<span class="saida__go saida__go--off" aria-hidden="true">—</span>'}
</li>`;

const STEPS = [
  { ph: 'frontal', alt: 2732, k: '04:00 · no refúgio', t: 'Às quatro<br>da manhã,<br>em silêncio.', p: 'O guia acorda-te com um chá. Frontal, crampons, arnês: tudo o que preparámos na véspera, pela mesma ordem.' },
  { ph: 'cordada', alt: 3300, k: '05:30 · no glaciar', t: 'Encordoados<br>de quatro<br>em quatro.', p: 'O guia vai à frente e marca o passo: devagar, sem parar. Se alguém precisar, para a cordada toda.' },
  { ph: 'aresta', alt: 3900, k: '07:40 · a aresta', t: 'A parte<br>que se lembra<br>para sempre.', p: 'Os últimos metros são estreitos. É aqui que um guia para cada duas pessoas faz a diferença.' },
  { ph: 'nuvens', alt: 4061, k: '08:15 · o cume', t: 'Acima<br>das nuvens.', p: 'Dez minutos lá em cima, uma fotografia e começamos a descer: a montanha só fica a meio quando se chega ao vale.' },
];

export function homeBody({ upcoming, next, nextByslug }) {
  return `<section class="heroi" data-heroi>
  <p class="heroi__nome" aria-hidden="true">CUME</p>
  <img class="heroi__m" src="/img/fotos/heroi-frente-800.webp" srcset="${heroSrcset()}" sizes="${HERO_SIZES}" width="1920" height="1280" alt="Pico rochoso coberto de neve contra um céu azul" fetchpriority="high">
  <div class="heroi__tx">
    <h1><span class="mono">Expedições de montanha · desde o Porto</span>Pequenos grupos, guias certificados e as montanhas que sempre olhaste de baixo.</h1>
    <p class="heroi__ac"><a class="bt bt--claro" href="/expedicoes">Ver as expedições</a><a class="bt bt--linha" href="#subida">Como é a subida</a></p>
  </div>
  ${next ? `<a class="heroi__prox" href="/expedicoes/${next.slug}"><span class="mono">Próxima saída</span><b>${esc(next.name)} · ${dayMonth(next.start)}</b><small>${seats(next)} · ${euros(next.price)}</small></a>` : ''}
  <p class="heroi__desce mono" aria-hidden="true"><i></i>Desce para subir</p>
</section>

<section class="subida" id="subida" aria-labelledby="subida-t" data-subida>
  <h2 class="sr" id="subida-t">Como é o dia do cume</h2>
  <div class="subida__fixo" aria-hidden="true">
    ${STEPS.map((s, i) => `<div class="subida__f${i === 0 ? ' on' : ''}" data-foto="${i}">${photo(s.ph, { sizes: '100vw', alt: '' }).replace(' src=', ' data-src=').replace(' srcset=', ' data-srcset=')}</div>`).join('')}
    <div class="subida__veu"></div>
    <div class="subida__alt"><span class="mono">Altitude</span><b data-alt>${metres(STEPS[0].alt)}</b><span class="subida__reg"><i data-reg></i></span></div>
  </div>
  <ol class="subida__passos">
    ${STEPS.map((s, i) => `<li class="passo" data-passo="${i}" data-alt="${s.alt}"><div class="passo__c"><p class="mono">${s.k}</p><h3>${s.t}</h3><p>${s.p}</p></div><div class="passo__f">${photo(s.ph, { sizes: '100vw' })}</div></li>`).join('')}
  </ol>
</section>

<section class="sec sec--claro">
  <div class="sec__cab"><p class="mono">As montanhas</p><h2>Escolhe<br>a tua.</h2><p>Cinco montanhas, do primeiro trilho ao teto da Europa Ocidental, desenhadas com a altura de cada uma.</p></div>
  ${skyline()}
  <ol class="exps">${EXPEDITIONS.map((e) => expeditionCard(e, nextByslug[e.slug])).join('')}</ol>
</section>

<section class="sec sec--claro sec--niveis">
  <div class="sec__cab"><p class="mono">Os níveis</p><h2>Começa<br>por baixo.</h2><p>Cada expedição tem um nível. Ninguém vai ao Mont Blanc sem ter feito um glaciar antes; quase toda a gente começa no Pico.</p></div>
  <ol class="niveis">${LEVELS.map((l) => `<li style="--n:${l.n}"><span class="niveis__b"></span><span class="mono">Nível ${l.n}</span><h3>${esc(l.label)}</h3><p>${esc(l.text)}</p></li>`).join('')}</ol>
  <p class="sec__mais"><a class="lk" href="/preparacao">Como te preparar para cada nível <span aria-hidden="true">→</span></a></p>
</section>

<section class="sec sec--claro">
  <div class="sec__cab"><p class="mono">Calendário</p><h2>As próximas<br>saídas.</h2><p>Os lugares de cada saída são os quadrados. A partir de três pessoas a saída fica garantida.</p></div>
  <ol class="saidas">${upcoming.map(departureRow).join('')}</ol>
  <p class="sec__mais"><a class="lk" href="/calendario">Todas as saídas do ano <span aria-hidden="true">→</span></a></p>
</section>

<section class="sec sec--claro">
  <div class="sec__cab"><p class="mono">Os guias</p><h2>Quem vai<br>à frente.</h2><p>Quatro guias, todos com formação certificada. Nos glaciares, nunca mais de quatro pessoas por guia.</p></div>
  <ol class="guias">${GUIDES.map((g) => `<li><span class="guias__mono" aria-hidden="true">${g.initials}</span><h3>${esc(g.name)}</h3><p class="mono">${esc(g.cert)}</p><p>${esc(g.text)}</p></li>`).join('')}</ol>
</section>

<section class="fim">
  ${photo('nuvens', { sizes: '100vw', cls: 'fim__f' })}
  <div class="fim__tx"><p class="mono">Inscrições abertas para o próximo verão</p><h2>Acima das<br><b>nuvens.</b></h2><p class="heroi__ac"><a class="bt bt--claro" href="/calendario">Escolher uma data</a><a class="bt bt--linha" href="/preparacao">Preparar-me</a></p></div>
</section>`;
}

export const homeDescription = (next) =>
  `${SITE.name}: expedições de montanha com guias certificados, do Pico (Açores) ao Mont Blanc. Grupos pequenos, refúgios incluídos e um guia para cada duas a quatro pessoas.${next ? ` Próxima saída: ${next.name}, ${dayMonth(next.start)}.` : ''}`;
