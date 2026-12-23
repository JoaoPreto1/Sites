// Ir de A a B: cada caminho é um fio. A altura do fio são as subidas, a cor é a linha.
import { tinta } from '/js/cor.js';
import { favoritos } from '/js/favoritos.js';

const $ = (s) => document.querySelector(s);
const LARG = 320, ALT = 74;
const el = (tag, props = {}, ...filhos) => { const o = Object.assign(document.createElement(tag), props); o.append(...filhos); return o; };
const svg = (tag, a) => { const o = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const [k, v] of Object.entries(a)) o.setAttribute(k, v); return o; };
const hora = (s) => { const m = Math.floor((((s % 86400) + 86400) % 86400) / 60); return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
const dist = (m) => (m < 1000 ? `${Math.max(10, Math.round(m / 10) * 10)} m` : `${(m / 1000).toFixed(1).replace('.', ',')} km`);
const placa = (t) => { const b = el('b', { className: 'placa', textContent: t.nome }); b.style.setProperty('--cor', t.cor); b.style.setProperty('--letra', tinta(t.cor)); return b; };

export function percursos({ buscar, dizer, mapa: pegarMapa, camada, mostrarFio, enquadrar, aqui, calmo, aMudar }) {
  const campos = { de: $('#de'), para: $('#para') }, sug = $('#sugestoes'), pontos = { de: null, para: null };
  const PE = () => (document.documentElement.classList.contains('noite') ? '#9fb4c6' : '#3d4b59');
  let onde = null, ultimo = 'de', achados = [], ativo = -1, n = 0, espera, opcoes = [], escolhida = null, marcas = [], tocar = 0, noMapa = false;

  /* ---------- de onde e para onde ---------- */
  function por(k, p) {
    pontos[k] = p;
    campos[k].value = p?.nome ?? '';
    limpar();
    marcar();
  }
  async function marcar() {
    const { mapa, ml } = await pegarMapa();
    marcas.forEach((m) => m.remove());
    marcas = Object.entries(pontos).filter(([, p]) => p).map(([k, p]) => new ml.Marker({ element: el('div', { className: `ponta ${k}`, textContent: k === 'de' ? 'A' : 'B' }) }).setLngLat(p.centro).addTo(mapa));
  }
  function limpar() { opcoes = []; escolhida = null; parar(); $('#opcoes').replaceChildren(); mostrarFio(null); camada()?.viajar(null); }
  const fechar = () => { sug.hidden = true; ativo = -1; for (const c of Object.values(campos)) { c.setAttribute('aria-expanded', 'false'); c.removeAttribute('aria-activedescendant'); } };
  function desenhar() {
    sug.replaceChildren(...achados.map((r, i) => {
      const li = el('li', { id: `s${i}`, onmousedown: (e) => e.preventDefault(), onclick: () => escolher(i) }, el('strong', { textContent: r.nome }), el('span', { textContent: r.tipo ?? '' }));
      li.setAttribute('role', 'option'); li.setAttribute('aria-selected', i === ativo);
      return li;
    }));
    sug.hidden = !achados.length;
    const c = campos[ultimo];
    c.after(sug);
    c.setAttribute('aria-expanded', achados.length > 0);
    ativo >= 0 ? c.setAttribute('aria-activedescendant', `s${ativo}`) : c.removeAttribute('aria-activedescendant');
  }
  function escolher(i) { const r = achados[i]; if (!r) return; por(ultimo, { nome: r.nome, centro: r.centro }); fechar(); if (ultimo === 'de' && !pontos.para) campos.para.focus(); else if (pontos.de && pontos.para) procurar(); }
  for (const [k, c] of Object.entries(campos)) {
    c.onfocus = () => { ultimo = k; c.select(); if (!c.value || pontos[k]) { achados = favoritos.todos().filter((f) => !f.sitio.startsWith('linha/')).slice(0, 5); ativo = -1; desenhar(); } };
    c.onblur = () => setTimeout(() => { if (document.activeElement !== c) fechar(); }, 120);
    c.oninput = () => {
      ultimo = k;
      pontos[k] = null; clearTimeout(espera);
      const t = c.value.trim(), eu = ++n;
      if (t.length < 2) { achados = []; return fechar(); }
      espera = setTimeout(async () => { try { const { resultados } = await buscar(`/api/pesquisa?q=${encodeURIComponent(t)}`); if (eu !== n) return; achados = resultados.filter((r) => r.centro && r.classe !== 'linha').slice(0, 6); ativo = -1; desenhar(); if (!achados.length) dizer('Nada com esse nome no Porto. Experimenta só uma parte do nome.'); else dizer(); } catch (e) { dizer(e.message); } }, 110);
    };
    c.onkeydown = (e) => {
      if (e.key === 'Escape') fechar();
      if (e.key === 'Enter' && !sug.hidden) { e.preventDefault(); escolher(Math.max(0, ativo)); }
      if (sug.hidden || !['ArrowDown', 'ArrowUp'].includes(e.key)) return;
      e.preventDefault(); ativo = (ativo + (e.key === 'ArrowDown' ? 1 : -1) + achados.length) % achados.length; desenhar();
    };
  }
  $('#inverter').onclick = () => { const { de, para } = pontos; por('de', para); por('para', de); if (pontos.de && pontos.para) procurar(); };
  $('#de-aqui').onclick = async () => { try { por('de', { nome: 'Onde estou', centro: await aqui() }); if (pontos.para) procurar(); } catch (e) { dizer(e.message); } };
  const escolherNoMapa = (v) => { noMapa = v; $('#no-mapa').setAttribute('aria-pressed', v); dizer(v ? `Toca no mapa: ${pontos.de ? 'para onde vais' : 'de onde sais'}.` : ''); };
  $('#no-mapa').onclick = () => escolherNoMapa(!noMapa);
  $('#ja').onclick = () => { $('#as').value = ''; if (opcoes.length) procurar(); };
  $('#as').onchange = $('#sem-escadas').onchange = () => { if (opcoes.length) procurar(); };
  $('#folha-ir').onsubmit = async (e) => {
    e.preventDefault(); clearTimeout(espera);
    // Quem escreve e carrega logo no botão fica com o primeiro resultado
    for (const [k, c] of Object.entries(campos)) if (!pontos[k] && c.value.trim().length > 1) { try { const r = (await buscar(`/api/pesquisa?q=${encodeURIComponent(c.value.trim())}`)).resultados.find((x) => x.classe !== 'linha'); if (r) por(k, { nome: r.nome, centro: r.centro }); } catch { /* o erro aparece a seguir */ } }
    fechar(); procurar();
  };

  /* ---------- caminhos ---------- */
  async function procurar() {
    if (!pontos.de) return dizer('Falta dizer de onde sais.');
    if (!pontos.para) return dizer('Falta dizer para onde vais.');
    const c = (p) => p.centro.map((v) => v.toFixed(6)).join(), as = $('#as').value;
    dizer('A procurar caminhos…');
    try {
      const r = await buscar(`/api/percurso?de=${c(pontos.de)}&para=${c(pontos.para)}${as ? `&as=${as}` : ''}${$('#sem-escadas').checked ? '&escadas=0' : ''}`);
      dizer(r.certo ? '' : 'O horário publicado pela STCP não cobre este dia. Uso o de um dia igual.');
      opcoes = r.opcoes;
      const todas = opcoes.flatMap((o) => o.trocos.flatMap((t) => t.pontos.map((p) => p[2])));
      const min = Math.min(...todas), max = Math.max(min + 30, ...todas);
      $('#opcoes').replaceChildren(el('p', { className: 'legenda', textContent: 'O fio sobe e desce com as ruas. A tracejado vais a pé, a cheio vais no autocarro.' }), ...opcoes.map((o, i) => cartao(o, i, min, max)));
      abrir(0);
    } catch (e) { limpar(); dizer(e.message); }
  }
  function fio(o, min, max) {
    const s = svg('svg', { viewBox: `0 0 ${LARG} ${ALT}`, class: 'fio', 'aria-hidden': 'true' }), x = (t) => 5 + ((t - o.ini) / (o.fim - o.ini || 1)) * (LARG - 10), y = (h) => ALT - 10 - ((h - min) / (max - min)) * (ALT - 24);
    let antes = null;
    for (const t of o.trocos) {
      const acum = [0];
      for (let i = 1; i < t.pontos.length; i++) acum.push(acum[i - 1] + metros(t.pontos[i - 1], t.pontos[i]));
      t.acum = acum;
      const total = acum.at(-1) || 1, passo = Math.max(1, Math.floor(t.pontos.length / 70)), pts = t.pontos.map((p, i) => [x(t.ini + (acum[i] / total) * (t.fim - t.ini)), y(p[2])]).filter((_, i, a) => i % passo === 0 || i === a.length - 1);
      if (antes) s.append(svg('path', { d: `M${antes}L${pts[0]}`, class: 'pausa' }));
      const d = `M${pts.map((p) => p.map((v) => v.toFixed(1)).join()).join('L')}`;
      if (t.tipo === 'bus') s.append(svg('path', { d, class: 'contorno' }), svg('path', { d, stroke: t.cor, class: 'bus' })); else s.append(svg('path', { d, class: 'pe' }));
      if (t.tipo === 'bus') for (const p of [pts[0], pts.at(-1)]) s.append(svg('circle', { cx: p[0], cy: p[1], r: 4.5, class: 'no' }));
      antes = pts.at(-1);
    }
    s.append(svg('line', { x1: 5, x2: 5, y1: 2, y2: ALT - 2, class: 'cursor' }));
    return s;
  }
  function cartao(o, i, min, max) {
    const bus = o.trocos.filter((t) => t.tipo === 'bus'), pe = o.trocos.filter((t) => t.tipo === 'pe').reduce((s, t) => s + t.metros, 0);
    const cab = el('button', { type: 'button', className: 'cab', onclick: () => abrir(i) }, el('strong', { textContent: `${o.min} min` }), el('span', { className: 'horas', textContent: `${o.partida} às ${o.chegada}` }),
      el('span', { className: 'meios' }, ...(bus.length ? bus.map(placa) : [el('em', { textContent: 'A pé' })]), el('small', { textContent: `${dist(pe)} a pé${o.sobe > 5 ? `, sobe ${o.sobe} m` : ''}` })), fio(o, min, max));
    const barra = el('input', { type: 'range', min: 0, max: 1000, value: 0, className: 'barra', oninput: () => { parar(); aoTempo(+barra.value / 1000, true); } });
    barra.setAttribute('aria-label', 'Avançar no caminho');
    const passos = el('ol', { className: 'passos-ir' }, ...o.trocos.map((t) => {
      if (t.tipo === 'pe') return el('li', {}, el('time', { textContent: t.hIni }), el('div', {}, el('strong', { textContent: `A pé, ${Math.max(1, Math.round((t.fim - t.ini) / 60))} min` }), el('span', { textContent: [`${dist(t.metros)}${t.ate ? ` até à paragem ${t.ate}` : ' até ao destino'}`, t.sobe > 5 && `sobe ${t.sobe} m`, t.desce > 5 && `desce ${t.desce} m`, t.escadas > 5 && 'tem escadas'].filter(Boolean).join(', ') }), t.ruas.length ? el('span', { textContent: `Por ${t.ruas.join(', ')}` }) : ''));
      return el('li', {}, el('time', { textContent: t.hIni }), el('div', {}, el('strong', {}, placa(t), ` para ${t.destino}`), el('span', { textContent: `Entras em ${t.de.nome} e sais em ${t.para.nome}, às ${t.para.hora}` }), t.direto ? el('span', { className: 'direto', textContent: `Em direto: passa às ${t.direto.hora}${t.direto.cedo ? ', antes da hora' : ''}` }) : '', t.direto?.risco ? el('span', { className: 'risco', textContent: 'Com este atraso podes perder a ligação seguinte.' }) : '', el('details', {}, el('summary', { textContent: `${t.paragens.length - 1} ${t.paragens.length === 2 ? 'paragem' : 'paragens'}` }), el('ul', {}, ...t.paragens.slice(1).map((p) => el('li', { textContent: `${p.hora}  ${p.nome}` }))))));
    }));
    const play = el('button', { type: 'button', className: 'play', textContent: 'Ver o caminho', onclick: () => (tocar ? parar() : andar()) });
    return el('article', { className: 'opcao' }, cab, el('div', { className: 'dentro', hidden: true }, barra, el('p', { className: 'agora' }), play, passos));
  }
  const metros = (a, b) => Math.hypot((a[0] - b[0]) * 83830, (a[1] - b[1]) * 111195);
  const cartoes = () => [...document.querySelectorAll('.opcao')];
  function abrir(i) {
    parar();
    escolhida = opcoes[i];
    cartoes().forEach((c, k) => { c.classList.toggle('aberta', k === i); c.querySelector('.cab').setAttribute('aria-expanded', k === i); c.querySelector('.dentro').hidden = k !== i; });
    pintar();
    const ps = escolhida.trocos.flatMap((t) => t.pontos), lng = ps.map((p) => p[0]), lat = ps.map((p) => p[1]);
    enquadrar([Math.min(...lng), Math.min(...lat), Math.max(...lng), Math.max(...lat)]);
    aoTempo(0);
  }
  const pintar = () => mostrarFio(escolhida?.trocos.map((t) => ({ pontos: t.pontos, cor: t.tipo === 'bus' ? t.cor : PE(), tracejado: t.tipo === 'pe' })) ?? null);
  function aoTempo(f, seguir = false) {
    const o = escolhida, c = document.querySelector('.opcao.aberta');
    if (!o || !c) return;
    const s = o.ini + (o.fim - o.ini) * f, i = Math.max(0, o.trocos.findLastIndex((t) => s >= t.ini)), t = o.trocos[i], k = Math.min(1, (s - t.ini) / (t.fim - t.ini || 1)), alvo = k * t.acum.at(-1);
    let j = 1; while (j < t.acum.length - 1 && t.acum[j] < alvo) j++;
    const a = t.pontos[j - 1], b = t.pontos[j] ?? a, q = t.pontos.length > 1 ? Math.max(0, Math.min(1, (alvo - t.acum[j - 1]) / (t.acum[j] - t.acum[j - 1] || 1))) : 0, p = [0, 1, 2].map((z) => a[z] + (b[z] - a[z]) * q);
    const x = 5 + f * (LARG - 10), cur = c.querySelector('.cursor');
    cur.setAttribute('x1', x); cur.setAttribute('x2', x);
    c.querySelector('.barra').value = f * 1000;
    const espera = s > t.fim + 20 && o.trocos[i + 1];
    c.querySelector('.barra').setAttribute('aria-valuetext', hora(s));
    c.querySelector('.agora').textContent = `${hora(s)}  ${f >= 1 ? 'Chegaste' : espera ? `À espera do ${o.trocos[i + 1].nome ?? 'próximo'}` : t.tipo === 'pe' ? 'A pé' : `No ${t.nome}, para ${t.destino}`}`;
    camada()?.viajar(p, t.tipo === 'bus' ? t.cor : PE());
    onde = p;
    if (seguir) aMudar(p);
  }
  function parar() { cancelAnimationFrame(tocar); tocar = 0; const b = document.querySelector('.opcao.aberta .play'); if (b) b.textContent = 'Ver o caminho'; }
  function andar() {
    const c = document.querySelector('.opcao.aberta'), b = +c.querySelector('.barra').value / 1000, dura = calmo.matches ? 6000 : Math.min(26000, 9000 + escolhida.min * 260);
    let f = b >= 0.999 ? 0 : b, antes = performance.now(), quadro = 0;
    c.querySelector('.play').textContent = 'Parar';
    aMudar(onde, true);
    const passo = (t) => { f = Math.min(1, f + (t - antes) / dura); antes = t; if (!calmo.matches || quadro++ % 40 === 0 || f >= 1) aoTempo(f, true); if (f >= 1) return parar(); tocar = requestAnimationFrame(passo); };
    tocar = requestAnimationFrame(passo);
  }

  return {
    por, parar, repintar: () => escolhida && pintar(),
    // Um toque no mapa pode estar a escolher a partida ou a chegada
    tocou(p, nome) { if (!noMapa) return false; const k = !pontos.de ? 'de' : !pontos.para ? 'para' : ultimo; por(k, { nome: nome ?? 'Ponto no mapa', centro: p }); if (pontos.de && pontos.para) { escolherNoMapa(false); procurar(); } else escolherNoMapa(true); return true; },
    get aEscolher() { return noMapa; },
    ativo: (v) => { if (v) { marcar(); if (escolhida) { pintar(); aoTempo(+(document.querySelector('.opcao.aberta .barra')?.value ?? 0) / 1000); } } else { parar(); escolherNoMapa(false); marcas.forEach((m) => m.remove()); marcas = []; mostrarFio(null); camada()?.viajar(null); } },
  };
}
