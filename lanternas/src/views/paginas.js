import { esc } from './layout.js';
import { NIVEIS } from '../services/curriculo.js';
import { FRASES } from '../conteudo/frases.js';
import { GRAMATICA } from '../conteudo/gramatica.js';
import { DIFERENCAS, OUVIR_TRES, VARIANTES } from '../conteudo/sotaques.js';
import { RADICAIS } from '../conteudo/radicais.js';
import { CHENGYU } from '../conteudo/chengyu.js';

const ICON = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
};
export const ouvir = (texto, voz = 'zh-CN', rotulo = 'Ouvir') => `<button class="ic-btn ouvir" type="button" data-falar="${esc(texto)}" data-voz="${voz}" aria-label="${esc(rotulo)}: ${esc(texto)}">${ICON.play}</button>`;
export const repetir = (texto) => `<button class="ic-btn repetir" type="button" data-repetir="${esc(texto)}" aria-label="Repetir em voz alta: ${esc(texto)}">${ICON.mic}</button>`;
const cab = (k, t, lead = '') => `<header class="cab"><p class="k">${k}</p><h1>${t}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}</header>`;

export const inicio = () => `<section class="ceu" aria-label="As cinco lanternas">
  <canvas class="ceu__canvas" aria-hidden="true"></canvas>
  <div class="ceu__texto">
    <p class="k">Chinês em português de Portugal</p>
    <h1>Acende uma lanterna <i>de cada vez.</i></h1>
  </div>
  <ol class="ceu__niveis">${NIVEIS.map((n) => `<li><a href="/niveis#${n.id}" data-nivel="${n.id}"><span class="zh">${n.zh}</span><b>${n.nome}</b><small data-progresso-nivel="${n.id}">—</small></a></li>`).join('')}</ol>
</section>
<section class="faixa">
  <div class="hoje" data-hoje><p class="k">A tua lição de hoje</p><p class="muted">A carregar…</p></div>
  <dl class="numeros" data-numeros></dl>
</section>
<section class="bloco">
  <h2 class="t2">Tudo o que precisas para aprender</h2>
  <div class="grelha-ferramentas">
    <a class="ferr" href="/pinyin"><span class="zh">声</span><b>Pinyin e tons</b><small>O abecedário, os 4 tons, o ditado e o espelho de voz.</small></a>
    <a class="ferr" href="/escrever"><span class="zh">写</span><b>Escrever</b><small>Traça qualquer carácter; o site corrige cada traço.</small></a>
    <a class="ferr" href="/estudo"><span class="zh">习</span><b>Sala de estudo</b><small>Linhas de caderno com a mesma palavra para imitar.</small></a>
    <a class="ferr" href="/dicionario"><span class="zh">典</span><b>Dicionário</b><small>125 mil entradas, peças, origem e frases reais.</small></a>
    <a class="ferr" href="/frases"><span class="zh">说</span><b>Frases</b><small>Restaurante, compras, transportes, saúde e provérbios.</small></a>
    <a class="ferr" href="/gramatica"><span class="zh">法</span><b>Gramática</b><small>As regras explicadas em português, com exemplos.</small></a>
    <a class="ferr" href="/sotaques"><span class="zh">音</span><b>Sotaques</b><small>Pequim, Taiwan, o sul e o cantonês de Macau.</small></a>
    <a class="ferr" href="/radicais"><span class="zh">部</span><b>Radicais e peças</b><small>Monta caracteres como blocos.</small></a>
    <a class="ferr" href="/revisao"><span class="zh">复</span><b>Revisão</b><small>As palavras certas no dia certo.</small></a>
  </div>
</section>`;

