import { estado, frase, semana } from '../../public/js/aberto.js';
import { cabeca, esc } from '../seo/cabeca.js';
import { voos } from '../data/voos.js';
import { tinta } from '../../public/js/cor.js';
import { recolhido } from '../data/porto.js';
import { historia as historiaPt } from '../data/historia.js';
import { fotos } from '../data/fotos.js';
import { historiaEn } from '../data/historia-en.js';
import { tr, trHtml } from '../../public/js/ingles.js';
import { linhas, origem } from '../data/stcp.js';
import { linhas as linhasMetro, origem as origemMetro } from '../data/metro.js';
import { linhas as linhasComboio, origem as origemComboio } from '../data/comboios.js';
import { altura as alturaDoSol, PORTO } from '../../public/js/sol.js';

const i = (d, extra = '') => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${d}</svg>`;

export const GRUPO_ICONES = [
  ['miradouros', 'Miradouros', '<path d="M3 19 9 8l4 7 3-4 5 8z"/><circle cx="17" cy="5.5" r="1.8"/>'],
  ['metro', 'Metro e comboio', '<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9 20l1.5-3.5M15 20l-1.5-3.5"/>'],
  ['museus', 'Museus', '<path d="M3 9.5 12 4l9 5.5zM5 20h14M6.5 10v7M12 10v7M17.5 10v7"/>'],
  ['jardins', 'Jardins', '<path d="M12 21v-7M12 14c-4.5 0-6.5-2.5-6.5-5S8 3 12 3s6.5 3.5 6.5 6-2 5-6.5 5z"/>'],
  ['igrejas', 'Igrejas', '<path d="M12 2.5v5M10 4.5h4M12 7.5 6 12v8.5h12V12zM12 20.5V16"/>'],
  ['mercados', 'Mercados', '<path d="M4 9h16l-1.5 11h-13zM8.5 9 12 3.5 15.5 9"/>'],
  ['estatuas', 'Estátuas', '<circle cx="12" cy="5" r="2"/><path d="M9.5 15.5V10a2.5 2.5 0 0 1 5 0v5.5M7 20.5h10M8.5 20.5v-5h7v5"/>'],
  ['fontes', 'Fontes', '<path d="M4 14h16a8 5 0 0 1-16 0zM12 14V6M12 6c-1-2.5-4-2.5-4.5 1M12 6c1-2.5 4-2.5 4.5 1M9 21h6"/>'],
  ['universidades', 'Universidades', '<path d="m2.5 9.5 9.5-4.5 9.5 4.5-9.5 4.5zM6.5 11.5V16c3 2.5 8 2.5 11 0v-4.5M21.5 9.5V15"/>'],
  ['teatros', 'Teatros e cinemas', '<path d="M5 5c4.5 1.5 9.5 1.5 14 0v7c0 4-3 7-7 8-4-1-7-4-7-8zM9 10h.01M15 10h.01M9 14c2 1.5 4 1.5 6 0"/>'],
  ['bibliotecas', 'Bibliotecas', '<path d="M12 6.5C9.5 5 6.5 4.5 3.5 5v13.5c3-.5 6 0 8.5 1.5 2.5-1.5 5.5-2 8.5-1.5V5c-3-.5-6 0-8.5 1.5zM12 6.5V20"/>'],
  ['praias', 'Praias', '<path d="M12 11v9M4 12a8 8 0 0 1 16 0zM3 20.5h18M12 4V2.5"/>'],
  // Daqui para baixo é o dia a dia
  ['supermercados', 'Supermercados', '<path d="M3 4.5h2.5L8 15h9.5l2.5-7.5H6.2"/><circle cx="9" cy="19" r="1.4"/><circle cx="16.5" cy="19" r="1.4"/>'],
  ['shoppings', 'Shoppings', '<path d="M5 8.5h14l1 12H4zM8.5 11V7a3.5 3.5 0 0 1 7 0v4"/>'],
  ['farmacias', 'Farmácias', '<path d="M9.5 3.5h5v6h6v5h-6v6h-5v-6h-6v-5h6z"/>'],
  ['wc', 'Casas de banho', '<circle cx="7" cy="4.8" r="1.7"/><circle cx="17" cy="4.8" r="1.7"/><path d="M5 9h4v5.5H8V20H6v-5.5H5zM17 9l-2.7 6.5H16V20h2v-4.5h1.7z"/>'],
  ['agua', 'Bebedouros', '<path d="M12 3.5c3.5 4.5 5.5 7.3 5.5 10.5a5.5 5.5 0 0 1-11 0c0-3.2 2-6 5.5-10.5z"/>'],
  ['restaurantes', 'Restaurantes', '<path d="M7 3v7a2 2 0 0 1-4 0V3M5 12v9M5 3v5M17 21v-7h-2.5c0-6 1-9.5 2.5-11z"/>'],
  ['cafes', 'Cafés', '<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10.5h2a2.5 2.5 0 0 1 0 5h-2M8 3v2.5M12 3v2.5"/>'],
  ['lojas', 'Lojas', '<path d="M4 10v10h16V10M3 9.5 5 4h14l2 5.5a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM10 20v-5h4v5"/>'],
  ['saude', 'Saúde', '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>'],
  ['hoteis', 'Dormir', '<path d="M3 19V6M3 16h18v3M21 16v-3a3 3 0 0 0-3-3H10v6"/><circle cx="6.5" cy="11.5" r="1.8"/>'],
];
export const DIA_A_DIA = ['restaurantes', 'cafes', 'lojas', 'supermercados', 'shoppings', 'farmacias', 'saude', 'hoteis', 'wc', 'agua'];

const ABAS = [
  ['explorar', 'Explorar', '<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>'],
  ['autocarros', 'Transportes', '<rect x="5" y="4" width="14" height="13.5" rx="2.5"/><path d="M5 11.5h14M8 20v-2.5M16 20v-2.5M8.3 14.5h.01M15.7 14.5h.01"/>'],
  ['ir', 'Ir', '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>'],
  ['historia', 'História', '<path d="M6 21V9l3-5 3 5v12M12 21V12h6v9M4 21h16M9 12.5v2"/>'],
  ['favoritos', 'Favoritos', '<path d="m12 3.5 2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-3-5.3 3 1.1-6-4.4-4.2 6-.8z"/>'],
];

const metrosTexto = (m) => (m >= 1000 ? `${(m / 1000).toFixed(1).replace('.', ',')} km` : `${m} m`);

const placa = (l) => `<b class="placa" style="--cor:${l.cor};--letra:${tinta(l.cor)}">${esc(l.nome)}</b>`;
const acoes = (f, ir = true, avisar = false) => `<div class="acoes"><button type="button" data-guardar="${f.classe}/${esc(f.id)}" aria-pressed="false">${i('<path d="m12 3.5 2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-3-5.3 3 1.1-6L3.4 9.8l6-.8z"/>')}<span>Guardar</span></button>${avisar ? `<button type="button" data-avisar aria-expanded="false">${i('<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15zM10 21h4M12 5V3"/>')}<span>Avisar</span></button>` : ''}${ir ? `<button type="button" data-levar="${f.centro.join()}" data-nome="${esc(f.nome)}">${i('<path d="M5 20c0-7 4-9 13-9M14 6.5l4.5 4.5L14 15.5"/>')}<span>Ir até aqui</span></button>` : ''}</div>`;

export const passagensHtml = (p, que = 'autocarro') => p.passagens?.length
  ? `<ul class="passagens${que === 'comboio' ? ' comprida' : ''}">${p.passagens.map((x) => `<li${x.direto ? ' class="direto"' : ''}>${placa(x)}<span>${esc(x.destino)}${x.direto ? '<small>Em direto</small>' : `<small>Horário, ${x.hora}</small>`}</span><strong>${x.min < 1 ? 'a chegar' : `${x.min} min`}</strong></li>`).join('')}</ul>`
  : `<p class="vazio">Não passa nenhum ${que} na próxima hora e meia.</p>`;

function fichaTransporte(f) {
  if (f.classe === 'paragem') return `<h2 id="ficha-nome" tabindex="-1">${esc(f.nome)}</h2>
