import { CONDICAO, DIAS_CURTOS, ESFORCO, FOCO, IDADE, LIMITACOES, MINUTOS, OBJETIVOS, SAUDE } from '../../config/site.js';
import { CATALOGO, MATERIAL } from '../../data/catalogo.js';
import { EQUIPMENT } from '../../services/wger.import.js';
import { esc, licenca, pageHead, wgerImg } from '../html.js';

// Cartões de sincronização: o que dá e o que não dá a partir de um site (página inicial e /sincronizar)
export const SYNC = [
  ['ok', 'Funciona', 'App no telemóvel', 'Instala-se pelo QR ou pelo link, sem loja de apps. O plano e o diário ficam no telemóvel e funcionam sem rede.', ['PWA', 'offline']],
  ['ok', 'Funciona', 'Calendário e relógio', 'Os treinos vão para o Google Calendar ou para o Calendário do iPhone, com aviso 10 minutos antes. O aviso aparece no relógio ligado ao telemóvel.', ['.ics', 'subscrição']],
  ['meio', 'Com ficheiros', 'Exportar e importar', 'Guarda o plano e o diário num ficheiro e abre-o noutro aparelho, ou leva as séries para uma folha de cálculo.', ['.json', '.csv']],
  ['nao', 'Não dá na web', 'Apple Saúde e Google Fit', 'O Apple Saúde só fala com apps nativas do iPhone. A API do Google Fit deixa de funcionar no fim de 2026 e a que a substitui (Health Connect) só existe dentro de apps Android.', []],
];

export const syncCards = (cls = '') => `<div class="sync${cls}">${SYNC.map(([t, estado, titulo, texto, chips]) => `<article class="sync__c sync__c--${t}"><p class="sync__st">${t === 'ok' ? '●' : t === 'meio' ? '◐' : '✕'} ${estado}</p><h3>${titulo}</h3><p>${texto}</p>${chips.length ? `<p class="chips">${chips.map((c) => `<span>${c}</span>`).join('')}</p>` : ''}</article>`).join('')}</div>`;

const qrBox = (qr, cls = '') => `<div class="qr${cls}"><div class="qr__img" role="img" aria-label="Código QR para abrir o Pulso no telemóvel">${qr}</div><div><p class="qr__t">Abre no telemóvel</p><p class="qr__s">Aponta a câmara e escolhe <b>Instalar</b> ou <b>Adicionar ao ecrã principal</b>.</p></div></div>`;

// ---------- início ----------