export const niveis = (feitas) => {
  // o ano a abrir: o primeiro que ainda tem lições por fazer
  const todosAnos = NIVEIS.flatMap((n) => n.anos);
  const anoAtual = todosAnos.find((a) => a.licoes.some((l) => !feitas[l.id]))?.id;
  const pct = (ids) => (ids.length ? Math.round((ids.filter((id) => feitas[id]).length / ids.length) * 100) : 0);
  return `${cab('O programa', 'Da primária <i>à universidade</i>', 'A primária foi escrita à mão, como no 1.º ciclo: sons, tons, traços, números e as primeiras peças. Daí para a frente, cada ano segue um nível do HSK, o exame oficial de chinês, em lições de 12 palavras.')}
<nav class="niveis-nav" aria-label="Níveis">${NIVEIS.map((n) => `<a href="#${n.id}"><span class="zh">${n.zh}</span>${n.nome}</a>`).join('')}</nav>
${NIVEIS.map((n) => {
  const ids = n.anos.flatMap((a) => a.licoes.map((l) => l.id));
  const feitasN = ids.filter((id) => feitas[id]).length;
  return `<section class="nivel" id="${n.id}" aria-labelledby="t-${n.id}">
  <header class="nivel__cab">
    <span class="zh nivel__zh" aria-hidden="true">${n.zh}</span>
    <div class="nivel__tx"><h2 id="t-${n.id}">${n.nome}</h2><p>${n.descricao}</p></div>
    <div class="nivel__prog"><b>${feitasN}<small> / ${ids.length}</small></b><span>lições feitas</span><div class="barra" role="progressbar" aria-label="Progresso em ${n.nome}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct(ids)}"><i style="width:${pct(ids)}%"></i></div></div>
  </header>
  ${n.anos
    .map((a) => {
      const idsA = a.licoes.map((l) => l.id);
      const feitasA = idsA.filter((id) => feitas[id]).length;
      return `<details class="ano"${a.id === anoAtual ? ' open' : ''}>
    <summary><span class="ano__t">${a.titulo}</span><span class="ano__n">${feitasA} / ${a.licoes.length}</span><span class="ano__barra" aria-hidden="true"><i style="width:${pct(idsA)}%"></i></span></summary>
    <ol class="licoes">${a.licoes
      .map((l, i) => {
        const f = feitas[l.id];
        return `<li><a class="licao-chip${f ? ' feita' : ''}" href="/licao/${l.id}"><span class="num" aria-hidden="true">${f ? '✓' : i + 1}</span><span class="tx"><b>${esc(l.titulo)}</b><small class="${n.id === 'primaria' ? '' : 'zh'}">${esc(l.resumo)}</small></span>${f ? `<span class="nota">${f.nota}%</span>` : ''}</a></li>`;
      })
      .join('')}</ol></details>`;
    })
    .join('')}
</section>`;
}).join('')}`;
};

export const licao = () => `<section class="licao" data-licao>
  <p class="muted">A preparar a lição…</p>
</section>`;

export const pinyin = () => `${cab('O som do chinês', 'Pinyin <i>e os quatro tons</i>', 'Toca em qualquer sílaba para a ouvir. Depois faz o ditado de tons e usa o espelho de voz para ver a curva da tua própria voz.')}
<nav class="separadores" aria-label="Nesta página"><a href="#tabela">Tabela do pinyin</a><a href="#tons">Os quatro tons</a><a href="#ditado">Ditado de tons</a><a href="#espelho">Espelho de voz</a><a href="#dificeis">Sons difíceis</a></nav>
<section class="bloco" id="tabela"><h2 class="t2">Tabela do pinyin</h2><p class="muted">Iniciais em linha, finais em coluna. Escolhe o tom e toca numa sílaba.</p>
  <div class="tom-escolha" role="group" aria-label="Tom">${[1, 2, 3, 4].map((t) => `<button type="button" data-tom="${t}"${t === 1 ? ' class="on"' : ''}>${t}.º tom</button>`).join('')}</div>
  <div class="tabela-pinyin" data-tabela></div>
</section>
<section class="bloco" id="tons"><h2 class="t2">Os quatro tons</h2><div class="tons" data-tons></div></section>
<section class="bloco" id="ditado"><h2 class="t2">Ditado de tons</h2><p class="muted">Ouve a palavra e diz qual é o tom. Começa com sílabas soltas e depois passa a palavras de duas sílabas.</p><div class="ditado" data-ditado></div></section>
<section class="bloco" id="espelho"><h2 class="t2">Espelho de voz</h2><p class="muted">Diz a sílaba ao microfone: a tua voz desenha a curva por cima da curva certa.</p><div class="espelho" data-espelho></div></section>
<section class="bloco" id="dificeis"><h2 class="t2">Sons difíceis para quem fala português</h2><div class="pares" data-pares></div></section>`;

