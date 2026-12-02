import { GARMENTS, PATTERNS, SEASONS, tierOf } from '../../config/site.js';
import { esc, euros, fabricMeta, metres, pageHead, stockNote, swatch } from '../html.js';

const chip = (href, label, on) => `<a class="chip${on ? ' chip--on' : ''}" href="${href}"${on ? ' aria-current="true"' : ''}>${esc(label)}</a>`;

export function listBody({ list, pattern, season, total }) {
  const link = (p, s) => {
    const q = new URLSearchParams();
    if (p) q.set('padrao', p);
    if (s) q.set('estacao', s);
    return `/tecidos${q.size ? `?${q}` : ''}`;
  };
  return `${pageHead({ kicker: `${total} tecidos em armazém`, title: 'O pano <br><i>antes do fato.</i>', lead: 'Cada tecido vem de uma fábrica que conhecemos. Aqui estão o peso, a origem e os metros que ainda temos; no atelier podes tocar-lhes.', crumbs: [['Tecidos']] })}
<section class="sec papel tecidos">
  <div class="tecidos__f">
    <div class="filtros" aria-label="Padrão" role="group"><span class="mono">Padrão</span>${chip(link(null, season), 'Todos', !pattern)}${Object.entries(PATTERNS).map(([k, l]) => chip(link(k, season), l, pattern === k)).join('')}</div>
    <div class="filtros" aria-label="Estação" role="group"><span class="mono">Estação</span>${chip(link(pattern, null), 'Todas', !season)}${Object.entries(SEASONS).map(([k, l]) => chip(link(pattern, k), l, season === k)).join('')}</div>
  </div>
  <p class="tecidos__n" role="status">${list.length === 1 ? '1 tecido' : `${list.length} tecidos`}</p>
  ${list.length ? `<ul class="tecs">
    ${list.map((f) => `<li class="tec"><a href="/tecidos/${f.slug}">
      ${swatch(f, 'tec__p')}
      <span class="tec__n">${esc(f.name)}</span>
      <span class="tec__m">${esc(f.origin)} · ${esc(fabricMeta(f))}</span>
      <span class="tec__x"><span>${esc(tierOf(f.tier).label)}${f.extra ? ` · +${euros(f.extra)}` : ''}</span>${stockNote(f)}</span>
    </a></li>`).join('')}
  </ul>` : `<p class="vazio">Nenhum tecido com este padrão nesta estação. <a class="lk" href="/tecidos">Ver todos</a></p>`}
</section>`;
}

export function detailBody({ f, others }) {
  const tier = tierOf(f.tier);
  return `<section class="ficha">
  <div class="ficha__lupa" data-lupa tabindex="0" role="img" aria-label="Amostra ampliada de ${esc(f.name)}. Passa o rato ou o dedo por cima para ver a trama de perto.">
    ${swatch(f, 'ficha__p')}
    <span class="ficha__vidro" data-vidro hidden></span>
  </div>
  <div class="ficha__tx">
    <nav class="migalhas" aria-label="Caminho"><a href="/">Início</a><span aria-hidden="true">/</span><a href="/tecidos">Tecidos</a><span aria-hidden="true">/</span><span aria-current="page">${esc(f.name)}</span></nav>
    <p class="mono ouro">${esc(tier.label)} · ${esc(PATTERNS[f.pattern])}</p>
    <h1>${esc(f.name)}</h1>
    <p class="ficha__nota">${esc(f.note)}</p>
    <dl class="ficha__dl">
      <div><dt>Composição</dt><dd>${esc(f.composition)}</dd></div>
      <div><dt>Peso</dt><dd>${f.weight} g/m</dd></div>
      <div><dt>Origem</dt><dd>${esc(f.origin)}</dd></div>
      <div><dt>Fábrica</dt><dd>${esc(f.mill)}</dd></div>
      <div><dt>Estação</dt><dd>${esc(SEASONS[f.season])}</dd></div>
      <div><dt>Em armazém</dt><dd>${esc(metres(f.metres))} ${stockNote(f)}</dd></div>
    </dl>
    <h2 class="mono">Neste tecido</h2>
    <ul class="ficha__precos">
      ${GARMENTS.map((g) => {
        const enough = f.metres >= g.metres;
        return `<li${enough ? '' : ' class="off"'}><span>${esc(g.name)}</span><span>${enough ? euros(g.price + tier.extra) : 'Sem metros'}</span>${enough ? `<a href="/desenhar?peca=${g.slug}&amp;tecido=${f.slug}" aria-label="Desenhar ${esc(g.name.replace(/^./, (c) => c.toLowerCase()))} em ${esc(f.name.replace(/^./, (c) => c.toLowerCase()))}">Desenhar</a>` : '<span></span>'}</li>`;
      }).join('')}
    </ul>
    <p class="heroi__ac"><a class="bt" href="/desenhar?tecido=${f.slug}">Desenhar com este tecido</a><a class="lk" href="/marcar?tipo=consulta">Ver no atelier</a></p>
  </div>
</section>
<section class="sec papel">
  <div class="sec__cab"><p class="mono">Mais tecidos</p><h2>Também <br><i>pode ser.</i></h2></div>
  <ul class="tecs">
    ${others.map((o) => `<li class="tec"><a href="/tecidos/${o.slug}">${swatch(o, 'tec__p')}<span class="tec__n">${esc(o.name)}</span><span class="tec__m">${esc(o.origin)}</span></a></li>`).join('')}
  </ul>
</section>`;
}
