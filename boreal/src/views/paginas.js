import { SITE } from '../config/site.js';
import { PONTOS } from '../data/pontos.js';
import { absolute } from '../seo/head.js';
import { dadosIniciais, esc, foto } from './html.js';

const FOTO = {
  cabana: 'Cabana de troncos com neve no telhado e janelas acesas', fogueira: 'Fogueira num círculo de pedras, com faíscas a subir', aurora: 'Aurora verde e roxa por cima das montanhas, com um telescópio à frente',
  pegadas: 'Linha de pegadas de raposa na neve', lago: 'Lago gelado com a aurora refletida no gelo', floresta: 'Abetos com neve nos ramos', noite: 'Céu cheio de estrelas por cima da cabana', lanternas: 'Lanternas acesas na margem do lago',
};
// O texto vai para o mundo em 3D tal como está nas páginas
export const dadosMundo = () => ({
  nome: SITE.nome, frase: SITE.frase, modos: SITE.modos, lista: SITE.lista,
  pontos: PONTOS.map(({ fontes, ...p }) => ({ ...p, fonte: fontes.length ? `Fontes: ${fontes.map((f) => f[0]).join(' e ')}` : '' })),
});

const entrarBotoes = `<div class="botoes"><button class="bt" type="button" data-entrar="andar">Entrar a pé</button><button class="bt bt--claro" type="button" data-entrar="voar">Voar como uma coruja</button></div>`;

export const inicio = ({ lanternas }) => `
    <section class="capa">
      <picture>
        <source media="(max-width: 640px)" srcset="/img/capa-alta-540.webp 540w, /img/capa-alta-900.webp 900w" sizes="100vw" width="900" height="1500">
        <img src="/img/capa-1280.webp" srcset="/img/capa-800.webp 800w, /img/capa-1280.webp 1280w, /img/capa-1920.webp 1920w" sizes="100vw" width="1920" height="1080" alt="Cabana acesa num vale com neve, à noite, com uma aurora verde e roxa no céu" fetchpriority="high">
      </picture>
      <div class="capa__texto">
        <h1>${SITE.nome}</h1>
        <p>${SITE.frase}. Anda pela neve, voa com a coruja e descobre o que se passa no céu e no gelo.</p>
        ${entrarBotoes}
        <p class="capa__nota" data-nota>Abre em 3D aqui mesmo. <a href="#vale">Prefiro ler em texto</a></p>
        <div class="barra-carga" data-carga hidden role="progressbar" aria-label="A abrir o vale" aria-valuemin="0" aria-valuemax="100"><i></i></div>
      </div>
    </section>

    <section class="vale" id="vale" aria-labelledby="t-vale">
      <h2 id="t-vale">O que há no vale</h2>
      <div class="vale__grelha">
        ${PONTOS.map((p, i) => `<article class="sitio${[2, 4, 6, 7].includes(i) ? ' sitio--largo' : ''}">
          ${foto(`pontos/${p.id}`, FOTO[p.id], { sizes: '(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 40vw' })}
          <div><h3><a href="/descobrir/${p.id}">${esc(p.titulo)}</a></h3><p class="sitio__sub">${esc(p.sub)}</p><p>${esc(p.texto[0])}</p><button type="button" class="ver" data-ponto="${p.id}">Ver no vale<span class="so-leitor">: ${esc(p.nome)}</span></button></div>
        </article>`).join('\n        ')}
      </div>
    </section>

    <section class="mover" id="mover" aria-labelledby="t-mover">
      <h2 id="t-mover">Como te moves</h2>
      <div class="mover__colunas">
        <table><caption>No computador</caption><tbody>
          <tr><th scope="row"><kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd></th><td>Andar, ou dirigir a coruja</td></tr>
          <tr><th scope="row">Rato ou <kbd>←</kbd> <kbd>→</kbd></th><td>Olhar à volta. Clica para prender o rato, <kbd>Esc</kbd> solta-o</td></tr>
          <tr><th scope="row"><kbd>Shift</kbd></th><td>Ir mais depressa</td></tr>
          <tr><th scope="row"><kbd>Espaço</kbd></th><td>Saltar, ou subir a voar</td></tr>
          <tr><th scope="row"><kbd>F</kbd></th><td>Levantar voo e pousar</td></tr>
          <tr><th scope="row"><kbd>E</kbd></th><td>Ver de perto o que está à tua frente</td></tr>
        </tbody></table>
        <table><caption>No telemóvel</caption><tbody>
          <tr><th scope="row">Manípulo à esquerda</th><td>Andar, ou dirigir a coruja</td></tr>
          <tr><th scope="row">Arrastar o dedo</th><td>Olhar à volta</td></tr>
          <tr><th scope="row">Saltar, Subir, Descer</th><td>Botões à direita</td></tr>
          <tr><th scope="row">Tocar numa etiqueta</th><td>Ir até lá</td></tr>
        </tbody></table>
        <div class="mover__texto"><p>Não queres andar? Abre o Caderno da noite dentro do vale e escolhe um sítio: a câmara leva-te até lá.</p><p>Quem pede menos movimento no sistema chega de imediato, sem viagem. A imagem ajusta-se à máquina, e podes escolher tu entre leve, média e alta.</p><p>O som começa desligado. Vale a pena ligá-lo no lago.</p></div>
      </div>
    </section>

    <section class="mensagens-zona" id="mensagens" aria-labelledby="t-msg">
      <div><h2 id="t-msg">Lanternas do lago</h2><p>Cada lanterna da margem guarda uma frase de quem passou. Estas são as últimas.</p><button type="button" class="bt bt--claro" data-ponto="lanternas">Acender a minha</button></div>
      <ul>${lanternas.slice(0, 6).map((l) => `<li><p>${esc(l.texto)}</p><small>${esc(l.nome)}</small></li>`).join('')}</ul>
    </section>
    ${mundoHtml()}`;

