// Desenha a peça em SVG: casaco, sobretudo, fato (com calças), três peças (com colete) ou só calças.
// A lapela, o fecho, os bolsos e o forro mudam o desenho; o tecido entra como padrão.

const LININGS = { marinho: '#1d2a4a', bordeaux: '#5c1a2b', estampado: 'url(#forro-est)' };
const mirror = (pts) => pts.map(([x, y]) => [400 - x, y]);
const poly = (pts) => pts.map((p) => p.join(',')).join(' ');

function lapel(kind, roll) {
  if (kind === 'xaile') return (side) => {
    const s = side === 'e' ? 1 : -1;
    const x = (v) => (s === 1 ? v : 400 - v);
    return `<path class="f-tec f-cos" d="M${x(168)} 54 Q${x(132)} 62 ${x(136)} 132 Q${x(146)} ${roll - 40} 200 ${roll} Z"/>`;
  };
  const left = kind === 'pico'
    ? [[168, 54], [150, 62], [143, 112], [124, 98], [146, 140], [200, roll]]
    : [[168, 54], [150, 62], [141, 112], [157, 119], [146, 134], [200, roll]];
  return (side) => `<polygon class="f-tec f-cos" points="${poly(side === 'e' ? left : mirror(left))}"/>`;
}

function jacket({ options, hem, colete }) {
  const roll = { um: 300, dois: 252, trespassado: 228 }[options.botoes] ?? 252;
  const db = options.botoes === 'trespassado';
  const lp = lapel(options.lapela ?? 'entalhada', roll);
  const body = `M150 52 L96 76 Q80 82 76 104 L62 300 L66 ${hem} Q130 ${hem + 16} 200 ${hem + 18} Q270 ${hem + 16} 334 ${hem} L338 300 L324 104 Q320 82 304 76 L250 52 Z`;
  const sleeveL = `M96 76 Q70 86 63 122 L42 ${Math.min(hem, 430)} L80 ${Math.min(hem, 430) + 8} L98 186 Z`;
  const sleeveR = `M304 76 Q330 86 337 122 L358 ${Math.min(hem, 430)} L320 ${Math.min(hem, 430) + 8} L302 186 Z`;
  const buttons = db
    ? [[176, 270], [224, 270], [176, 318], [224, 318], [176, 366], [224, 366]]
    : { um: [[200, 312]], dois: [[200, 274], [200, 332]] }[options.botoes] ?? [[200, 274], [200, 332]];
  const front = db ? `M246 ${roll} L246 ${hem + 14}` : `M200 ${roll} L200 ${hem - 40} Q196 ${hem - 8} 166 ${hem + 14}`;
  const lining = db ? '' : `<path d="M200 ${hem - 40} Q196 ${hem - 8} 166 ${hem + 14} Q200 ${hem + 18} 234 ${hem + 14} Q204 ${hem - 8} 200 ${hem - 40} Z" fill="${LININGS[options.forro] ?? LININGS.marinho}"/>`;
  const py = Math.min(hem - 70, 400);
  const pockets = options.bolsos === 'vivo'
    ? `<path class="f-cos" d="M98 ${py} L158 ${py + 2} M302 ${py} L242 ${py + 2}"/>`
    : `<path class="f-tec f-cos" d="M96 ${py} L160 ${py + 2} L159 ${py + 20} L97 ${py + 18} Z M304 ${py} L240 ${py + 2} L241 ${py + 20} L303 ${py + 18} Z"/>`;
  const chest = options.bolsos === 'peito' ? `<path class="f-cos" d="M238 176 L284 170 L285 180 L239 186 Z" fill="rgba(0,0,0,.12)"/><path d="M242 176 L252 166 L262 172 L272 162 L280 170" fill="none" stroke="#f1ede6" stroke-width="2"/>` : '';
  const vest = colete ? `<polygon class="f-tec f-cos" points="176,96 200,${roll - 8} 224,96 214,90 200,${roll - 40} 186,90"/>${[150, 180, 210].filter((y) => y < roll - 24).map((y) => `<circle cx="200" cy="${y}" r="3.2" class="f-bot"/>`).join('')}` : '';
  return `
  <path class="f-tec f-cos" d="${sleeveL}"/><path class="f-tec f-cos" d="${sleeveR}"/>
  <path class="f-sombra" d="${sleeveL}"/><path class="f-sombra" d="${sleeveR}"/>
  <path class="f-tec" d="${body}"/>
  ${lining}
  <polygon points="168,54 200,${roll} 232,54 214,46 186,46" fill="#f4f1ea"/>
  <path d="M193 60 L200 54 L207 60 L203 72 L206 ${roll - 26} L200 ${roll - 14} L194 ${roll - 26} L197 72 Z" fill="#1a2236"/>
  ${vest}
  ${lp('e')}${lp('d')}
  <path class="f-cos f-cos--forte" d="${front}" fill="none"/>
  ${pockets}${chest}
  ${buttons.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.5" class="f-bot"/><circle cx="${x}" cy="${y}" r="2.2" fill="rgba(255,255,255,.25)"/>`).join('')}
  ${[0, 1, 2].map((i) => `<circle cx="${70 - i * 3 + 8}" cy="${Math.min(hem, 430) - 14 - i * 12}" r="3" class="f-bot"/><circle cx="${330 + i * 3 - 8}" cy="${Math.min(hem, 430) - 14 - i * 12}" r="3" class="f-bot"/>`).join('')}
  <path class="f-sombra" d="${body}"/>`;
}

const trousers = (top, bottom) => `
  <path class="f-tec f-cos" d="M128 ${top} L272 ${top} L290 ${bottom} L216 ${bottom} L200 ${top + 160} L184 ${bottom} L110 ${bottom} Z"/>
  <path class="f-cos" d="M163 ${top + 40} L148 ${bottom} M237 ${top + 40} L252 ${bottom}" fill="none"/>
  <path class="f-sombra" d="M128 ${top} L272 ${top} L290 ${bottom} L216 ${bottom} L200 ${top + 160} L184 ${bottom} L110 ${bottom} Z"/>`;

export function figureSvg({ garment, options, textureUrl }) {
  let inner;
  let height;
  if (garment === 'calcas') {
    height = 640;
    inner = `${trousers(40, 620)}<rect x="128" y="40" width="144" height="22" class="f-tec f-cos"/><circle cx="200" cy="51" r="5" class="f-bot"/>`;
  } else if (garment === 'sobretudo') {
    height = 660;
    inner = jacket({ options, hem: 610 });
  } else if (garment === 'fato' || garment === 'fato-colete') {
    height = 700;
    inner = trousers(430, 690) + jacket({ options, hem: 470, colete: garment === 'fato-colete' });
  } else {
    height = 520;
    inner = jacket({ options, hem: 470 });
  }
  return `<svg viewBox="0 0 400 ${height + 10}" xmlns="http://www.w3.org/2000/svg" focusable="false">
  <defs>
    <pattern id="tec" patternUnits="userSpaceOnUse" width="180" height="180"><image href="${textureUrl}" width="180" height="180"/></pattern>
    <pattern id="forro-est" patternUnits="userSpaceOnUse" width="16" height="16"><rect width="16" height="16" fill="#5c1a2b"/><circle cx="4" cy="4" r="2.2" fill="#e7c16e"/><circle cx="12" cy="12" r="1.6" fill="#d9a7a0"/></pattern>
    <linearGradient id="luz" x1="0" x2="1" y1="0" y2="0.3"><stop offset="0" stop-color="#000" stop-opacity=".38"/><stop offset=".45" stop-color="#fff" stop-opacity=".07"/><stop offset=".6" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>
  </defs>
  ${inner}
</svg>`;
}
