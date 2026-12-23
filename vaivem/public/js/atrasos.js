// A tabela das linhas mais atrasadas e o gráfico por hora.
import { BASE } from '/js/base.js';
import { placa } from '/js/fichas.js';
const el = (tag, props = {}, ...f) => { const o = Object.assign(document.createElement(tag), props); o.append(...f); return o; };
const sinal = (n) => (n > 0 ? `mais ${n}%` : n < 0 ? `menos ${-n}%` : 'o mesmo');

/** Barras por hora. Com `escolher`, cada barra é um botão que filtra a tabela. */
export function barras(horas, { hora = null, escolher = null } = {}) {
  const max = Math.max(20, ...horas.map((v) => v ?? 0)), leitura = el('p', { className: 'hora-lida' });
  const dizer = (h) => { leitura.textContent = h === null ? (escolher ? 'Toca numa hora para ver só essa.' : 'Passa por cima de uma barra para ver o valor.') : `${h}h às ${(h + 1) % 24}h: ${horas[h] === null ? 'poucas leituras' : `${sinal(horas[h])} tempo do que no horário`}`; };
  const caixa = el('div', { className: 'horas-barras' }, ...horas.map((v, h) => {
    const b = el(escolher ? 'button' : 'div', { className: v === null ? 'sem' : '' }, el('i'));
    if (escolher) { b.type = 'button'; b.setAttribute('aria-pressed', hora === h); b.setAttribute('aria-label', `${h}h, ${v === null ? 'poucas leituras' : `${sinal(v)} tempo`}`); b.onclick = () => escolher(hora === h ? null : h); }
    b.firstChild.style.height = `${v === null ? 0 : Math.max(3, (Math.max(0, v) / max) * 100)}%`;
    b.onpointerenter = b.onfocus = () => dizer(h);
    b.onpointerleave = b.onblur = () => dizer(hora);
    return b;
  }));
  if (!escolher) { caixa.setAttribute('role', 'img'); caixa.setAttribute('aria-label', `Tempo a mais por hora: ${horas.map((v, h) => (v === null ? '' : `${h}h ${sinal(v)}`)).filter(Boolean).join(', ')}`); }
  dizer(hora);
  return el('div', { className: 'por-hora' }, el('p', { className: 'escala', textContent: `até mais ${max}% de tempo` }), caixa, el('div', { className: 'eixo', ariaHidden: 'true' }, ...['0h', '6h', '12h', '18h', '24h'].map((t) => el('span', { textContent: t }))), leitura);
}

export function painelAtrasos(sitio, seletor, buscar) {
  let hora = null, n = 0;
  async function ler() {
    const este = ++n;
    try {
      const r = await buscar(`/api/atrasos?dia=${seletor.value}&hora=${hora ?? ''}`);
      if (este !== n) return;
      const foco = sitio.contains(document.activeElement) ? [...sitio.querySelectorAll('.horas-barras button')].indexOf(document.activeElement) : -1;
      const max = Math.max(1, ...r.linhas.map((l) => l.mais));
      sitio.replaceChildren(barras(r.horas, { hora, escolher: (h) => { hora = h; ler(); } }),
        r.linhas.length ? el('ol', { className: 'atrasadas' }, ...r.linhas.map((l) => {
          const a = el('a', { href: `${BASE}/linha/${l.id}` }, placa(l), el('span', { className: 'medida' }, el('i')), el('strong', { textContent: `+${l.mais} min` })), i = a.querySelector('i');
          a.dataset.ir = `linha/${l.id}`; a.title = l.percurso; a.setAttribute('aria-label', `Linha ${l.nome}, ${l.percurso}: mais ${l.mais} minutos numa viagem de ${l.viagem}`);
          i.style.width = `${(l.mais / max) * 100}%`;
          return el('li', {}, a);
        })) : el('p', { className: 'vazio', textContent: r.medidas ? 'Nenhuma linha está a demorar mais do que o horário conta.' : 'Ainda há poucas leituras para este dia e esta hora. O Vaivém vai guardando enquanto estiver ligado.' }),
        el('p', { className: 'nota', textContent: `Minutos a mais numa viagem inteira, face ao horário.${r.desde ? ` Medido desde ${+r.desde.slice(6)}/${+r.desde.slice(4, 6)}/${r.desde.slice(0, 4)}, com ${r.dias} ${r.dias === 1 ? 'dia' : 'dias'} de leituras nesta escolha.` : ''}` }));
      if (foco >= 0) sitio.querySelectorAll('.horas-barras button')[foco].focus();
    } catch (e) { sitio.replaceChildren(el('p', { className: 'vazio', textContent: e.message })); }
  }
  seletor.onchange = ler;
  return ler;
}