export const mundoHtml = () => `<div class="mundo" id="mundo" hidden><canvas aria-label="O vale em 3D. Usa a lista para ir a cada sítio." role="img"></canvas><div class="painel" id="painel"></div></div>
    ${dadosIniciais('dados-mundo', dadosMundo())}`;

export function descobrir(p) {
  const i = PONTOS.indexOf(p);
  const antes = PONTOS[(i + PONTOS.length - 1) % PONTOS.length];
  const depois = PONTOS[(i + 1) % PONTOS.length];
  return `
    <article class="ficha">
      ${foto(`pontos/${p.id}`, FOTO[p.id], { sizes: '(max-width: 900px) 100vw, 60vw', preguica: false })}
      <div class="ficha__texto">
        <nav class="migalhas" aria-label="Onde estás"><a href="/">Início</a><a href="/#vale">O vale</a></nav>
        <h1>${esc(p.titulo)}</h1><p class="ficha__sub">${esc(p.sub)}</p>
        ${p.texto.map((t) => `<p>${esc(t)}</p>`).join('')}
        ${p.factos.length ? `<dl>${p.factos.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>` : ''}
        <a class="bt" href="/?ver=${p.id}">Ver no vale em 3D</a>
        ${p.fontes.length ? `<p class="fontes">Fontes: ${p.fontes.map(([t, u]) => `<a href="${u}">${esc(t)}</a>`).join(', ')}</p>` : ''}
      </div>
    </article>
    <nav class="seguinte" aria-label="Outros sítios"><a href="/descobrir/${antes.id}"><small>Antes</small>${esc(antes.titulo)}</a><a href="/descobrir/${depois.id}"><small>A seguir</small>${esc(depois.titulo)}</a></nav>`;
}
export const fotoPonto = (p) => absolute(`/img/pontos/${p.id}-1280.webp`);

const MODELOS = [['Abeto', 'fir_sapling'], ['Lareira de pedra', 'stone_fire_pit'], ['Cepo', 'tree_stump_01'], ['Lanterna de madeira', 'wooden_lantern_01'], ['Machado', 'wooden_axe'], ['Neve', 'snow_02'], ['Rocha', 'rock_face'], ['Tábuas', 'weathered_planks']];
export const creditos = () => `
    <div class="folha">
      <h1>Créditos e fontes</h1>
      <p>O vale, a cabana, a coruja, o telescópio, o fogo, a neve e a aurora são feitos em código. O som também: não há gravações.</p>
      <h2>Modelos e texturas</h2>
      <p>Vêm da <a href="https://polyhaven.com">Poly Haven</a>, com licença <a href="https://polyhaven.com/license">CC0</a>, e foram reduzidos para abrirem depressa.</p>
      <ul class="simples">${MODELOS.map(([n, i]) => `<li><a href="https://polyhaven.com/a/${i}">${n}</a></li>`).join('')}</ul>
      <h2>De onde vêm os factos</h2>
      <ul class="simples">${PONTOS.filter((p) => p.fontes.length).map((p) => `<li>${esc(p.titulo)}: ${p.fontes.map(([t, u]) => `<a href="${u}">${esc(t)}</a>`).join(', ')}</li>`).join('')}</ul>
      <h2>Ferramentas</h2>
      <p>3D com <a href="https://threejs.org">three.js</a>, licença MIT. Letra <a href="https://rsms.me/inter/">Inter</a>, licença SIL Open Font.</p>
    </div>`;

export const privacidade = () => `
    <div class="folha">
      <h1>Privacidade</h1>
      <p>Podes ver tudo sem conta. Os sítios que já visitaste ficam guardados só neste aparelho.</p>
      <p>Se criares conta, guardamos o nome, o email, a palavra-passe cifrada, os sítios visitados e as tuas notas. Serve apenas para teres o caderno em mais do que um aparelho.</p>
      <p>Se deixares uma lanterna, o nome e a frase ficam públicos depois de aprovados.</p>
      <p>Este é um projeto de demonstração: os dados estão em memória e apagam-se quando o servidor reinicia. Há um único cookie, o da sessão, e não há estatísticas nem publicidade.</p>
    </div>`;

const campo = (nome, texto, tipo, extra = '') => `<label>${texto}<input name="${nome}" type="${tipo}" required ${extra}></label>`;
export const entrar = () => `
    <div class="folha folha--estreita">
      <h1>Entrar</h1><p>Para teres o teu caderno em qualquer aparelho.</p>
      <form class="form" data-form="login" novalidate>${campo('email', 'Email', 'email', 'autocomplete="email"')}${campo('password', 'Palavra-passe', 'password', 'autocomplete="current-password"')}<p class="erro" data-erro role="alert"></p><button class="bt" type="submit">Entrar</button></form>
      <p>Ainda não tens conta? <a href="/criar-conta">Criar uma</a></p>
    </div>`;
export const criarConta = () => `
    <div class="folha folha--estreita">
      <h1>Criar conta</h1><p>O caderno guarda os sítios que viste e as tuas notas.</p>
      <form class="form" data-form="registar" novalidate>${campo('name', 'Nome', 'text', 'autocomplete="given-name" maxlength="60"')}${campo('email', 'Email', 'email', 'autocomplete="email"')}${campo('password', 'Palavra-passe, com 10 ou mais letras', 'password', 'autocomplete="new-password" minlength="10"')}<input class="mel" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="erro" data-erro role="alert"></p><button class="bt" type="submit">Criar conta</button></form>
      <p>Já tens conta? <a href="/entrar">Entrar</a></p>
    </div>`;
export const caderno = () => `
    <div class="folha folha--larga" data-caderno>
      <div class="folha__topo"><h1>O meu caderno</h1><button class="bt bt--claro" type="button" data-sair>Sair</button></div>
      <p data-resumo role="status">A abrir o caderno…</p>
      <ul class="caderno" data-sitios></ul>
      <h2>Notas</h2>
      <form class="form form--linha" data-nota novalidate><label>Sítio<select name="pontoId">${PONTOS.map((p) => `<option value="${p.id}">${esc(p.nome)}</option>`).join('')}</select></label><label>Nota<textarea name="texto" rows="2" maxlength="400" required></textarea></label><p class="erro" data-erro role="alert"></p><button class="bt" type="submit">Guardar nota</button></form>
      <ul class="notas" data-notas></ul>
      ${dadosIniciais('sitios', PONTOS.map((p) => ({ id: p.id, nome: p.nome, sub: p.sub })))}
    </div>`;
export const guarda = () => `
    <div class="folha folha--larga" data-guarda>
      <div class="folha__topo"><h1>Guardar o lago</h1><button class="bt bt--claro" type="button" data-sair>Sair</button></div>
      <p data-resumo role="status">A buscar as lanternas…</p>
      <h2>Por aprovar</h2><ul class="notas" data-pendentes></ul>
      <h2>Acesas</h2><ul class="notas" data-acesas></ul>
    </div>`;
export const naoEncontrada = () => `
    <div class="folha folha--estreita"><h1>Perdeste o trilho</h1><p>Esta página não existe. As lanternas levam-te de volta à cabana.</p><a class="bt" href="/">Voltar ao vale</a></div>`;
