// Avisos de chegada. Ficam neste browser e só funcionam com o Vaivém aberto, mesmo noutro separador.
import { BASE } from './base.js';
const CHAVE = 'vaivem:avisos', JANELA = 90;
const el = (tag, props = {}, ...f) => { const o = Object.assign(document.createElement(tag), props); o.append(...f); return o; };
const diaDe = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const minutosDe = (h) => +h.slice(0, 2) * 60 + +h.slice(3);
const DIAS = { uma: 'só uma vez', uteis: 'dias úteis', todos: 'todos os dias' };

/** Se este aviso está à escuta neste momento. */
export function aEscuta(a, d = new Date()) {
  if (a.tipo === 'proximo') return true;
  const hoje = diaDe(d), agora = d.getHours() * 60 + d.getMinutes(), as = minutosDe(a.as);
  if (a.ultimo === hoje || agora < as || agora > as + JANELA) return false;
  return a.dias === 'todos' || (a.dias === 'uteis' ? d.getDay() > 0 && d.getDay() < 6 : a.dia === hoje);
}
/** O que o aviso diz, com a primeira passagem que já está perto; null se ainda falta. */
export function frase(a, passagens) {
  const p = passagens.find((x) => x.em / 60 <= a.antes);
  if (!p) return null;
  const metro = a.sitio.startsWith('estacao/'), comboio = a.sitio.startsWith('gare/'), min = Math.floor(p.em / 60), quem = `O ${metro ? `metro ${p.nome}` : comboio ? 'comboio' : p.nome} para ${p.destino}`;
  return { titulo: min < 1 ? `${quem} está a chegar` : `${quem} está a ${min} ${min === 1 ? 'minuto' : 'minutos'}`, corpo: `${metro || comboio ? 'Estação' : 'Paragem'} ${a.nome}, ${p.direto ? 'em direto' : `pelo horário das ${p.hora}`}` };
}
export const descrever = (a) => `${a.linha ? `${a.sitio.startsWith('estacao/') ? 'Metro' : a.sitio.startsWith('gare/') ? 'Comboio' : 'Linha'} ${a.linhaNome}` : 'Qualquer linha'}, ${a.tipo === 'proximo' ? 'o próximo' : `a partir das ${a.as}, ${DIAS[a.dias]}`}, ${a.antes} min antes`;