<p class="tipo">Paragem ${esc(f.codigo)}</p>
<p class="onde">${f.destinos.length ? `Para ${esc(f.destinos.join(', '))}` : 'Fim de linha'}</p>
${acoes(f, true, true)}
<h3>A seguir</h3><div id="passagens" data-paragem="${f.id}">${passagensHtml(f)}</div>
<p class="nota">${f.outroHorario ? 'Hoje a STCP anda com um horário diferente do que publicou. Confia no que diz "Em direto". ' : ''}As horas em direto são calculadas pelo Vaivém, a partir da posição de cada autocarro.</p>
<h3>Linhas que param aqui</h3><div class="placas">${f.linhas.map((l) => `<a href="/linha/${l.id}" data-ir="linha/${l.id}" aria-label="Linha ${esc(l.nome)}, ${esc(l.percurso)}">${placa(l)}</a>`).join('')}</div>
${f.iguais.length ? `<h3>Com o mesmo nome</h3><ul class="linhas">${f.iguais.map((o) => `<li><a href="/paragem/${o.id}" data-ir="paragem/${o.id}"><span>${o.para.length ? `Para ${esc(o.para.join(', '))}` : 'Fim de linha'}</span><small>a ${metrosTexto(o.a)}</small></a></li>`).join('')}</ul>` : ''}`;
  if (f.classe === 'estacao') return `<h2 id="ficha-nome" tabindex="-1">${esc(f.nome)}</h2>
<p class="tipo">Estação de metro</p>
${acoes(f, true, true)}
<h3>A seguir</h3><div id="passagens">${passagensHtml(f, 'metro')}</div>
<p class="nota">${f.certo ? '' : 'O horário publicado já acabou: estas horas são as do último. '}Horas do horário oficial. O Metro do Porto não publica atrasos.</p>
<h3>Linhas que param aqui</h3><div class="placas">${f.linhas.map((l) => `<a href="/metro/${l.id}" data-ir="metro/${l.id}" aria-label="${l.expresso ? 'Linha B expresso' : `Linha ${esc(l.nome)}`}, ${esc(l.percurso)}">${placa(l)}</a>`).join('')}</div>`;
  if (f.classe === 'gare') return `<h2 id="ficha-nome" tabindex="-1">${esc(f.nome)}</h2>
