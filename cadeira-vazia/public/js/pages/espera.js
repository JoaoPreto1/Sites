import { submit } from '../forms.js';
import { pedir } from '../session.js';
import { $, DIAS, dizer, esc } from '../ui.js';

const PERIODO = { qualquer: 'a qualquer hora', manha: 'de manhã', tarde: 'à tarde' };
const AVISO = { 15: '15 minutos', 30: 'meia hora', 60: 'uma hora', 180: 'três horas', 1440: 'um dia' };
function diasTexto(d) {
  const s = d.join('');
  if (s === '1234567') return 'Todos os dias';
  if (s === '123456') return 'Segunda a sábado';
  if (s === '12345') return 'Segunda a sexta';
  const t = d.map((x) => DIAS[x - 1]).join(', ');
  return t[0].toUpperCase() + t.slice(1);
}
const desde = (iso) => {
  const n = Math.floor((Date.now() - Date.parse(iso)) / 86400000);
  return n < 1 ? 'desde hoje' : n === 1 ? 'há um dia' : `há ${n} dias`;
};
function mostrar(lista) {
  $('pessoas').innerHTML = lista.length
    ? lista.map((p) => `<li><div><b>${esc(p.nome)}</b><p>${esc(p.telemovel.replace(/(\d{3})(?=\d)/g, '$1 '))}</p></div><div class="quando"><p>${esc(p.servico)}, ${p.duracao} min. ${diasTexto(p.dias)}, ${PERIODO[p.periodo]}. Precisa de ${AVISO[p.avisoMin]}. À espera ${desde(p.desde)}.</p>${p.tem ? `<p class="tem">Tem hora: ${esc(p.tem)}</p>` : ''}</div><button class="bt bt--claro" type="button" data-id="${esc(p.id)}" data-nome="${esc(p.nome)}" aria-label="Retirar ${esc(p.nome)} da lista">Retirar</button></li>`).join('')
    : '<li class="vazio">Ainda não há ninguém à espera. Junta alguém ou partilha a página para os clientes.</li>';
}
$('pessoas').addEventListener('click', async (e) => {
  const b = e.target.closest('[data-id]');
  if (!b || !confirm(`Retirar ${b.dataset.nome} da lista de espera?`)) return;
  try {
    await pedir(`/espera/${b.dataset.id}`, { method: 'DELETE' });
    dizer(`${b.dataset.nome} saiu da lista.`);
  } catch (err) {
    dizer(err.message, true);
  }
  mostrar(await pedir('/espera'));
});

const [n, lista] = await Promise.all([pedir('/negocio'), pedir('/espera')]);
$('publica').href = `/lista/${n.slug}`;
mostrar(lista);
$('juntar').innerHTML = `<form id="form-espera" novalidate><p class="form__erro" role="alert" hidden></p>
  <label class="campo"><span>Nome</span><input name="nome" autocomplete="off" required><span class="erro" data-error="nome"></span></label>
  <label class="campo"><span>Telemóvel</span><input name="telemovel" type="tel" inputmode="numeric" autocomplete="off" required><span class="erro" data-error="telemovel"></span></label>
  <label class="campo"><span>Serviço</span><select name="servicoId">${n.servicos.map((s) => `<option value="${esc(s.id)}">${esc(s.nome)}, ${s.duracao} min</option>`).join('')}</select></label>
  <label class="campo"><span>Quando pode vir</span><select name="periodo"><option value="qualquer">A qualquer hora</option><option value="manha">Só de manhã</option><option value="tarde">Só à tarde</option></select></label>
  <fieldset class="campo"><legend>Dias</legend><div class="opcoes opcoes--dias">${DIAS.map((d, i) => `<label><input type="checkbox" name="dias" value="${i + 1}"${n.dias.includes(i + 1) ? ' checked' : ''}><span>${d[0].toUpperCase() + d.slice(1)}</span></label>`).join('')}</div><span class="erro" data-error="dias"></span></fieldset>
  <label class="campo"><span>Precisa de saber com</span><select name="avisoMin">${Object.entries(AVISO).map(([k, t]) => `<option value="${k}"${k === '30' ? ' selected' : ''}>${t} de antecedência</option>`).join('')}</select></label>
  <button class="bt" type="submit">Juntar à lista</button></form>`;
$('form-espera').addEventListener('submit', (e) => {
  e.preventDefault();
  submit(e.target, async (d) => {
    mostrar(await pedir('/espera', { method: 'POST', body: d }));
    e.target.reset();
    dizer(`${d.nome} está na lista.`);
  });
});