export function inicio({ qr, destaques }) {
  return `<section class="hero">
  <div class="hero__tx">
    <p class="k k--lima"><span class="ponto" aria-hidden="true"></span>Plano guardado neste aparelho</p>
    <h1>O plano vai <b>contigo</b>, mesmo sem rede.</h1>
    <p class="hero__lead">Diz-nos o teu peso, como estás de forma, o que te dói e o que tens em casa. Fazemos um plano à medida que segues no telemóvel, série a série, e que aparece no calendário e no relógio.</p>
    <p class="hero__bts"><a class="bt bt--lima" href="/criar">Criar o meu plano</a><a class="bt bt--fio" href="/exercicios">Ver exercícios</a></p>
    ${qrBox(qr, ' qr--hero')}
  </div>
  <div class="hero__3d" aria-hidden="true"><canvas id="aparelhos" width="760" height="720"></canvas><div class="hero__est"></div>
    <p class="pilula pilula--a"><span class="ponto"></span>Pronto sem rede · 6 semanas</p>
    <p class="pilula pilula--b"><span class="ponto ponto--vi"></span>Qua 18:30 · no calendário</p>
  </div>
</section>

<section class="passos" aria-labelledby="passos-t">
  <h2 id="passos-t" class="sec-t">Três passos, <b>um plano teu</b></h2>
  <ol class="passos__l">
    <li><span class="passos__n">01</span><h3>Dizes como estás</h3><p>Peso, condição física, o esforço que queres, limitações (joelhos, ombros, costas, pulsos, sem saltos), o material da casa e o objetivo.</p>
      <p class="mini mini--chips"><span class="on">Joelho sensível</span><span class="on">Mochila</span><span>Halteres</span><span class="on">3 dias</span></p></li>
    <li><span class="passos__n">02</span><h3>Ajustas o que quiseres</h3><p>Troca um exercício por outro com o material que tens, muda o treino de dia, sobe ou baixa séries e repetições.</p>
      <p class="mini mini--troca"><span>Remada com halter</span><span aria-hidden="true">⇄</span><span class="on">Remada com mochila</span></p></li>
    <li><span class="passos__n">03</span><h3>Segues e vês a evolução</h3><p>Anotas as repetições de cada série, o esforço sentido de 1 a 10 e como correu o dia. O progresso aparece semana a semana.</p>
      <p class="mini mini--rpe">${Array.from({ length: 10 }, (_, i) => `<span class="${i < 6 ? 'f' : i === 6 ? 'on' : ''}">${i + 1}</span>`).join('')}</p></li>
  </ol>
</section>

<section class="dest" aria-labelledby="dest-t">
  <div class="sec-cab"><h2 id="dest-t" class="sec-t">Exercícios da <b>wger.de</b></h2><p>Imagens, vídeos e músculos de uma base de dados aberta, feita por voluntários. Cada um com o nome do autor e a licença.</p><a class="bt bt--fio" href="/exercicios">Ver todos</a></div>
  <ul class="cartoes">${destaques.map(cartao).join('')}</ul>
</section>

<section class="sec-sync" aria-labelledby="sync-t">
  <h2 id="sync-t" class="sec-t">Sincronizar, <b>sem promessas falsas</b></h2>
  <p class="sec-sub">O que dá mesmo para fazer a partir de um site, e o que não dá.</p>
  ${syncCards()}
  <p class="sec-mais"><a href="/sincronizar">Como pôr no telemóvel e no relógio →</a></p>
</section>

<section class="fim">
  <h2>Vinte minutos, <b>na sala</b>.</h2>
  <p>Sem ginásio e sem material obrigatório. Começa com o que tens.</p>
  <a class="bt bt--lima" href="/criar">Criar o meu plano</a>
</section>`;
}

// ---------- exercícios ----------

export const cartao = (e) => `<li class="cartao"><a href="/exercicios/${e.id}">
  ${wgerImg(e.imagem, '')}
  <span class="cartao__tx"><span class="cartao__n">${esc(e.nome)}</span><span class="cartao__m">${esc(e.musculos.slice(0, 3).join(' · ') || e.categoria)}</span></span>
  <span class="cartao__tags">${e.noPlano ? '<span class="tag tag--lima">nos planos</span>' : ''}${e.video ? '<span class="tag">vídeo</span>' : ''}${e.lang === 'en' && !e.noPlano ? '<span class="tag" title="Nome original em inglês">EN</span>' : ''}</span>
</a></li>`;

function opcoes(lista, atual, todos) {
  return `<option value="">${todos}</option>${lista.map(([v, l]) => `<option value="${esc(v)}"${String(v) === String(atual ?? '') ? ' selected' : ''}>${esc(l)}</option>`).join('')}`;
}

