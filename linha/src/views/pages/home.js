import { APPOINTMENTS, FABRICS, GARMENTS, SITE, STAGES, TAILORS, fabricBySlug, tierOf } from '../../config/site.js';
import { esc, euros, fabricMeta, photo, stockNote, swatch } from '../html.js';

// Os quatro tecidos que se podem experimentar no pano 3D
export const HERO_FABRICS = ['risca-carvao', 'tweed-tabaco', 'principe-gales-azul', 'linho-cru'];
export const HERO_POSTER = '/img/pano-800.webp';
export const HERO_POSTER_SET = '/img/pano-800.webp 800w, /img/pano-1600.webp 1600w';

export const homeDescription = () =>
  `Alfaiataria por medida no Chiado, em Lisboa: fatos, casacos e sobretudos cortados a partir de um molde só teu, com duas provas e entrega em ${SITE.weeks} semanas. Fatos desde ${euros(GARMENTS[0].price)}.`;

const hero = () => `<section class="heroi" data-heroi aria-labelledby="heroi-t">
  <div class="heroi__palco" data-palco>
    <img class="heroi__poster" src="${HERO_POSTER}" srcset="${HERO_POSTER_SET}" sizes="100vw" width="1600" height="1000" alt="" fetchpriority="high" decoding="async">
  </div>
  <p class="heroi__lado" aria-hidden="true">Alfaiataria por medida · Chiado · Lisboa</p>
  <h1 class="heroi__t" id="heroi-t">Feito à <br><i>tua medida</i></h1>
  <p class="heroi__med heroi__med--a" aria-hidden="true">Ombro · 46,5 cm</p>
  <p class="heroi__med heroi__med--b" aria-hidden="true">Manga · 64 cm</p>
  <div class="heroi__sub">
    <p class="heroi__sub-t">Escolhe o tecido. Nós cortamos.</p>
    <p data-dica>Passa o rato pelo pano para o sentir cair. Duas provas no atelier e a peça fica pronta em ${SITE.weeks} semanas.</p>
    <p class="heroi__ac"><a class="bt" href="/desenhar">Desenhar a minha peça</a><a class="lk" href="/marcar">Marcar consulta</a></p>
  </div>
  <div class="heroi__tec" role="group" aria-label="Experimentar o tecido no pano">
    ${HERO_FABRICS.map((slug, i) => {
      const f = fabricBySlug(slug);
      return `<button type="button" class="amostra" data-tecido="${f.slug}" aria-pressed="${i === 0}">${swatch(f, 'amostra__p')}<span>${esc(f.name)}</span></button>`;
    }).join('')}
  </div>
</section>`;

const fabrics = (list) => `<section class="sec papel" aria-labelledby="tec-t">
  <div class="sec__cab">
    <p class="mono">O tecido</p>
    <h2 id="tec-t">Nove tecidos, <br><i>de Biella à Covilhã.</i></h2>
    <p>Escolhem-se com as mãos, no atelier: aqui ficam o peso, a origem e quantos metros ainda temos de cada um.</p>
  </div>
  <ul class="tecs">
    ${list.map((f) => `<li class="tec"><a href="/tecidos/${f.slug}">
      ${swatch(f, 'tec__p')}
      <span class="tec__n">${esc(f.name)}</span>
      <span class="tec__m">${esc(f.origin)} · ${esc(fabricMeta(f))}</span>
      <span class="tec__x"><span>${esc(tierOf(f.tier).label)}${f.extra ? ` · +${euros(f.extra)}` : ''}</span>${stockNote(f)}</span>
    </a></li>`).join('')}
  </ul>
  <p class="sec__mais"><a class="bt bt--linha" href="/tecidos">Ver todos os tecidos</a></p>
</section>`;

const garments = () => `<section class="sec pecas" aria-labelledby="pec-t">
  <div class="pecas__f">${photo('azul', { sizes: '(max-width: 900px) 100vw, 40vw' })}</div>
  <div class="pecas__tx">
    <p class="mono ouro">As peças</p>
    <h2 id="pec-t">Cinco peças, <br><i>um molde teu.</i></h2>
    <ol class="livro">
      ${GARMENTS.map((g, i) => `<li><a href="/desenhar?peca=${g.slug}">
        <span class="livro__n">${String(i + 1).padStart(2, '0')}</span>
        <span class="livro__t">${esc(g.name)}<small>${esc(g.text)}</small></span>
        <span class="livro__m">${g.metres.toLocaleString('pt-PT')} m de tecido</span>
        <span class="livro__p">desde ${euros(g.price)}</span>
      </a></li>`).join('')}
    </ol>
    <p class="nota">Preços com tecido clássico. Os tecidos especiais e de reserva acrescentam ${euros(180)} ou ${euros(420)}. Sinal de ${SITE.depositPct} % na primeira consulta.</p>
  </div>
</section>`;

// O processo desenhado sobre uma fita métrica: cada fase é um ponto, a semana é o centímetro
const WEEK_OF = [0, 1, 2, 4, 5, 6];
const process = () => `<section class="sec papel" aria-labelledby="pro-t">
  <div class="sec__cab">
    <p class="mono">Como se faz</p>
    <h2 id="pro-t">${SITE.weeks} semanas, <br><i>duas provas.</i></h2>
    <p>Do primeiro alfinete até levares a peça vestida. Em cada fase vês na tua conta onde está a encomenda.</p>
  </div>
  <ol class="fita">
    ${STAGES.map((s, i) => `<li><span class="fita__s">Semana ${WEEK_OF[i]}</span><h3>${esc(s.label)}</h3><p>${esc(s.text)}</p></li>`).join('')}
  </ol>
  <p class="sec__mais"><a class="lk" href="/como-funciona">Como funciona, passo a passo</a></p>
</section>`;

const atelier = () => `<section class="sec atel" aria-labelledby="atel-t">
  <figure class="atel__f atel__f--a">${photo('mesa', { sizes: '(max-width: 900px) 100vw, 58vw' })}</figure>
  <figure class="atel__f atel__f--b">${photo('manequim', { sizes: '(max-width: 900px) 100vw, 34vw' })}</figure>
  <div class="atel__tx">
    <p class="mono ouro">Quem corta</p>
    <h2 id="atel-t">Duas tesouras, <br><i>nenhuma máquina de corte.</i></h2>
    <ul class="alfs">
      ${TAILORS.map((t) => `<li><span class="alfs__m" aria-hidden="true">${t.name.split(' ').map((w) => w[0]).join('')}</span><div><h3>${esc(t.name)}</h3><p class="mono">${esc(t.role)}</p><p>${esc(t.text)}</p></div></li>`).join('')}
    </ul>
  </div>
</section>`;

const cta = () => `<section class="sec fim" aria-labelledby="fim-t">
  <div class="regua" aria-hidden="true"></div>
  <h2 id="fim-t">A primeira consulta <br><i>é uma hora de conversa.</i></h2>
  <p>${esc(APPOINTMENTS.consulta.text)} Não se paga e não obriga a encomendar.</p>
  <p class="heroi__ac"><a class="bt" href="/marcar?tipo=consulta">Marcar a consulta</a><a class="lk" href="/desenhar">Ou desenha já a peça</a></p>
</section>`;

export const homeBody = ({ fabricsList }) => [hero(), fabrics(fabricsList), garments(), process(), atelier(), cta()].join('\n');

export const heroFabricsData = () => FABRICS.map(({ slug, name, pattern, base, line }) => ({ slug, name, pattern, base, line }));