<p class="tipo">Estação de comboios</p>
${acoes(f, true, true)}
<h3>A seguir</h3><div id="passagens">${passagensHtml(f, 'comboio')}</div>
<p class="nota">${f.certo ? '' : 'O horário publicado já acabou: estas horas são as do último. '}Horas do horário oficial da CP. O Vaivém não sabe se um comboio vem atrasado ou se foi suprimido.</p>
<h3>Comboios que param aqui</h3><div class="placas largas">${f.linhas.map((l) => `<a href="/comboio/${l.id}" data-ir="comboio/${l.id}" aria-label="${esc(l.extenso)}, ${esc(l.percurso)}">${placa(l)}</a>`).join('')}</div>`;
  const metro = f.classe === 'metro' || f.classe === 'comboio', paragem = f.classe === 'comboio' ? 'gare' : metro ? 'estacao' : 'paragem';
  return `<h2 id="ficha-nome" tabindex="-1">${placa({ cor: f.cor, nome: f.curto })} ${esc(f.percurso)}</h2>
<p class="tipo">${esc(f.tipo)}<span id="na-rua"></span></p>
${acoes(f, false, true)}
${metro ? '' : `<section id="atraso-linha" data-linha="${f.id}" hidden><h3>Tempo a mais, por hora</h3><div></div></section>`}
${f.sentidos.map((s) => `<h3>Para ${esc(s.destino)}</h3><p class="onde">${s.partidas.length ? `Próximas partidas: ${s.partidas.join(', ')}` : 'Hoje já não há mais partidas.'}</p><details><summary>${s.paragens.length} ${metro ? 'estações' : 'paragens'}</summary><ol class="percurso-linha" style="--cor:${f.cor}">${s.paragens.map((p) => `<li><a href="/${paragem}/${p.id}" data-ir="${paragem}/${p.id}">${esc(p.nome)}</a></li>`).join('')}</ol></details>`).join('')}`;
}
// A fotografia, sempre com o autor, a licença e a página de onde veio
const fotografia = (f) => {
  const o = fotos[f.id]; if (!o) return '';
  const quem = o.gravura ? `Gravura de ${esc(o.autor)}` : o.autor ? `Fotografia de ${esc(o.autor)}` : 'Fotografia de autor desconhecido';
  return `<figure class="foto"><img src="/img/historia/${f.id}-480.webp" srcset="/img/historia/${f.id}-480.webp 480w, /img/historia/${f.id}-900.webp 900w" sizes="(max-width: 700px) 92vw, 380px" width="${o.w}" height="${o.h}" alt="${esc(f.nome)}" loading="lazy" decoding="async"><figcaption><a href="${esc(o.pagina)}" rel="noopener">${quem}</a> <span>${o.sobre ? `<a href="${esc(o.sobre)}" rel="noopener license">${esc(o.licenca)}</a>` : esc(o.licenca)}</span> <span>Recortada</span></figcaption></figure>
`;
};
const fichaHistoria = (f) => `<h2 id="ficha-nome" tabindex="-1">${esc(f.nome)}</h2>
<p class="tipo">${esc(f.tipo)}, ${esc(f.quando[0].toLowerCase() + f.quando.slice(1))}</p>
${acoes(f, !f.ate)}
${fotografia(f)}<p class="conto">${esc(f.texto)}</p>
<ol class="passos">${f.passos.map(([q, t]) => `<li><strong>${esc(q)}</strong><span>${esc(t)}</span></li>`).join('')}</ol>
<p class="nota"><a href="${f.fonte}" rel="noopener">${/wikipedia/.test(f.fonte) ? 'Ler mais na Wikipédia' : 'Ler mais na fonte'}</a></p>`;

// Supermercados, shoppings e farmácias dizem se estão abertos; das casas de banho mostra-se o que se sabe
const COM_HORAS = ['Supermercado', 'Farmácia', 'Centro comercial', 'Casa de banho'];
function abertoHtml(f) {
  if (!COM_HORAS.includes(f.tipo) && !f.horario) return '';
  const e = estado(f.horario), dias = e ? semana(f.horario) : [], sabe = [f.paga === true ? 'Paga-se para entrar.' : f.paga === false ? 'É grátis.' : '', f.rodas === true ? 'Dá para cadeira de rodas.' : f.rodas === false ? 'Não dá para cadeira de rodas.' : ''].filter(Boolean);
  return `<p class="aberto${e ? (e.aberto ? ' sim' : ' nao') : ''}">${frase(e)}</p>${sabe.map((t) => `<p class="onde">${t}</p>`).join('')}