export function exercicios({ resultado, filtros, musculos, categorias, status }) {
  const qs = (p) => {
    const u = new URLSearchParams(Object.entries({ ...filtros, pagina: p }).filter(([, v]) => v !== undefined && v !== '' && v !== false));
    return `/exercicios?${u}`;
  };
  return `${pageHead({ kicker: `${status.total} exercícios para fazer em casa`, title: 'Exercícios', lead: `Da base de dados aberta da <a href="https://wger.de" rel="noopener" target="_blank">wger.de</a>, só com o que se faz em casa: peso do corpo, tapete, cadeira, halteres, elástico, kettlebell. Os que usamos nos planos aparecem primeiro, com nome em português de Portugal.` })}
<section class="lista">
  <form class="filtros" method="get" action="/exercicios" role="search">
    <label class="campo campo--q"><span>Procurar</span><input type="search" name="q" value="${esc(filtros.q ?? '')}" placeholder="agachamento, prancha…" maxlength="60"></label>
    <label class="campo"><span>Material</span><select name="material">${opcoes(Object.entries(EQUIPMENT), filtros.material, 'Qualquer')}</select></label>
    <label class="campo"><span>Músculo</span><select name="musculo">${opcoes(musculos.map((m) => [m, m]), filtros.musculo, 'Todos')}</select></label>
    <label class="campo"><span>Zona</span><select name="categoria">${opcoes(categorias.map((m) => [m, m]), filtros.categoria, 'Todas')}</select></label>
    <label class="caixa"><input type="checkbox" name="imagem" value="true"${filtros.imagem ? ' checked' : ''}><span>Só com imagem</span></label>
    <button class="bt bt--lima" type="submit">Filtrar</button>
  </form>
  <p class="lista__n" role="status">${resultado.total === 1 ? '1 exercício' : `${resultado.total} exercícios`}${resultado.paginas > 1 ? ` · página ${resultado.pagina} de ${resultado.paginas}` : ''}</p>
  ${resultado.itens.length ? `<ul class="cartoes cartoes--lista">${resultado.itens.map(cartao).join('')}</ul>` : '<p class="vazio">Nenhum exercício com estes filtros. <a href="/exercicios">Limpar filtros</a></p>'}
  ${
    resultado.paginas > 1
      ? `<nav class="paginas" aria-label="Páginas">${resultado.pagina > 1 ? `<a class="bt bt--fio" href="${esc(qs(resultado.pagina - 1))}" rel="prev">← Anterior</a>` : '<span></span>'}<span>${resultado.pagina} / ${resultado.paginas}</span>${resultado.pagina < resultado.paginas ? `<a class="bt bt--fio" href="${esc(qs(resultado.pagina + 1))}" rel="next">Seguinte →</a>` : '<span></span>'}</nav>`
      : ''
  }
  <p class="fonte">Dados da API pública da wger.de, atualizados a ${new Date(status.fetchedAt).toLocaleDateString('pt-PT', { day: 'numeric', month: 'long', year: 'numeric' })}. Cada exercício tem a licença e o autor na sua página.</p>
</section>`;
}