export function avisos({ buscar, dizer, abrir }) {
  const ler = () => { try { const l = JSON.parse(localStorage.getItem(CHAVE)); return Array.isArray(l) ? l.filter((a) => a?.id && a.sitio && a.antes) : []; } catch { return []; } };
  let lista = ler(), som;
  const ouvintes = [];
  const gravar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(lista)); } catch { /* vale até fechar a página */ } ouvintes.forEach((f) => f(lista)); };
  addEventListener('storage', (e) => { if (e.key === CHAVE) { lista = ler(); ouvintes.forEach((f) => f(lista)); } });

  const caixa = document.querySelector('#alarme');
  function tocar() {
    try {
      som ??= new AudioContext();
      som.resume();
      [0, 0.22, 0.44].forEach((t, i) => { const o = som.createOscillator(), g = som.createGain(); o.frequency.value = [660, 880, 1100][i]; g.gain.setValueAtTime(0.0001, som.currentTime + t); g.gain.exponentialRampToValueAtTime(0.18, som.currentTime + t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, som.currentTime + t + 0.35); o.connect(g).connect(som.destination); o.start(som.currentTime + t); o.stop(som.currentTime + t + 0.4); });
    } catch { /* sem som, fica o aviso no ecrã */ }
  }
  async function avisar(a, f) {
    const cartao = el('div', { className: 'alarme' }, el('div', { role: 'alert' }, el('strong', { textContent: f.titulo }), el('span', { textContent: f.corpo })), el('button', { type: 'button', textContent: 'Ver', onclick: () => { cartao.remove(); abrir(a.sitio); } }), el('button', { type: 'button', textContent: 'Fechar', onclick: () => cartao.remove() }));
    caixa.append(cartao);
    while (caixa.children.length > 3) caixa.firstChild.remove();
    tocar();
    if ('Notification' in window && Notification.permission === 'granted') {
      if (BASE) { const { tr } = await import('/js/ingles.js'); f = { titulo: tr(f.titulo), corpo: tr(f.corpo) }; }
      const o = { body: f.corpo, icon: '/img/icone-192.png', tag: a.id, data: { sitio: a.sitio, base: BASE } };
      try { const r = await navigator.serviceWorker?.getRegistration(); r ? await r.showNotification(f.titulo, o) : new Notification(f.titulo, o); } catch { /* fica o aviso no ecrã */ }
    }
  }
  let ocupado = false;
  async function ver() {
    lista = ler();
    const ha = lista.filter((a) => aEscuta(a));
    if (!ha.length || ocupado) return;
    ocupado = true;
    for (const a of ha) {
      try {
        const [c, id] = a.sitio.split('/'), { passagens } = await buscar(`/api/${{ estacao: 'estacoes', gare: 'gares' }[c] ?? 'paragens'}/${id}/proximos${a.linha ? `?linha=${a.linha}` : ''}`), f = frase(a, passagens);
        // Outro separador pode já ter avisado
        if (!f || !ler().some((x) => x.id === a.id && aEscuta(x))) continue;
        lista = a.tipo === 'proximo' || a.dias === 'uma' ? ler().filter((x) => x.id !== a.id) : ler().map((x) => (x.id === a.id ? { ...x, ultimo: diaDe(new Date()) } : x));
        gravar();
        avisar(a, f);
      } catch { /* tenta outra vez daqui a pouco */ }
    }
    ocupado = false;
  }
  setInterval(ver, 20_000);
  setTimeout(ver, 4000);
  navigator.serviceWorker?.addEventListener('message', (e) => { if (/^(paragem|estacao|gare)\/[a-z0-9-]+$/.test(e.data?.sitio)) abrir(e.data.sitio); });

  /** O formulário que abre por baixo dos botões da ficha. */
  function formulario({ sitios, linhas, linha }, fechar) {
    const escolha = (nome, l, valor) => { const s = el('select', { name: nome }, ...l.map(([v, t]) => el('option', { value: v, textContent: t }))); if (valor) s.value = valor; return s; };
    const campo = (texto, ...f) => el('label', { className: 'campo' }, el('span', { textContent: texto }), ...f);
    const onde = sitios.length > 1 && escolha('onde', sitios.map((s, i) => [i, s.rotulo])), qual = !linha && linhas.length > 1 && escolha('linha', [['', 'Qualquer uma'], ...linhas.map((l) => [l.id, `${l.nome}, ${l.percurso}`])]);
    const antes = escolha('antes', [2, 3, 5, 10, 15].map((n) => [n, `${n} minutos antes`]), '3'), as = el('input', { type: 'time', name: 'as', value: new Date(Date.now() + 6e5).toTimeString().slice(0, 5) }), dias = escolha('dias', Object.entries(DIAS).map(([k, v]) => [k, v[0].toUpperCase() + v.slice(1)]));
    const radio = (v, t, c) => el('label', {}, el('input', { type: 'radio', name: 'tipo', value: v, checked: c }), el('span', { textContent: t }));
    const marcado = el('div', { className: 'marcado', hidden: true }, campo('A partir das', as), campo('Repetir', dias));
    const f = el('form', { className: 'avisar' }, ...(onde ? [campo('Paragem', onde)] : []), ...(qual ? [campo('Linha', qual)] : []),
      el('fieldset', { className: 'dois' }, el('legend', { textContent: 'Quando avisar' }), radio('proximo', 'O próximo', true), radio('hora', 'A uma hora', false)), marcado, campo('Avisar', antes),
      el('button', { type: 'submit', className: 'forte', textContent: 'Criar aviso' }), el('p', { className: 'nota', textContent: 'O aviso toca com o Vaivém aberto, mesmo noutro separador. Com o site fechado não toca.' }));
    f.addEventListener('change', () => { marcado.hidden = f.elements.tipo.value !== 'hora'; });
    f.onsubmit = async (e) => {
      e.preventDefault();
      const s = sitios[onde ? +onde.value : 0], l = linha ?? linhas.find((x) => x.id === (qual ? qual.value : linhas[0]?.id)), tipo = f.elements.tipo.value, amanha = new Date();
      if (tipo === 'hora' && !as.value) return as.focus();
      if (tipo === 'hora' && minutosDe(as.value) + JANELA < amanha.getHours() * 60 + amanha.getMinutes()) amanha.setDate(amanha.getDate() + 1);
      const a = { id: `a${Date.now().toString(36)}`, sitio: s.sitio, nome: s.nome, linha: l?.id ?? null, linhaNome: l?.nome, antes: +antes.value, tipo, ...(tipo === 'hora' && { as: as.value, dias: dias.value, dia: diaDe(amanha) }) };
      lista = [...ler(), a].slice(-30);
      try { som ??= new AudioContext(); som.resume(); } catch { /* sem som */ }
      gravar(); fechar();
      let extra = '';
      if ('Notification' in window) {
        const r = Notification.permission === 'default' ? await Notification.requestPermission() : Notification.permission;
        if (r === 'granted') navigator.serviceWorker?.register('/sw.js').catch(() => {}); else extra = ' O browser não deixa mostrar notificações, por isso avisa só nesta página.';
      }
      dizer(`Aviso criado: ${descrever(a)}.${extra}`);
      ver();
    };
    return f;
  }
  return { formulario, todos: () => lista, em: (sitio) => lista.filter((a) => a.sitio === sitio), daLinha: (id) => lista.filter((a) => a.linha === id), tirar(id) { lista = ler().filter((a) => a.id !== id); gravar(); }, mudou(f) { ouvintes.push(f); }, ver };
}