export const escrever = () => `${cab('Escrever', 'Traça <i>com a mão</i>', 'Escolhe um carácter, vê a ordem dos traços e depois escreve-o tu: o site corrige cada traço e mostra a dica quando te enganas.')}
<section class="bloco escrever" data-escrever>
  <form class="procura-c" data-procura-c><label class="sr" for="c-escrever">Carácter</label><input id="c-escrever" name="c" maxlength="1" value="永" autocomplete="off"><button class="btn" type="submit">Escrever</button></form>
  <div class="escrever__area"><div class="quadro" data-quadro></div><div class="escrever__info" data-info-c></div></div>
  <div class="sugestoes" data-sugestoes></div>
</section>`;

export const dicionario = (q) => `${cab('Dicionário', 'Procura <i>qualquer palavra</i>', '125 mil entradas do CC-CEDICT. Escreve em chinês, em pinyin (com ou sem tons) ou em português e inglês.')}
<section class="bloco">
  <form class="procura" data-dic-form role="search"><label class="sr" for="q">Procurar</label><input id="q" name="q" value="${esc(q ?? '')}" placeholder="好, hao, ni hao, bom, good…" autocomplete="off"><button class="btn" type="submit">Procurar</button></form>
  <div class="dic" data-dic><div class="dic__lista" data-lista></div><article class="dic__ficha" data-ficha></article></div>
</section>`;

export const frases = () => `${cab('Frases', 'Frases <i>para o dia a dia</i>', 'Ouve, repete ao microfone e vê se acertaste. Em baixo, os provérbios de quatro caracteres que todos os chineses conhecem.')}
<nav class="separadores" aria-label="Situações">${FRASES.map((g) => `<a href="#${g.id}">${g.titulo}</a>`).join('')}<a href="#proverbios">Provérbios</a></nav>
${FRASES.map(
  (g) => `<section class="bloco" id="${g.id}"><h2 class="t2">${g.titulo}</h2><ul class="frases">${g.frases
    .map(([zh, py, pt]) => `<li><div class="f__zh zh">${zh}</div><div class="f__py">${esc(py)}</div><div class="f__pt">${esc(pt)}</div><div class="f__acoes">${ouvir(zh)}${repetir(zh)}</div></li>`)
    .join('')}</ul></section>`,
).join('')}
<section class="bloco" id="proverbios"><h2 class="t2">Provérbios (成语)</h2><ul class="frases">${CHENGYU.map(([zh, py, letra, sentido]) => `<li><div class="f__zh zh">${zh}</div><div class="f__py">${esc(py)}</div><div class="f__pt"><b>${esc(sentido)}</b><br><small>À letra: ${esc(letra)}</small></div><div class="f__acoes">${ouvir(zh)}${repetir(zh)}</div></li>`).join('')}</ul></section>`;

export const gramatica = () => `${cab('Gramática', 'As regras, <i>sem complicar</i>', 'Do mais simples ao mais avançado. O chinês não tem conjugações nem plurais: quase tudo depende da ordem das palavras e de algumas partículas.')}
<nav class="separadores" aria-label="Regras">${GRAMATICA.map((g) => `<a href="#${g.id}">${g.titulo}</a>`).join('')}</nav>
${GRAMATICA.map(
  (g) => `<section class="bloco regra" id="${g.id}"><p class="k">${g.nivel}</p><h2 class="t2">${g.titulo}</h2><p>${esc(g.texto)}</p><ul class="frases">${g.exemplos
    .map(([zh, py, pt]) => `<li><div class="f__zh zh">${zh}</div><div class="f__py">${esc(py)}</div><div class="f__pt">${esc(pt)}</div><div class="f__acoes">${ouvir(zh)}</div></li>`)
    .join('')}</ul></section>`,
).join('')}`;

