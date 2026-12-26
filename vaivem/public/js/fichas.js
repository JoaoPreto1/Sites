// Bocados do painel que só o browser sabe desenhar.
import { BASE } from '/js/base.js';
import { tinta } from '/js/cor.js';
const el = (tag, props = {}, ...f) => { const o = Object.assign(document.createElement(tag), props); o.append(...f); return o; };
export const placa = (l) => { const b = el('b', { className: 'placa', textContent: l.nome }); b.style.setProperty('--cor', l.cor); b.style.setProperty('--letra', tinta(l.cor)); return b; };
const ligar = (sitio, ...f) => { const a = el('a', { href: `${BASE}/${sitio}` }, ...f); a.dataset.ir = sitio; return a; };

export function cartaoAutocarro(f, aSeguir, seguir, entrar) {
  const titulo = el('h2', { id: 'ficha-nome', tabIndex: -1 }, placa(f.linha), ` ${f.destino}`);
  const estado = { viagem: `Em viagem${f.kmh > 3 ? `, a ${f.kmh} km/h` : ', parado'} na última leitura, há ${f.idade} s`, inicio: 'Parado no início da linha, à espera da hora', fim: 'A chegar ao fim da linha', fora: 'Fora do percurso normal da linha' }[f.estado];
  const caixa = document.createDocumentFragment();
  caixa.append(titulo, el('p', { className: 'tipo', textContent: estado }), el('div', { className: 'acoes' }, el('button', { type: 'button', id: 'estou', className: 'principal', textContent: 'Estou neste', onclick: entrar }), el('button', { type: 'button', id: 'seguir', textContent: aSeguir ? 'Deixar de seguir' : 'Seguir no mapa', onclick: seguir }), ligar(`linha/${f.linha.id}`, 'Ver a linha toda')));
  if (f.seguintes.length) caixa.append(el('p', { className: 'neste-momento', id: 'neste-momento' }));
  if (f.passou?.length) caixa.append(el('h3', { textContent: 'Já passou, segundo as leituras' }), el('ul', { className: 'ja-passou' }, ...f.passou.map((p) => el('li', {}, ligar(`paragem/${p.id}`, el('span', { textContent: p.nome }), el('small', { textContent: p.parou === true ? `parou, ${p.hora}` : p.parou === false ? `sem parar, ${p.hora}` : `passou, ${p.hora}` }))))));
  if (f.seguintes.length) caixa.append(el('h3', { textContent: 'Próximas paragens' }), Object.assign(el('ol', { className: 'percurso-linha' }, ...f.seguintes.map((p) => el('li', {}, ligar(`paragem/${p.id}`, el('span', { textContent: p.nome }), el('small', { textContent: p.min < 1 ? 'a chegar' : `${p.min} min, ${p.hora}` })))))), el('p', { className: 'nota', textContent: f.direta ? 'Sem ligação ao Vaivém: os tempos são uma conta pela distância, menos certos do que o costume.' : 'Tempos calculados pelo Vaivém a partir da posição do autocarro e do horário. O trânsito pode mudá-los.' }));
  caixa.querySelector('.percurso-linha')?.style.setProperty('--cor', f.linha.cor);
  return caixa;
}

export const cartaoTitulo = (linha, destino) => el('h2', {}, placa(linha), ` ${destino}`);

/** Um metro ou um comboio no mapa: tudo calculado pelo horário, e diz-se isso logo no início. */
export function cartaoMetro(f, aSeguir, seguir, entrar) {
  const dono = f.unir ? 'A UNIR não tem posições abertas' : f.comboio ? 'A CP não tem posições abertas' : 'O Metro do Porto não publica onde andam os veículos';
  const [dela, delas] = f.comboio ? ['comboio', 'gare'] : ['metro', 'estacao'];
  const caixa = document.createDocumentFragment();
  caixa.append(el('h2', { id: 'ficha-nome', tabIndex: -1 }, placa(f.linha), ` ${f.destino}`), el('p', { className: 'tipo', textContent: `${f.unir ? 'Autocarro da UNIR. ' : f.numero ? `Comboio ${f.numero}. ` : ''}Pelo horário, ${f.agora}${f.tunel ? ', debaixo da terra' : ''}` }),
    el('div', { className: 'acoes' }, el('button', { type: 'button', id: 'estou', className: 'principal', textContent: 'Estou neste', onclick: entrar }), el('button', { type: 'button', id: 'seguir', textContent: aSeguir ? 'Deixar de seguir' : 'Seguir no mapa', onclick: seguir }), ...(f.unir ? [] : [ligar(`${dela}/${f.linha.id}`, 'Ver a linha toda')])),
    el('h3', { textContent: f.unir ? 'Próximas paragens' : 'Próximas estações' }), el('ol', { className: 'percurso-linha' }, ...f.seguintes.map((p) => el('li', {}, (p.noMapa === false ? el : ligar)(...(p.noMapa === false ? ['div', {}] : [`${delas}/${p.id}`]), el('span', { textContent: p.nome }), el('small', { textContent: p.min < 1 ? 'agora' : `${p.min} min, ${p.hora}` }))))),
    el('p', { className: 'nota', textContent: `Posição estimada. ${dono}: se este vier atrasado, o Vaivém não sabe.` }));
  caixa.querySelector('.percurso-linha').style.setProperty('--cor', f.linha.cor);
  return caixa;
}

export function listaAvisos(l, descrever, tirar) {
  return el('ul', { className: 'guardados' }, ...l.map((a) => {
    const x = el('button', { type: 'button', textContent: 'Tirar', onclick: () => tirar(a) });
    x.setAttribute('aria-label', `Tirar o aviso de ${a.nome}, ${descrever(a)}`);
    return el('li', {}, ligar(a.sitio, el('span', {}, el('strong', { textContent: a.nome }), el('small', { textContent: descrever(a) }))), x);
  }));
}

const ORDEM = [['linha', 'Autocarros'], ['metro', 'Metro'], ['comboio', 'Comboios'], ['paragem', 'Paragens'], ['estacao', 'Estações de metro'], ['gare', 'Estações de comboio'], ['historia', 'Monumentos'], ['lugar', 'Lugares'], ['rua', 'Ruas']];
export function listaFavoritos(l, tirar) {
  const caixa = document.createDocumentFragment();
  if (!l.length) { caixa.append(el('p', { className: 'vazio', textContent: 'Ainda não guardaste nada. Abre uma rua, um monumento, uma paragem ou uma linha e carrega em Guardar.' })); return caixa; }
  for (const [c, nome] of ORDEM) {
    const deste = l.filter((f) => f.sitio.startsWith(`${c}/`));
    if (!deste.length) continue;
    caixa.append(el('h2', { textContent: nome }), el('ul', { className: 'guardados' }, ...deste.map((f) => {
      const x = el('button', { type: 'button', textContent: 'Tirar', onclick: () => tirar(f) });
      x.setAttribute('aria-label', `Tirar ${f.nome} dos favoritos`);
      return el('li', {}, ligar(f.sitio, ...(['linha', 'metro', 'comboio'].includes(c) ? [placa({ nome: f.nome.replace('Linha ', '').replace(' do metro', '').replace(/^Urbanos d[eo] /, ''), cor: f.cor }), el('span', { textContent: f.nome })] : [el('span', { textContent: f.nome })])), x);
    })));
  }
  return caixa;
}