${dias.length ? `<dl class="semana">${dias.map(([d, h]) => `<div><dt>${d}</dt><dd>${h}</dd></div>`).join('')}</dl>` : ''}
${e ? `<p class="nota">${e.duvida ? 'Hoje é feriado: este horário pode não valer. ' : ''}Horário do OpenStreetMap, escrito por voluntários. Pode estar desatualizado.</p>` : ''}`;
}
// O que se sabe de cada sítio: morada, telefone, página e o que lá há
const TEM = { esplanada: 'esplanada', levar: 'comida para levar', entrega: 'entregas em casa', internet: 'internet sem fios', vegetariano: 'pratos vegetarianos' };
const telefone = (t) => { const m = /^(?:\+351|00351)?(\d{3})(\d{3})(\d{3})$/.exec(t); return m ? `${m[1]} ${m[2]} ${m[3]}` : t; };
const DIAS_MISSA = { Mo: 'segunda', Tu: 'terça', We: 'quarta', Th: 'quinta', Fr: 'sexta', Sa: 'sábado', Su: 'domingo', PH: 'feriados' };
/** "Mo-Fr 08:00,19:15; Su 11:00" em dias e horas; o que não se percebe não se mostra. */
export function missas(t) {
  const l = (t ?? '').split(';').map((r) => /^((?:(?:Mo|Tu|We|Th|Fr|Sa|Su|PH)[-,]?)+)\s+((?:\d{1,2}:\d{2}(?:,\s*)?)+)$/.exec(r.trim()));
  return l.every(Boolean) ? l.map(([, d, h]) => { const n = d.split(',').map((x) => { const p = x.split('-').map((y) => DIAS_MISSA[y]); return p.length > 1 ? `${p[0]} a ${p[1]}` : p[0]; }).join(', '); return [n[0].toUpperCase() + n.slice(1), h.replace(/,\s*/g, ', ')]; }) : [];
}
const linha = (d, icone, t) => `<li>${i(d)}<span><small>${icone}</small>${t}</span></li>`;
function contactos(f) {
  const l = [];
  if (f.morada || f.dentro) l.push(linha('<path d="M12 21c4.5-5 7-8.3 7-11.500a7 7 0 0 0-14 0C5 12.7 7.5 16 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>', 'Morada', [f.dentro && `<b>Dentro de ${esc(f.dentro)}</b>`, f.morada && `<b>${esc(f.morada)}</b>`, [f.postal, f.concelho].filter(Boolean).map(esc).join(' ')].filter(Boolean).join('<br>')));
  if (f.telefone) l.push(linha('<path d="M6 3.500h3.500l1.5 4.5-2 1.500a11 11 0 0 0 5.5 5.500l1.5-2 4.5 1.500V18a2.5 2.5 0 0 1-2.5 2.500A15.5 15.5 0 0 1 3.5 6 2.5 2.5 0 0 1 6 3.500z"/>', 'Telefone', `<a href="tel:${esc(f.telefone)}">${esc(telefone(f.telefone))}</a>`));
  if (f.site) { let casa = f.site; try { casa = new URL(f.site).hostname.replace(/^www\./, ''); } catch { /* fica o endereço todo */ } l.push(linha('<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.500c5 5 5 12 0 17M12 3.500c-5 5-5 12 0 17"/>', 'Página', `<a href="${esc(f.site)}" rel="noopener nofollow">${esc(casa)}</a>`)); }
  const extra = [f.cozinha && `<p class="onde">Cozinha: ${esc(f.cozinha.join(', '))}</p>`, f.tem && `<p class="onde">Tem: ${f.tem.map((k) => TEM[k]).join(', ')}</p>`, f.rodas === undefined && f.cadeira !== undefined && `<p class="onde">${['Não dá para cadeira de rodas.', 'Dá para cadeira de rodas.', 'Cadeira de rodas: só em parte.'][f.cadeira]}</p>`, f.outros && `<p class="onde">Também conhecido por: ${esc(f.outros.slice(0, 4).join('; '))}</p>`].filter(Boolean).join('');
  const h = missas(f.missas), hora = h.length ? `<h3>Missas e celebrações</h3><dl class="semana">${h.map(([d, x]) => `<div><dt>${d}</dt><dd>${x}</dd></div>`).join('')}</dl>${f.horario ? '' : '<p class="nota">Horário do OpenStreetMap, escrito por voluntários. Pode estar desatualizado.</p>'}` : '';
  const falta = [!f.horario && !h.length && 'horário', !f.telefone && 'telefone', !f.site && 'página'].filter(Boolean);
  return `${l.length ? `<ul class="contactos">${l.join('')}</ul>` : ''}${extra}${hora}${f.sitio && falta.length === 3 ? '<p class="nota">O OpenStreetMap ainda não tem o horário nem os contactos deste sítio.</p>' : ''}`;
}

export function fichaHtml(f) {
  if (['paragem', 'linha', 'estacao', 'metro', 'gare', 'comboio'].includes(f.classe)) return fichaTransporte(f);
  if (f.classe === 'historia') return fichaHistoria(f);
  const ligar = (o) => `<li><a href="/${o.classe}/${o.id}" data-ir="${o.classe}/${o.id}"><span>${esc(o.nome)}</span>${o.a != null ? `<small>${o.a < 15 ? 'mesmo aqui' : `a ${metrosTexto(o.a)}`}</small>` : ''}</a></li>`;
  const onde = f.freguesias.length > 1 ? `Passa por ${f.freguesias.length} freguesias: ${f.freguesias.join('; ')}` : [f.freguesias[0], f.concelho === f.freguesias[0] ? null : f.concelho].filter(Boolean).join(', ') || 'Porto';
  return `<h2 id="ficha-nome" tabindex="-1">${esc(f.nome)}</h2>