export const sotaques = () => `${cab('Sotaques', 'O mesmo chinês, <i>muitas vozes</i>', 'O site ensina o mandarim padrão, mas vais ouvir outros: o de Taiwan, o do sul da China e o cantonês de Hong Kong e Macau. Ouve a mesma frase nas três vozes do teu browser.')}
<section class="bloco"><h2 class="t2">A mesma frase, três vozes</h2><ul class="tres">${OUVIR_TRES.map(([zh, pt]) => `<li><div><div class="f__zh zh">${zh}</div><div class="f__pt">${pt}</div></div><div class="vozes">${ouvir(zh, 'zh-CN', 'Pequim')}<small>Pequim</small>${ouvir(zh, 'zh-TW', 'Taiwan')}<small>Taiwan</small>${ouvir(zh, 'zh-HK', 'Cantonês')}<small>Cantonês</small></div></li>`).join('')}</ul><p class="muted" data-vozes-info></p></section>
${VARIANTES.map((v) => `<section class="bloco variante" id="${v.id}"><p class="k zh">${v.zh}</p><h2 class="t2">${v.nome}</h2>${v.texto.map((t) => `<p>${esc(t)}</p>`).join('')}</section>`).join('')}
<section class="bloco"><h2 class="t2">Palavras que mudam</h2><table class="tabela"><thead><tr><th>Significado</th><th>Pequim</th><th></th><th>Taiwan</th><th></th></tr></thead><tbody>${DIFERENCAS.map(([pt, [a, pa], [b, pb]]) => `<tr><td>${pt}</td><td><span class="zh">${a}</span> ${pa}</td><td>${ouvir(a, 'zh-CN')}</td><td><span class="zh">${b}</span> ${pb}</td><td>${ouvir(b, 'zh-TW')}</td></tr>`).join('')}</tbody></table></section>`;

export const radicais = () => `${cab('Radicais e peças', 'Os caracteres <i>são blocos</i>', 'Cada carácter complexo junta peças simples. Toca numa peça para veres os caracteres que a usam; em baixo, monta caracteres a partir das peças.')}
<section class="bloco"><h2 class="t2">Montar caracteres</h2><div class="montar" data-montar></div></section>
<section class="bloco"><h2 class="t2">Os radicais mais úteis</h2><ul class="radicais">${RADICAIS.map(([r, py, pt, ex]) => `<li><span class="zh r">${r}</span><div><b>${pt}</b><small>${py}</small><div class="zh ex">${ex.split(' ').map((c) => `<a href="/dicionario?q=${encodeURIComponent(c)}">${c}</a>`).join('')}</div></div></li>`).join('')}</ul></section>`;

export const revisao = () => `${cab('Revisão', 'As palavras certas <i>no dia certo</i>', 'Cada palavra que aprendes entra numa caixa. Se acertas, volta daqui a mais dias (1, 2, 4, 8…); se falhas, volta amanhã.')}
<section class="rev-resumo" data-rev-resumo></section>
<div class="tom-escolha rev-modos" role="group" aria-label="Modo de revisão"><button type="button" class="on" data-modo="cartoes">Cartões</button><button type="button" data-modo="escolha">Escolha múltipla</button></div>
<section class="bloco"><div class="revisao" data-revisao><p class="muted">A carregar…</p></div></section>`;