export function exercicio({ e, nome, nosso, parecidos }) {
  const img = e.images[0];
  return `${pageHead({ kicker: [e.category, ...(nosso ? ['nos planos do Pulso'] : [])].filter(Boolean).join(' · '), title: esc(nome), lead: nosso ? esc(nosso.dica) : '', crumbs: [['Exercícios', '/exercicios'], [nome]] })}
<article class="ex">
  <div class="ex__media">
    ${img ? wgerImg(img.id, `Ilustração de ${nome}`, { eager: true, sizes: '(max-width: 700px) 100vw, 640px', cls: 'ex-img ex-img--grande' }) : wgerImg(null)}
    ${e.images.length > 1 ? `<div class="ex__mais">${e.images.slice(1).map((i) => wgerImg(i.id, `${nome}, outra posição`, { sizes: '160px' })).join('')}</div>` : ''}
    ${e.videos[0] ? `<figure class="ex__video"><video controls preload="none" playsinline width="${e.videos[0].width}" height="${e.videos[0].height}"${img ? ` poster="/img/wger/${img.id}-640.webp"` : ''}><source src="${esc(e.videos[0].url)}" type="video/mp4">O teu navegador não mostra vídeo. <a href="${esc(e.videos[0].url)}">Abrir o vídeo</a>.</video><figcaption>Vídeo (${e.videos[0].duration} s) da wger.de · ${licenca(e.videos[0].license)}</figcaption></figure>` : ''}
  </div>
  <div class="ex__tx">
    ${nome !== e.name ? `<p class="ex__orig">Na wger: <i>${esc(e.name)}</i></p>` : ''}
    <h2 class="k">Como fazer</h2>
    ${e.steps.length ? `<ol class="ex__passos">${e.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>${e.stepsLang === 'en' ? '<p class="nota">Descrição da comunidade wger, ainda só em inglês.</p>' : '<p class="nota">Descrição da comunidade wger (pode estar em português do Brasil).</p>'}` : '<p class="nota">A wger ainda não tem descrição para este exercício.</p>'}
    <h2 class="k">Músculos</h2>
    <p class="chips chips--m">${e.muscles.map((m) => `<span class="on">${esc(m)}</span>`).join('')}${e.musclesSecondary.map((m) => `<span>${esc(m)}</span>`).join('') || (e.muscles.length ? '' : '<span>Não indicado</span>')}</p>
    <h2 class="k">Material</h2>
    <p class="chips">${e.equipment.map((m) => `<span>${esc(EQUIPMENT[m] ?? m)}</span>`).join('')}</p>
    ${nosso ? `<p class="ex__cta"><a class="bt bt--lima" href="/criar">Criar um plano com este exercício</a></p>` : ''}
    <section class="credito" aria-label="Créditos">
      <h2 class="k">Créditos</h2>
      <p>Texto: ${licenca(e.license)}${img ? `<br>Imagem: ${licenca(img.license)}` : ''}${e.videos[0] ? `<br>Vídeo: ${licenca(e.videos[0].license)}` : ''}</p>
      <p><a href="${esc(e.url)}" rel="noopener" target="_blank">Ver na wger.de</a>. A imagem foi reduzida e posta em fundo branco (4:3).</p>
    </section>
  </div>
</article>
${parecidos.length ? `<section class="dest dest--p"><h2 class="sec-t">Parecidos</h2><ul class="cartoes">${parecidos.map(cartao).join('')}</ul></section>` : ''}`;
}

// ---------- criar plano ----------

const radios = (name, obj, atual, desc = (v) => v.texto) =>
  Object.entries(obj)
    .map(([k, v]) => `<label class="opc"><input type="radio" name="${name}" value="${k}"${k === atual ? ' checked' : ''} required><span class="opc__t">${esc(v.nome)}</span>${desc(v) ? `<span class="opc__s">${esc(desc(v))}</span>` : ''}</label>`)
    .join('');

const chips = (name, obj, marcados = [], nome = (v) => v) =>
  Object.entries(obj)
    .map(([k, v]) => `<label class="chip"><input type="checkbox" name="${name}" value="${k}"${marcados.includes(k) ? ' checked' : ''}><span>${esc(nome(v))}</span></label>`)
    .join('');

// Uma pergunta do formulário: número, título e explicação à esquerda, respostas à direita
const pergunta = (n, id, titulo, ajuda, corpo, opcional = false) => `<section class="pg" aria-labelledby="pg-${id}">
      <header class="pg__cab"><span class="pg__n" aria-hidden="true">${n}</span><h2 id="pg-${id}">${titulo}${opcional ? ' <i>opcional</i>' : ''}</h2><p>${ajuda}</p></header>
      <div class="pg__c">${corpo}</div>
    </section>`;

export function criar() {
  const material = Object.entries(MATERIAL).filter(([k]) => k !== 'corpo');
  const cautela = Object.entries(SAUDE).filter(([, v]) => v.cautela);
  const outras = Object.entries(SAUDE).filter(([, v]) => !v.cautela);
  const saude = (lista) => lista.map(([k, v]) => `<label class="sim"><input type="checkbox" name="saude" value="${k}"><span>${esc(v.nome)}</span></label>`).join('');
  return `${pageHead({ kicker: 'Leva três minutos', title: 'Criar o meu plano', lead: 'Quanto mais souber de ti, mais seguro fica o plano. Vês tudo antes de criar conta.' })}
<div class="criar">
 <div class="criar__g">
  <form class="perfil" id="perfil" novalidate>
    <p class="erro-caixa" role="alert" tabindex="-1" hidden data-erros></p>
    ${pergunta(
      1,
      'ti',
      'Sobre ti',
      'A idade e o peso servem para tirar saltos quando pesam nas articulações e, a partir dos 65, juntar equilíbrio. Não fazemos contas de calorias.',
      `<div class="linha linha--3">
        <label class="campo"><span>Idade</span><input name="idade" type="number" inputmode="numeric" min="${IDADE.min}" max="${IDADE.max}" required value="35"><small class="campo__erro" data-error="idade"></small></label>
        <label class="campo"><span>Peso (kg)</span><input name="peso" type="number" inputmode="decimal" min="30" max="250" step="0.5" required value="70"><small class="campo__erro" data-error="peso"></small></label>
        <label class="campo"><span>Altura (cm) <i>opcional</i></span><input name="altura" type="number" inputmode="numeric" min="120" max="230"><small class="campo__erro" data-error="altura"></small></label>
      </div>`,
    )}
    ${pergunta(2, 'objetivo', 'O que queres', 'Muda o tipo de exercícios, as séries, as repetições e os descansos.', `<fieldset class="grupo"><legend class="sr">Objetivo</legend><div class="opcs opcs--3">${radios('objetivo', OBJETIVOS, 'massa')}</div></fieldset>`)}
    ${pergunta(
      3,
      'saude',
      'Saúde',
      'Perguntas inspiradas no questionário PAR-Q+. Não é um diagnóstico: serve para o plano não te pôr em risco. Marca só o que se aplica.',
      `<fieldset class="grupo"><legend class="grupo__t">Alguma destas se aplica a ti?</legend>
        <div class="sims">${saude(cautela)}</div>
        <div class="sims">${saude(outras)}</div></fieldset>
      <p class="aviso-saude" data-aviso-saude hidden><b>Fala com o teu médico antes de começares.</b> Fazemos na mesma um plano leve e sem saltos, para lhe mostrares.</p>`,
    )}
    ${pergunta(
      4,
      'forma',
      'Forma e esforço',
      'Quem está a começar faz versões mais fáceis. Na primeira semana há sempre uma série a menos.',
      `<fieldset class="grupo"><legend class="grupo__t">Como estás de forma</legend><div class="opcs">${radios('condicao', CONDICAO, 'algum')}</div></fieldset>
      <fieldset class="grupo"><legend class="grupo__t">Que esforço queres</legend><div class="opcs">${radios('esforco', ESFORCO, 'moderado')}</div></fieldset>`,
    )}
    ${pergunta(5, 'foco', 'Dar mais atenção a', 'Até 3 zonas. Entram primeiro em todos os treinos.', `<fieldset class="grupo"><legend class="sr">Zonas a dar mais atenção, até 3</legend><div class="chips" data-max="3">${chips('foco', FOCO, [], (v) => v.nome)}</div></fieldset>`, true)}
    ${pergunta(6, 'limitacoes', 'Limitações', 'Com uma limitação ficam só as versões suaves dos exercícios que a põem à prova. Com uma lesão, fala primeiro com um médico ou fisioterapeuta.', `<fieldset class="grupo"><legend class="sr">Limitações</legend><div class="chips">${chips('limitacoes', LIMITACOES)}</div></fieldset>`, true)}
    ${pergunta(7, 'material', 'O que tens em casa', 'Sem nada marcado, o plano usa só o corpo, uma parede e uma cadeira.', `<fieldset class="grupo"><legend class="sr">Material</legend><div class="chips">${chips('material', Object.fromEntries(material), ['cadeira', 'parede', 'tapete'])}</div></fieldset>`)}
    ${pergunta(
      8,
      'quando',
      'Quando treinas',
      'Para quem começa, 2 a 3 dias por semana chegam. A OMS recomenda força pelo menos 2 dias por semana.',
      `<fieldset class="grupo"><legend class="grupo__t">Dias da semana</legend><div class="dias">${DIAS_CURTOS.slice(1).map((d, i) => `<label class="dia"><input type="checkbox" name="dias" value="${i + 1}"${[1, 3, 5].includes(i + 1) ? ' checked' : ''}><span>${d}</span></label>`).join('')}</div>
      <small class="campo__erro" data-error="dias"></small></fieldset>
      <div class="linha linha--3">
        <label class="campo"><span>Minutos por treino</span><select name="minutos">${MINUTOS.map((m) => `<option value="${m}"${m === 30 ? ' selected' : ''}>${m} min</option>`).join('')}</select></label>
        <label class="campo"><span>Duração do plano</span><select name="semanas"><option value="4">4 semanas</option><option value="6">6 semanas</option><option value="8" selected>8 semanas</option></select></label>
        <label class="campo"><span>Hora do aviso</span><input name="hora" type="time" value="18:30" required></label>
      </div>`,
    )}
  </form>
  <aside class="resumo" aria-labelledby="resumo-t">
    <h2 id="resumo-t" class="k">O teu plano</h2>
    <p class="resumo__obj" data-r-obj>Ganhar massa muscular</p>
    <dl class="resumo__l"><div><dt>Treinos</dt><dd data-r-treinos>3 por semana · 30 min</dd></div><div><dt>Dias</dt><dd data-r-dias>Seg, Qua, Sex</dd></div><div><dt>Duração</dt><dd data-r-sem>8 semanas</dd></div></dl>
    <ul class="resumo__av" data-r-avisos></ul>
    <button class="bt bt--lima bt--g" type="submit" form="perfil">Ver o meu plano</button>
    <p class="nota">Podes mudar tudo depois de guardar.</p>
  </aside>
 </div>
  <section class="previa" id="previa" aria-live="polite" hidden></section>
  <noscript><p class="vazio">O gerador de planos precisa de JavaScript ligado.</p></noscript>
</div>`;
}

// ---------- sincronizar ----------

export const FAQ_SYNC = [
  ['Preciso de instalar alguma app da loja?', 'Não. O Pulso instala-se a partir do navegador (é uma PWA): no Android, no Chrome, aparece o botão Instalar; no iPhone, no Safari, escolhe Partilhar e depois Adicionar ao ecrã principal.'],
  ['Funciona sem internet?', 'Sim, depois de abrires o plano uma vez com rede. O treino de hoje, o plano e o diário ficam guardados no telemóvel. Os treinos que registares sem rede são enviados quando a ligação voltar.'],
  ['Como chega o treino ao relógio?', 'Pelo calendário. Subscreves o link do teu plano no Google Calendar ou no Calendário do iPhone, e o aviso 10 minutos antes de cada treino aparece no relógio ligado ao telemóvel (Wear OS, Apple Watch, Galaxy Watch e outros que mostrem as notificações do calendário).'],
  ['Porque não liga ao Apple Saúde ou ao Google Fit?', 'O Apple Saúde (HealthKit) só aceita apps nativas do iPhone, não sites. A API do Google Fit deixa de funcionar no fim de 2026, e o Health Connect, que a substitui, só existe dentro de apps Android instaladas. Por isso usamos ficheiros e o calendário, que funcionam em qualquer lado.'],
  ['Posso levar os dados para outro telemóvel?', 'Sim. Exporta um ficheiro .json com o plano e o diário e importa-o no outro aparelho, ou entra com a mesma conta. Também há uma folha .csv para abrires no Excel ou no Google Sheets.'],
];

export function sincronizar({ qr }) {
  return `${pageHead({ kicker: 'Telemóvel, relógio e ficheiros', title: 'Leva o plano <b>contigo</b>', lead: 'O que dá mesmo para fazer a partir de um site, passo a passo, e o que não dá (e porquê).', crumbs: [['Telemóvel e relógio']] })}
<section class="sinc">
  <h2 class="sr">Resumo: o que funciona e o que não dá</h2>
  ${syncCards(' sync--larga')}

  <div class="sinc__g">
    <article class="sinc__b" id="instalar">
      <h2>1. Instalar no telemóvel</h2>
      ${qrBox(qr)}
      <ol class="passos-n"><li><b>Android (Chrome):</b> abre o link e toca em <b>Instalar app</b>, ou no menu ⋮ → <b>Instalar aplicação</b>.</li><li><b>iPhone (Safari):</b> toca em <b>Partilhar</b> → <b>Adicionar ao ecrã principal</b>.</li><li>Abre o plano uma vez com rede. A partir daí funciona sem ela.</li></ol>
      <p><button class="bt bt--lima" type="button" data-instalar hidden>Instalar neste aparelho</button> <button class="bt bt--fio" type="button" data-partilhar hidden>Enviar o link</button></p>
    </article>
    <article class="sinc__b" id="calendario">
      <h2>2. Calendário e relógio</h2>
      <p>Cada treino fica no calendário à hora que escolheste, com a lista de exercícios e um aviso 10 minutos antes. O aviso aparece no relógio ligado ao telemóvel.</p>
      <div data-cal><p class="nota">Entra na tua conta para veres o teu link de calendário. <a href="/entrar?next=/sincronizar%23calendario">Entrar</a></p></div>
      <ul class="passos-n"><li><b>Google Calendar:</b> no computador, Outros calendários → + → <b>A partir do URL</b>, e cola o link.</li><li><b>iPhone:</b> toca em <b>Subscrever no iPhone</b> e confirma.</li><li>Mudaste o plano? O calendário subscrito atualiza sozinho (o Google pode demorar umas horas).</li></ul>
    </article>
    <article class="sinc__b" id="ficheiros">
      <h2>3. Ficheiros</h2>
      <p>Para mudar de telemóvel, guardar uma cópia ou analisar os treinos numa folha de cálculo.</p>
      <div class="sinc__bts" data-ficheiros>
        <a class="bt bt--fio" href="/entrar?next=/sincronizar%23ficheiros">Entrar para exportar</a>
      </div>
      <form class="importar" data-importar hidden><label class="campo"><span>Importar um ficheiro .json do Pulso</span><input type="file" name="ficheiro" accept="application/json,.json"></label><p class="nota">Importar substitui o plano ativo por este. O plano atual fica guardado na conta.</p></form>
    </article>
    <article class="sinc__b" id="cinta">
      <h2>4. Cinta cardíaca <i class="tag">experimental</i></h2>
      <p>No Chrome do Android e do computador, o treino de hoje pode ler o ritmo cardíaco de uma cinta Bluetooth (o serviço normal de ritmo cardíaco). Também funciona com relógios que o emitem para fora, como alguns Garmin e Polar em modo de difusão.</p>
      <p class="nota">Não funciona no iPhone (o Safari não tem Web Bluetooth) nem com o Apple Watch. Não guardamos o ritmo: só o mostramos durante o treino.</p>
      <p class="sinc__bt-st" data-bt-suporte></p>
    </article>
  </div>

  <section class="faq" aria-labelledby="faq-t">
    <h2 id="faq-t" class="sec-t">Perguntas</h2>
    ${FAQ_SYNC.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
  </section>
</section>`;
}

// ---------- créditos ----------

export function creditos({ lista, status }) {
  return `${pageHead({ kicker: 'Quem fez o quê', title: 'Créditos e licenças', lead: 'O Pulso é um projeto de demonstração. Os exercícios, as imagens e os vídeos vêm da <a href="https://wger.de" rel="noopener" target="_blank">wger.de</a>, uma base de dados aberta feita por voluntários. Cada entrada tem a sua licença e o seu autor, que listamos aqui.', crumbs: [['Créditos']] })}
<section class="cred">
  <div class="cred__txt">
    <p><b>Como usamos os dados.</b> Vamos buscar os exercícios à API pública da wger (<code>/api/v2/exerciseinfo/</code>), guardamos uma cópia e atualizamo-la todas as semanas. Última cópia: ${new Date(status.fetchedAt).toLocaleDateString('pt-PT', { day: 'numeric', month: 'long', year: 'numeric' })}, com ${status.total} exercícios para casa.</p>
    <p><b>Alterações.</b> As imagens foram reduzidas e postas num fundo branco 4:3. Os passos aparecem como a wger os tem. Os nomes em português de Portugal e as dicas dos exercícios usados nos planos são nossos. Conteúdo em CC BY-SA: a nossa adaptação segue a mesma licença.</p>
    <p><b>Resto do site.</b> Fontes Sora e IBM Plex Mono (SIL Open Font License). Gráficos 3D com three.js (licença MIT). Pessoas, contas e treinos de exemplo são inventados.</p>
  </div>
  <div class="tabela-rolo" tabindex="0" role="region" aria-label="Lista de créditos">
  <table class="tabela">
    <caption>${lista.length} exercícios com imagem ou vídeo</caption>
    <thead><tr><th scope="col">Exercício</th><th scope="col">Texto</th><th scope="col">Imagens</th><th scope="col">Vídeo</th></tr></thead>
    <tbody>${lista
      .map(
        (c) =>
          `<tr><th scope="row"><a href="/exercicios/${c.id}">${esc(c.nome)}</a></th><td>${licenca(c.texto)}</td><td>${c.imagens.map(licenca).join('<br>') || '—'}</td><td>${c.videos.map(licenca).join('<br>') || '—'}</td></tr>`,
      )
      .join('')}</tbody>
  </table>
  </div>
</section>`;
}

export const usadosComImagem = (W) =>
  CATALOGO.map((c) => W.wgerById(c.wger))
    .filter((e) => e?.images.length)
    .filter((e, i, a) => a.findIndex((x) => x.id === e.id) === i);