<p class="tipo">${esc(f.tipo)}${f.metros ? `, cerca de ${metrosTexto(Math.round(f.metros / 10) * 10)}` : ''}</p>
<p class="onde">${esc(onde)}</p>${f.autor ? `<p class="onde">Autor: ${esc(f.autor)}</p>` : ''}${f.feito ? `<p class="onde">Ano: ${f.feito}</p>` : ''}
${acoes(f)}
${abertoHtml(f)}${f.classe === 'lugar' ? contactos(f) : ''}${f.obra ? `<p class="conto">${esc(f.obra.texto)}</p>` : ''}${f.obra ? `<p class="nota"><a href="${esc(encodeURI(f.obra.fonte))}" rel="noopener">${/wikipedia/.test(f.obra.fonte) ? 'Ler mais na Wikipédia' : 'Ler mais na fonte'}</a></p>` : ''}
${f.historia ? `<h3>História</h3><ul class="linhas"><li><a href="/historia/${f.historia.id}" data-ir="historia/${f.historia.id}"><span>${esc(f.historia.nome)}</span><small>${esc(f.historia.quando)}</small></a></li></ul>` : ''}
${f.rua ? `<h3>Na rua</h3><ul class="linhas">${ligar(f.rua)}</ul>` : ''}
${f.cruza?.length ? `<h3>Cruza com</h3><ul class="linhas">${f.cruza.map(ligar).join('')}</ul>` : ''}
${f.perto.length ? `<h3>Ali perto</h3><ul class="linhas">${f.perto.map(ligar).join('')}</ul>` : ''}`;
}

/** Uma ficha com os textos da língua pedida. */
export const naLingua = (f, ingles) => (!ingles || !f ? f : f.classe === 'historia' ? { ...f, ...historiaEn[f.id] } : f.historia ? { ...f, historia: { ...f.historia, nome: historiaEn[f.historia.id].nome, quando: historiaEn[f.historia.id].quando } } : f);
export const fichaNaLingua = (f, ingles) => (ingles ? trHtml(fichaHtml(naLingua(f, true))) : fichaHtml(f));

export function pagina({ ficha: crua, caminho, ingles = false }) {
  const ficha = naLingua(crua, ingles), L = ingles ? tr : (t) => t, historia = ingles ? historiaPt.map((h) => ({ ...h, ...historiaEn[h.id] })) : historiaPt;
  const titulo = ficha ? { comboio: `${ficha.nome}: horário e mapa 3D | Vaivém`, gare: `Estação ${ficha.nome}: próximos comboios | Vaivém`, metro: `${ficha.nome}: horário e mapa 3D | Vaivém`, estacao: `Metro ${ficha.nome}: próximos metros | Vaivém`, linha: `${ficha.nome} da STCP em direto | Vaivém`, paragem: `Paragem ${ficha.nome} (${ficha.codigo}): próximos autocarros | Vaivém`, historia: `${ficha.nome}: história e modelo 3D | Vaivém` }[ficha.classe] ?? `${ficha.nome}, Porto: vê no mapa 3D | Vaivém` : 'Vaivém: o Porto em 3D, visto de cima';
  const descricao = ficha
    ? { comboio: `${ficha.nome}, ${ficha.percurso}: estações, próximas partidas e posição estimada pelo horário da CP, num mapa 3D do Porto.`, gare: `Próximos comboios na estação ${ficha.nome}, pelo horário oficial da CP, num mapa 3D da cidade.`, metro: `${ficha.nome} do Porto, ${ficha.percurso}: estações, próximas partidas e posição estimada pelo horário, num mapa 3D.`, estacao: `Próximos metros na estação ${ficha.nome} do Metro do Porto, pelo horário oficial, num mapa 3D da cidade.`, linha: `${ficha.nome} da STCP, ${ficha.percurso}: onde andam os autocarros agora, paragens e próximas partidas, num mapa 3D do Porto.`, paragem: `Próximos autocarros na paragem ${ficha.nome} (${ficha.codigo}), em direto e pelo horário da STCP.`, historia: `${ficha.nome}: a história e o modelo 3D, no mapa do Porto. ${(ficha.texto ?? '').split('. ')[0]}.` }[ficha.classe] ?? `${ficha.nome} (${ficha.tipo.toLowerCase()}) no mapa 3D do Porto, com relevo, edifícios em altura, ruas que cruza e o que há por perto.`
    : 'O Porto em 3D com os autocarros da STCP em direto, o metro e os comboios pelo horário, avisos de chegada, percursos a pé e a história dos monumentos.';
  const dados = ficha
    ? { '@context': 'https://schema.org', '@type': 'Place', name: ficha.classe === 'linha' ? `${ficha.nome} da STCP` : ficha.nome, address: { '@type': 'PostalAddress', addressLocality: 'Porto', addressCountry: 'PT' }, geo: { '@type': 'GeoCoordinates', latitude: ficha.centro[1], longitude: ficha.centro[0] } }
    : { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Vaivém', applicationCategory: 'TravelApplication', operatingSystem: 'Web', inLanguage: ingles ? 'en' : 'pt-PT', description: L(descricao), areaServed: { '@type': 'City', name: 'Porto' } };
  // De noite no Porto, a página já chega escura
  const escuro = alturaDoSol(Date.now(), ...PORTO) < -4, capa = escuro ? 'porto-noite' : 'porto';
  const html = `<!doctype html>
