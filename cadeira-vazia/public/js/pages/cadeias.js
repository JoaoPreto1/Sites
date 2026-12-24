import { pedir } from '../session.js';
import { $, esc, historia } from '../ui.js';

const data = (iso) => new Intl.DateTimeFormat('pt-PT', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/Lisbon' }).format(new Date(iso));
const FIM = { 'a-oferecer': 'A ser oferecida', 'sem-resposta': 'Ninguém cabia, está livre', perdida: 'Ficou vazia' };
let copia = '';
async function carregar() {
  const lista = await pedir('/cadeias');
  if (JSON.stringify(lista) === copia) return;
  copia = JSON.stringify(lista);
  const cheias = lista.flatMap((c) => c.elos).filter((e) => e.ficou).length;
  $('resumo').textContent = cheias ? `${cheias} horas que iam ficar vazias já têm alguém.` : '';
  $('cadeias').innerHTML = lista.length
    ? lista.map((c) => `<section class="corrente"><p>${esc(data(c.desde))}</p><ol>${c.elos.map((e) => `<li class="${e.ficou ? '' : e.estado === 'a-oferecer' ? 'aberto' : 'parado'}"><h2>${esc(e.quando)}</h2><p>${e.saiu ? `Saiu ${esc(e.saiu)}. ` : 'Tempo que sobrou. '}<b>${e.ficou ? `Ficou ${esc(e.ficou)}` : FIM[e.estado]}</b></p>${e.tentativas.length ? `<p>${historia(e.tentativas)}</p>` : ''}</li>`).join('')}</ol></section>`).join('')
    : '<p class="vazio">Ainda não houve nenhuma desmarcação. Quando houver, vês aqui quem saiu, quem entrou e até onde foi a cadeia.</p>';
}
setInterval(() => document.hidden || carregar().catch(() => {}), 8000);
carregar();