export const hoje = () => {
  const data = new Intl.DateTimeFormat('pt-PT', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
  return `${cab(`Aula de hoje · ${data}`, 'Um passo <i>por dia</i>', 'A aula de hoje junta tudo: rever o que já sabes, uma lição nova, escrever e um teste curto. Cumpre a meta e a lanterna do dia acende-se no calendário.')}
<section class="hoje-topo" data-meta><p class="muted">A carregar a meta…</p></section>
<section class="bloco"><h2 class="t2">O plano de hoje</h2><ol class="plano" data-plano></ol></section>
<section class="bloco palco-bloco" id="palco" hidden><div class="palco" data-palco tabindex="-1"></div></section>
<section class="bloco dia-extra" data-extra></section>
<section class="bloco"><h2 class="t2">As últimas 12 semanas</h2><div class="calendario" data-calendario></div><p class="muted cal-legenda"><span class="c0"></span> sem estudo <span class="c1"></span> estudaste <span class="c2"></span> meta cumprida</p></section>`;
};

export const testes = () => `${cab('Testes', 'Põe-te <i>à prova</i>', 'Testes rápidos com as palavras que já aprendeste, testes de cada ano, simulados do HSK e um teste de nível para saberes onde estás. Usa as teclas 1 a 4 para responder.')}
<section class="bloco palco-bloco" id="palco" hidden><div class="palco" data-palco tabindex="-1"></div></section>
<section class="bloco"><div class="testes-grelha">
  <article class="t-cartao"><span class="zh">快</span><h2>Teste rápido</h2><p>10 perguntas com as palavras que já aprendeste: significado, som, escrita e pinyin.</p><button class="btn" type="button" data-teste="rapido">Começar</button></article>
  <article class="t-cartao"><span class="zh">听</span><h2>Treino de ouvido</h2><p>12 palavras só ouvidas. Escolhe o carácter certo.</p><button class="btn" type="button" data-teste="ouvido">Começar</button></article>
  <article class="t-cartao"><span class="zh">级</span><h2>Teste de nível</h2><p>Sobe do HSK 1 ao 6 com 5 perguntas por nível e pára quando custar. Diz-te por onde começar.</p><button class="btn" type="button" data-teste="nivel">Começar</button></article>
</div></section>
<section class="bloco"><h2 class="t2">Simulados do HSK</h2><p class="muted">20 perguntas ao acaso com o vocabulário oficial de cada nível.</p><div class="hsk-botoes">${[1, 2, 3, 4, 5, 6].map((n) => `<button type="button" data-teste="hsk" data-id="${n}"><b>HSK ${n}</b><small>${['150', '300', '600', '1200', '2500', '5000'][n - 1]} palavras no antigo exame</small></button>`).join('')}</div></section>
<section class="bloco"><h2 class="t2">Testes de cada ano</h2><p class="muted">15 perguntas com as palavras de todas as lições do ano.</p><div class="anos-testes" data-anos></div></section>
<section class="bloco"><h2 class="t2">Os teus resultados</h2><div data-historico><p class="muted">A carregar…</p></div></section>`;

export const app = () => `${cab('App no telemóvel', 'Sem <i>computador</i>', 'Prepara aqui a app para funcionar sozinha no telemóvel: os dados, as páginas e o teu progresso ficam guardados no próprio telemóvel. Faz-se uma vez, com o cabo ligado ao computador.')}
<section class="bloco app-estado" data-app-estado><p class="muted">A ver o estado da app…</p></section>
<section class="bloco" data-app-acoes hidden>
  <h2 class="t2">Passar o progresso</h2>
  <p class="muted">Com o cabo ligado e o computador a correr o Lanternas, podes levar o progresso de um lado para o outro. O lado que recebe fica igual ao outro.</p>
  <div class="app-botoes">
    <button class="btn" type="button" data-app="enviar">Telemóvel → computador</button>
    <button class="btn sec" type="button" data-app="trazer">Computador → telemóvel</button>
    <button class="btn sec" type="button" data-app="atualizar">Atualizar os dados</button>
  </div>
</section>
<section class="bloco"><h2 class="t2">Cópia de segurança</h2><p class="muted">Guarda o progresso num ficheiro, ou repõe-no a partir de um ficheiro guardado antes.</p>
  <div class="app-botoes"><button class="btn sec" type="button" data-app="exportar">Guardar num ficheiro</button><label class="btn sec">Repor de um ficheiro<input type="file" accept="application/json,.json" data-app-ficheiro class="sr"></label></div>
</section>
<p class="app-msg" data-app-msg role="status" aria-live="polite"></p>`;

export const estudo = () => `${cab('Sala de estudo', 'Linhas de <i>caderno</i>', 'Como no caderno da escola chinesa: uma linha por carácter, com o modelo no início, quadros para copiar por cima e o resto para escreveres de memória.')}
<section class="bloco estudo">
  <form class="estudo__form" data-estudo-form>
    <label for="estudo-p">Palavra ou carácter</label>
    <div class="estudo__campos"><input id="estudo-p" name="p" maxlength="4" autocomplete="off" placeholder="学习" lang="zh">
      <label class="sr" for="estudo-linhas">Linhas por carácter</label>
      <select id="estudo-linhas" name="linhas"><option value="1">1 linha</option><option value="2" selected>2 linhas</option><option value="3">3 linhas</option></select>
      <button class="btn" type="submit">Abrir no caderno</button></div>
  </form>
  <div class="sugestoes" data-estudo-sugestoes></div>
</section>
<section class="bloco" data-estudo-folha-bloco hidden>
  <div class="estudo__topo"><div data-estudo-palavra></div><p class="estudo__conta" data-estudo-conta aria-live="polite"></p></div>
  <div class="folha" data-estudo-folha></div>
  <div class="cartao__acoes"><button class="btn sec" type="button" data-estudo-mais>Mais uma linha</button><button class="btn sec" type="button" data-estudo-limpar>Apagar e recomeçar</button></div>
</section>`;
