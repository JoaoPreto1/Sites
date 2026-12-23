// O HTML das fichas de paragens, estações e linhas. Serve ao servidor e ao telemóvel, que as faz sozinho quando está longe dele.
import { tinta } from './cor.js';

const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const i = (d, extra = '') => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${d}</svg>`;
const metrosTexto = (m) => (m >= 1000 ? `${(m / 1000).toFixed(1).replace('.', ',')} km` : `${m} m`);

const placa = (l) => `<b class="placa" style="--cor:${l.cor};--letra:${tinta(l.cor)}">${esc(l.nome)}</b>`;
const acoes = (f, ir = true, avisar = false) => `<div class="acoes"><button type="button" data-guardar="${f.classe}/${esc(f.id)}" aria-pressed="false">${i('<path d="m12 3.5 2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-3-5.3 3 1.1-6L3.4 9.8l6-.8z"/>')}<span>Guardar</span></button>${avisar ? `<button type="button" data-avisar aria-expanded="false">${i('<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15zM10 21h4M12 5V3"/>')}<span>Avisar</span></button>` : ''}${ir ? `<button type="button" data-levar="${f.centro.join()}" data-nome="${esc(f.nome)}">${i('<path d="M5 20c0-7 4-9 13-9M14 6.5l4.5 4.5L14 15.5"/>')}<span>Ir até aqui</span></button>` : ''}</div>`;

const passagensHtml = (p, que = 'autocarro') => p.passagens?.length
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
export { i as icone, metrosTexto, placa, acoes, passagensHtml, fichaTransporte };