<html lang="${ingles ? 'en' : 'pt-PT'}"${escuro ? ' class="noite"' : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="${escuro ? '#1e262e' : '#e4e8ea'}">
${cabeca({ titulo, descricao, caminho, dados, ingles })}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="manifest" href="/manifesto${ingles ? '-en' : ''}.webmanifest">
<link rel="apple-touch-icon" href="/img/icone-180.png">
<meta name="apple-mobile-web-app-title" content="Vaivém">
<link rel="preload" href="/fonts/instrument-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css">
<script type="module" src="/js/app.js"></script>
</head>
<body>
<a class="saltar" href="#q">Saltar para a pesquisa</a>
<main>
<h1 class="so-leitor">${esc(ficha ? `${ficha.nome}, no mapa 3D do Porto` : 'Vaivém, o Porto em 3D visto de cima')}</h1>
<div id="mapa" role="region" aria-label="Mapa 3D do Porto" data-voos="${esc(JSON.stringify(voos))}"${ficha ? ` data-ficha="${esc(`${ficha.classe}/${ficha.id}`)}"` : ''}>${ficha ? '' : `<picture><source media="(max-width: 760px), (max-height: 500px)" srcset="/img/${capa}-824.webp" width="824" height="1720"><img class="capa" src="/img/${capa}-1440.webp" width="1440" height="900" alt="" fetchpriority="high"></picture>`}<p class="espera" id="espera" role="status">${ficha ? 'A levantar a cidade…' : ''}</p></div>

<section class="painel" aria-label="Pesquisa e lugares">
  <button type="button" id="puxador" class="puxador" aria-label="Painel em ecrã inteiro" aria-expanded="true" aria-controls="corpo">${i('<path d="m9 5 7 7-7 7"/>')}</button>
  <form class="procura" role="search" action="/" autocomplete="off">
    <label class="so-leitor" for="q">Procurar rua, lugar, paragem ou linha no Porto</label>
    ${i('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>')}
    <input id="q" name="q" type="text" inputmode="search" enterkeyhint="search" maxlength="80" placeholder="Rua, loja, igreja, paragem…" role="combobox" aria-expanded="false" aria-controls="resultados" aria-autocomplete="list">
    <button type="button" id="limpar" aria-label="Limpar pesquisa" hidden>${i('<path d="m6 6 12 12M18 6 6 18"/>')}</button>
    <a class="lingua" id="lingua" href="OUTRALINGUA" hreflang="${ingles ? 'pt' : 'en'}" lang="${ingles ? 'pt' : 'en'}" title="${ingles ? 'Em português' : 'In English'}">${ingles ? 'PT' : 'EN'}</a>
  </form>
  <ul id="resultados" role="listbox" aria-label="Resultados" hidden></ul>
  <p id="sem-rede" class="sem-rede" role="status" hidden></p>
  <p id="aviso" class="aviso" role="status"></p>
  <div class="corpo" id="corpo">
    <div id="ficha" class="ficha" aria-labelledby="ficha-nome"${ficha ? '' : ' hidden'}>
      <button type="button" id="voltar" class="voltar">${i('<path d="m14 6-6 6 6 6"/>')}<span>Voltar</span></button>
      <div id="ficha-corpo">${ficha ? fichaHtml(ficha) : ''}</div>
    </div>
    <div id="inicio"${ficha ? ' hidden' : ''}>
      <div class="abas" role="tablist" aria-label="O que queres ver">
        ${ABAS.map(([id, nome, d], n) => `<button type="button" role="tab" id="aba-${id}" aria-controls="folha-${id}" aria-selected="${n === 0}"${n ? ' tabindex="-1"' : ''}>${i(d)}<span>${nome}</span></button>`).join('')}
      </div>
      <div class="folha" role="tabpanel" id="folha-explorar" aria-labelledby="aba-explorar">
        <div class="convite" id="convite" role="group" aria-label="Localização" hidden><p><strong>Queres ver onde estás?</strong> A tua posição fica no telemóvel, não é guardada nem enviada.</p><div><button type="button" data-sim>Mostrar onde estou</button><button type="button" data-nao>Agora não</button></div></div>
        <button type="button" id="instalar" class="instalar" hidden>${i('<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/>'.replace(/500/g, '5'))}<span><strong>Instalar no ecrã principal</strong><small>Abre em ecrã inteiro e guarda os horários dos favoritos.</small></span></button>
        <div class="tit"><h2>Mostrar no mapa</h2><button type="button" id="tirar-grupos" class="passeio" hidden>Tirar todos</button></div>
        ${[['Visitar', (id) => !DIA_A_DIA.includes(id)], ['Dia a dia', (id) => DIA_A_DIA.includes(id)]].map(([t, sim]) => `<h3 class="sub">${t}</h3>
        <div class="grupos">${GRUPO_ICONES.filter(([id]) => sim(id)).map(([id, nome, d]) => `<button type="button" data-grupo="${id}" aria-pressed="false">${i(d)}<span>${nome}</span></button>`).join('')}</div>`).join('\n        ')}
        <label class="troca so-abertos"><input type="checkbox" id="so-abertos"><span>Só o que está aberto agora</span></label>
        <p class="nota" id="abertos-nota" hidden></p>
        <div class="tit"><h2>Voar até</h2><button type="button" id="passeio" class="passeio">Passeio por todos</button></div>
        <ol class="voos">${voos.map((v, n) => `<li><button type="button" data-voo="${n}"><strong>${esc(v.nome)}</strong><span>${esc(v.nota)}</span></button></li>`).join('')}</ol>
        <p class="fontes">Ruas e lugares: <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, recolhidos a ${recolhido.split('-').reverse().join('/')}. Toca em qualquer rua do mapa para saberes o nome.</p>
      </div>
      <div class="folha" role="tabpanel" id="folha-autocarros" aria-labelledby="aba-autocarros" hidden>
        <p class="estado" id="frota-estado" role="status">A ligar aos autocarros…</p>
        <label class="troca"><input type="checkbox" id="ver-autocarros" checked><span>Mostrar autocarros no mapa</span></label>
        <label class="troca"><input type="checkbox" id="ver-metro" checked><span>Mostrar metro no mapa</span></label>
        <label class="troca"><input type="checkbox" id="ver-comboios" checked><span>Mostrar comboios no mapa</span></label>
        <label class="troca"><input type="checkbox" id="ver-vida" checked><span>Mostrar elétrico, barcos e vida nas ruas</span></label>
        <label class="troca"><input type="checkbox" id="ver-transito" checked><span>Mostrar trânsito</span></label>
        <p class="legenda"><i class="lento"></i>Lento <i class="parado"></i>Quase parado</p>
        <p class="nota" id="transito-estado">A medir o trânsito pelo andamento dos autocarros…</p>
        <h2>Elétrico, rio e noite</h2>
        <p class="nota" id="vida-estado">A pôr os barcos no Douro…</p>
        <h2>Metro</h2>
        <p class="nota" id="metro-estado">Posições estimadas pelo horário.</p>
        <div class="placas" id="linhas-metro">${linhasMetro.map((l) => `<a href="/metro/${l.id}" data-ir="metro/${l.id}" aria-label="${l.expresso ? 'Linha B expresso' : `Linha ${esc(l.nome)} do metro`}, ${esc(l.percurso)}">${placa(l)}</a>`).join('')}</div>
        <h2>Comboios</h2>
        <p class="nota" id="comboios-estado">Posições estimadas pelo horário.</p>
        <div class="placas largas">${linhasComboio.map((l) => `<a href="/comboio/${l.id}" data-ir="comboio/${l.id}" aria-label="${esc(l.extenso)}, ${esc(l.percurso)}">${placa(l)}</a>`).join('')}</div>
        <h2>Autocarros</h2>
        <div class="placas" id="linhas">${linhas.filter((l) => l.padroes.length).toSorted((a, b) => a.noturna - b.noturna || a.nome.localeCompare(b.nome, 'pt', { numeric: true })).map((l) => `<a href="/linha/${l.id}" data-ir="linha/${l.id}" data-linha="${l.id}" aria-label="Linha ${esc(l.nome)}, ${esc(l.percurso)}">${placa(l)}</a>`).join('')}</div>
        <div class="tit atrasos-tit"><h2 id="atrasos-nome">Linhas mais atrasadas</h2><label class="so-leitor" for="atrasos-dia">Dia</label><select id="atrasos-dia"><option value="hoje">Hoje</option><option value="">Todos os dias</option>${['Segundas', 'Terças', 'Quartas', 'Quintas', 'Sextas', 'Sábados', 'Domingos'].map((d, n) => `<option value="${(n + 1) % 7}">${d}</option>`).join('')}</select></div>
        <div id="atrasos"></div>
        <p class="fontes">Toca num autocarro, num metro, num comboio ou numa paragem do mapa. Posições: <a href="https://dadosabertos.cm-porto.pt">dados abertos do Porto</a>, com cerca de um minuto de atraso; o Vaivém calcula o que andaram entretanto. Horas: ${esc(origem)}, ${esc(origemMetro)}, e ${esc(origemComboio)}.</p>
      </div>
      <form class="folha" role="tabpanel" id="folha-ir" aria-labelledby="aba-ir" hidden autocomplete="off">
        <div class="pontos">
          <label for="de">De</label><input id="de" type="text" maxlength="80" placeholder="Rua, sítio ou paragem" role="combobox" aria-expanded="false" aria-controls="sugestoes" aria-autocomplete="list">
          <label for="para">Para</label><input id="para" type="text" maxlength="80" placeholder="Para onde vais" role="combobox" aria-expanded="false" aria-controls="sugestoes" aria-autocomplete="list">
          <button type="button" id="inverter" aria-label="Trocar a partida com a chegada">${i('<path d="M8 4v15M4.5 15.5 8 19l3.5-3.5M16 20V5M12.5 8.5 16 5l3.5 3.5"/>'.replace(/500/g, '5'))}</button>
        </div>
        <ul id="sugestoes" role="listbox" aria-label="Sugestões" hidden></ul>
        <div class="atalhos"><button type="button" id="de-aqui">Sair de onde estou</button><button type="button" id="no-mapa" aria-pressed="false">Escolher no mapa</button></div>
        <div class="quando"><label for="as">Sair às</label><input id="as" type="time"><button type="button" id="ja">Agora</button><label class="troca"><input type="checkbox" id="sem-escadas"><span>Evitar escadas</span></label></div>
        <button type="submit" class="forte">Ver caminhos</button>
        <div id="opcoes" aria-live="polite"></div>
      </form>
      <div class="folha" role="tabpanel" id="folha-historia" aria-labelledby="aba-historia" hidden>
        <div class="tempo"><label for="ano">Ano</label><output id="ano-valor" for="ano">Hoje</output>
          <input id="ano" type="range" min="1150" max="2026" value="2026" step="1"><p id="ano-nota">Puxa para trás e vê o que ainda não existia.</p></div>
        <ol class="eras">${historia.map((h) => `<li data-ano="${h.ano}" data-ate="${h.ate ?? ''}"><a href="/historia/${h.id}" data-ir="historia/${h.id}"><time>${h.ano === 1200 ? 'Séc. XII' : h.ano}</time><span><strong>${esc(h.nome)}</strong><small>${esc(h.tipo)}</small></span></a></li>`).join('')}</ol>
        <p class="fontes">Só os monumentos e as pontes mudam com o ano. As casas e as ruas são sempre as de hoje.</p>
      </div>
      <div class="folha" role="tabpanel" id="folha-favoritos" aria-labelledby="aba-favoritos" hidden>
        <label class="troca grande"><input type="checkbox" id="so-favoritos"><span>Mostrar só os favoritos no mapa</span></label>
        <div id="lista-avisos"></div>
        <div id="lista-favoritos"></div>
      </div>
    </div>
  </div>
</section>

<section class="viagem" id="viagem" aria-label="Viagem que estás a seguir" hidden>
  <p class="viagem-linha" id="viagem-linha"></p>
  <p class="viagem-proxima"><span><small>Próxima paragem</small><strong id="viagem-paragem" aria-live="polite"></strong></span><b id="viagem-min"></b></p>
  <div class="acoes"><button type="button" id="viagem-tudo">Ver paragens</button><button type="button" id="viagem-parar">Deixar de seguir</button></div>
</section>
<button type="button" id="sair-limpo" class="sair-limpo" hidden>Toca no mapa para voltar</button>
<div id="alarme"></div>
<div class="epoca" id="epoca" hidden><strong id="epoca-ano"></strong><button type="button">Voltar a hoje</button></div>

<div class="comandos" role="group" aria-label="Comandos do mapa">
  <button type="button" id="norte" aria-label="Virar para norte">${i('<path d="m12 3 4.5 9h-9z" fill="currentColor"/><path d="m12 21 4.5-9h-9z"/>', ' id="agulha"')}</button>
  <button type="button" id="mais" aria-label="Aproximar">${i('<path d="M12 5v14M5 12h14"/>')}</button>
  <button type="button" id="menos" aria-label="Afastar">${i('<path d="M5 12h14"/>')}</button>
  <button type="button" id="vista" class="texto" aria-pressed="false" aria-label="2D, ver mesmo de cima">2D</button>
  <button type="button" id="luz" aria-label="Luz e tempo" aria-expanded="false" aria-controls="painel-luz">${i('<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/>')}</button>
  <button type="button" id="limpo" aria-label="Ver só a cidade">${i('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>')}</button>
  <button type="button" id="aqui" aria-label="Onde estou" aria-pressed="false">${i('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4"/>')}</button>
</div>
<section class="painel-luz" id="painel-luz" aria-label="Luz e tempo" hidden>
  <p class="tempo-agora" id="tempo-agora">A ver o tempo que faz…</p>
  <div class="tres" role="group" aria-label="Luz do mapa"><button type="button" data-luz="agora" aria-pressed="true">Agora</button><button type="button" data-luz="dia" aria-pressed="false">Dia</button><button type="button" data-luz="noite" aria-pressed="false">Noite</button></div>
  <div class="tempo hora-sol"><label for="hora-sol">Ver a cidade às</label><output id="hora-sol-valor" for="hora-sol"></output><input id="hora-sol" type="range" min="0" max="1435" step="5"></div>
  <p class="nota" id="sol-hoje"></p>
  <label class="troca"><input type="checkbox" id="ver-tempo" checked><span>Mostrar chuva e nevoeiro</span></label>
  <label class="estacao-ano"><span>Estação do ano</span><select id="estacao-ano"><option value="">A de agora</option><option value="0">Primavera</option><option value="1">Verão</option><option value="2">Outono</option><option value="3">Inverno</option><option value="4">Natal nos Aliados</option></select></label>
</section>
</main>
<noscript><p class="sem-js">O mapa 3D precisa de JavaScript para funcionar.</p></noscript>
</body>
</html>`;
  return (ingles ? trHtml(html) : html).replace('OUTRALINGUA', ingles ? esc(caminho) : `/en${caminho === '/' ? '' : esc(caminho)}`);
}
