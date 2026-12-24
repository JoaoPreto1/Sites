import { SITE } from '../config/site.js';
import { ECRAS } from '../data/ecras.js';
import { PONTOS } from '../data/pontos.js';
import { SITES, site } from '../data/sites.js';
import { absolute } from '../seo/head.js';
import { dadosIniciais, esc, foto } from './html.js';

const FOTO = {
  computador: 'Portátil antigo em cima da secretária, com o mapa do Porto no ecrã', tabuleiro: 'Tabuleiro de xadrez visto de perto, com as peças do tamanho de estátuas', maquina: 'Máquina fotográfica antiga com a correia pousada na madeira', leitor: 'Leitor de cassetes ao lado de um pato de borracha',
  relogio: 'Relógio de pulso digital pousado na madeira', candeeiro: 'Candeeiro de braço vermelho por cima da mesa', enciclopedia: 'Fila de volumes de uma enciclopédia', bloco: 'Folha amarela pautada com uns óculos em cima',
};
// Onde cai cada objeto na fotografia tirada de cima, em percentagem
const LUGAR = { computador: [48, 33], tabuleiro: [22.5, 54], maquina: [77, 62], leitor: [70, 33], relogio: [54, 73], candeeiro: [90, 15], enciclopedia: [21, 10], bloco: [63, 52] };
export const capa = (slug, alt, sizes, preguica = true) => `<img src="/img/sites/${slug}-480.webp" srcset="/img/sites/${slug}-480.webp 480w, /img/sites/${slug}-960.webp 960w" sizes="${sizes}" width="960" height="600" alt="${esc(alt)}"${preguica ? ' loading="lazy" decoding="async"' : ''}>`;

export const dadosMundo = () => ({ nome: SITE.nome, frase: SITE.frase, modos: SITE.modos, lista: SITE.lista, conta: false, pontos: PONTOS, sites: SITES });

export const inicio = () => `
    <section class="capa">
      <div class="capa__texto">
        <h1>Os meus sites, em cima da mesa.</h1>
        <p>Encolhe até ao tamanho de uma formiga e anda entre eles. Ou voa como uma joaninha.</p>
        <div class="botoes"><button class="bt" type="button" data-entrar="andar">Entrar como formiga</button><button class="bt bt--claro" type="button" data-entrar="voar">Voar</button></div>
        <p class="capa__nota" data-nota>Abre em 3D aqui mesmo. <a href="#mesa">Ver sem entrar</a></p>
        <div class="barra-carga" data-carga hidden role="progressbar" aria-label="A pôr a mesa" aria-valuemin="0" aria-valuemax="100"><i></i></div>
      </div>
      <picture class="capa__foto">
        <source media="(max-width: 640px)" srcset="/img/capa-alta-540.webp 540w, /img/capa-alta-900.webp 900w" sizes="100vw" width="900" height="900">
        <img src="/img/capa-1280.webp" srcset="/img/capa-800.webp 800w, /img/capa-1280.webp 1280w, /img/capa-1920.webp 1920w" sizes="100vw" width="1920" height="1080" alt="Secretária vista ao nível do tampo: um portátil antigo, livros, um pato de borracha e uns óculos, enormes" fetchpriority="high">
      </picture>
    </section>

    <section class="mesa" id="mesa" aria-labelledby="t-mesa">
      <div class="mesa__topo"><h2 id="t-mesa">A mesa vista de cima</h2><p>Cada objeto é a porta de um projeto. Escolhe um.</p></div>
      <div class="cima">
        <img src="/img/cima-1280.webp" srcset="/img/cima-800.webp 800w, /img/cima-1280.webp 1280w, /img/cima-1920.webp 1920w" sizes="(max-width: 700px) 178vw, 94vw" width="1920" height="960" alt="A secretária fotografada de cima, com oito objetos assinalados" loading="lazy" decoding="async">
        <ul>${PONTOS.map((p) => `<li style="left:${LUGAR[p.id][0]}%;top:${LUGAR[p.id][1]}%"><a href="/descobrir/${p.id}"><b>${esc(p.nome)}</b><span>${esc(p.tipo)}</span></a></li>`).join('')}</ul>
      </div>
    </section>

    <section class="linhas" aria-label="Os projetos">
      ${PONTOS.filter((p) => p.site).map((p) => `<article class="linha">
        <a class="linha__fotos" href="/descobrir/${p.id}" tabindex="-1" aria-hidden="true">${foto(`pontos/${p.id}`, '', { sizes: '(max-width: 800px) 60vw, 34vw' })}${capa(p.site, '', '(max-width: 800px) 40vw, 22vw')}</a>
        <div><h3><a href="/descobrir/${p.id}">${esc(p.titulo)}</a></h3><p class="linha__sub">${esc(p.sub)}</p><p>${esc(p.texto[0])}</p><button type="button" class="ver" data-ponto="${p.id}">Ver na mesa<span class="so-leitor">: ${esc(p.nome)}</span></button></div>
      </article>`).join('\n      ')}
    </section>

    <section class="mover" id="mover" aria-labelledby="t-mover">
      <h2 id="t-mover">Como te moves</h2>
      <div class="mover__colunas">
        <table><caption>No computador</caption><tbody>
          <tr><th scope="row"><kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd></th><td>Andar, ou dirigir a joaninha</td></tr>
          <tr><th scope="row">Rato ou <kbd>←</kbd> <kbd>→</kbd></th><td>Olhar à volta. Clica para prender o rato, <kbd>Esc</kbd> solta-o</td></tr>
          <tr><th scope="row"><kbd>Espaço</kbd> e <kbd>Shift</kbd></th><td>Saltar e correr</td></tr>
          <tr><th scope="row"><kbd>F</kbd></th><td>Levantar voo e pousar</td></tr>
          <tr><th scope="row"><kbd>E</kbd> ou tocar no objeto</th><td>Ver de perto</td></tr>
        </tbody></table>
        <table><caption>No telemóvel</caption><tbody>
          <tr><th scope="row">Manípulo à esquerda</th><td>Andar, ou dirigir a joaninha</td></tr>
          <tr><th scope="row">Arrastar o dedo</th><td>Olhar à volta</td></tr>
          <tr><th scope="row">Saltar, Subir, Descer</th><td>Botões à direita</td></tr>
        </tbody></table>
        <div class="mover__texto"><p>As formigas trepam. Anda contra um livro, uma peça de xadrez ou o ecrã e não pares: sobes até ao topo.</p><p>Há migalhas na mesa. Passa por cima para as apanhares.</p></div>
      </div>
    </section>
    <div class="mundo" id="mundo" hidden><canvas aria-label="A secretária em 3D. Usa a lista para ir a cada objeto." role="img"></canvas><div class="painel" id="painel"></div></div>
    ${dadosIniciais('dados-mundo', dadosMundo())}`;

export function descobrir(p) {
  const i = PONTOS.indexOf(p);
  const antes = PONTOS[(i + PONTOS.length - 1) % PONTOS.length];
  const depois = PONTOS[(i + 1) % PONTOS.length];
  const s = p.site && site(p.site);
  return `
    <article class="ficha">
      <div class="ficha__fotos">${foto(`pontos/${p.id}`, FOTO[p.id], { sizes: '(max-width: 900px) 100vw, 58vw', preguica: false })}${s ? capa(p.site, `Página inicial do site ${s.nome}`, '(max-width: 900px) 60vw, 30vw', false) : ''}</div>
      <div class="ficha__texto">
        <nav class="migalhas" aria-label="Onde estás"><a href="/">Início</a><a href="/#mesa">A mesa</a></nav>
        <h1>${esc(p.titulo)}</h1><p class="ficha__sub">${esc(p.sub)}</p>
        ${p.texto.map((t) => `<p>${esc(t)}</p>`).join('')}
        ${p.factos.length ? `<dl>${p.factos.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>` : ''}
        <div class="botoes"><a class="bt" href="/?ver=${p.id}">Ver na mesa em 3D</a>${p.ligacao ? `<a class="bt bt--claro" href="${p.ligacao.url}">${esc(p.ligacao.texto)}</a>` : ''}</div>
      </div>
    </article>
    ${p.id === 'bloco' ? formBilhete() : ''}
    <nav class="seguinte" aria-label="Outros objetos"><a href="/descobrir/${antes.id}"><small>Antes</small>${esc(antes.nome)}</a><a href="/descobrir/${depois.id}"><small>A seguir</small>${esc(depois.nome)}</a></nav>`;
}
const campo = (nome, texto, tipo, extra = '') => `<label>${texto}<input name="${nome}" type="${tipo}" ${extra}></label>`;
const formBilhete = () => `<section class="folha folha--estreita"><h2>O bilhete</h2><form class="form" data-bilhete novalidate>${campo('nome', 'Nome', 'text', 'required maxlength="60" autocomplete="given-name"')}${campo('email', 'Email, se quiseres resposta', 'email', 'autocomplete="email"')}<label>Bilhete<textarea name="texto" rows="4" maxlength="600" required></textarea></label><input class="mel" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="erro" data-erro role="alert"></p><button class="bt" type="submit">Deixar o bilhete</button></form></section>`;

export const sites = () => `
    <div class="folha folha--larga">
      <h1>Todos os sites</h1><p>Do mais novo ao mais antigo. A maior parte é de negócios inventados.</p>
      <ul class="todos">${SITES.map((s, i) => `<li><a href="${s.url}">${capa(s.slug, '', '(max-width: 700px) 92vw, 30vw', i > 2)}<strong>${esc(s.nome)}</strong><span>${esc(s.frase)}</span><small>${s.quando}</small></a></li>`).join('')}</ul>
    </div>`;

const MODELOS = [['Portátil', 'classic_laptop'], ['Xadrez', 'chess_set'], ['Máquina fotográfica', 'Camera_01'], ['Candeeiro', 'desk_lamp_arm_01'], ['Enciclopédia', 'book_encyclopedia_set_01'], ['Relógio', 'digital_wrist_watch'], ['Leitor de cassetes', 'portable_cassette_player'], ['Lápis e copo', 'stationery_supplies'], ['Pato de borracha', 'rubber_duck_toy'], ['Planta', 'potted_plant_04'], ['Óculos', 'round_spectacles'], ['Fita métrica', 'measuring_tape_01'], ['Chávena', 'tea_set_01'], ['Blocos de notas', 'office_notepads'], ['Madeira', 'wood_table_worn'], ['Luz da sala', 'lebombo']];
export const creditos = () => `
    <div class="folha">
      <h1>Créditos</h1>
      <p>A disposição da mesa, a luz, a joaninha, a música da cassete e todos os sons foram feitos em código para este site.</p>
      <h2>Modelos, texturas e luz</h2>
      <p>Vêm da <a href="https://polyhaven.com">Poly Haven</a>, com licença <a href="https://polyhaven.com/license">CC0</a>, e foram reduzidos para abrirem depressa.</p>
      <ul class="simples simples--duas">${MODELOS.map(([n, i]) => `<li><a href="https://polyhaven.com/a/${i}">${n}</a></li>`).join('')}</ul>
      <h2>Ferramentas</h2>
      <p>3D com <a href="https://threejs.org">three.js</a>, licença MIT. Letras Playfair Display e Manrope, licença SIL Open Font.</p>
    </div>`;

export const privacidade = () => `
    <div class="folha">
      <h1>Privacidade</h1>
      <p>Não há contas para visitantes, estatísticas nem publicidade. Os objetos que já abriste ficam guardados só neste aparelho.</p>
      <p>Se deixares um bilhete, guardamos o nome, o texto e o email, se o escreveres. Só o dono da mesa os lê.</p>
      <p>Este é um projeto de demonstração: os dados estão em memória e apagam-se quando o servidor reinicia. O único cookie é o da sessão do dono.</p>
    </div>`;

export const entrar = () => `
    <div class="folha folha--estreita">
      <h1>Abrir a gaveta</h1><p>Só para o dono da mesa.</p>
      <form class="form" data-form="login" novalidate>${campo('email', 'Email', 'email', 'required autocomplete="email"')}${campo('password', 'Palavra-passe', 'password', 'required autocomplete="current-password"')}<p class="erro" data-erro role="alert"></p><button class="bt" type="submit">Entrar</button></form>
    </div>`;
export const gaveta = () => `
    <div class="folha folha--larga">
      <div class="folha__topo"><h1>A gaveta</h1><button class="bt bt--claro" type="button" data-sair>Sair</button></div>
      <p data-resumo role="status">A abrir a gaveta…</p>
      <h2>O site no ecrã do computador</h2>
      <div class="ecras" role="group" aria-label="Site no ecrã">${ECRAS.map((s) => `<button type="button" data-ecra="${s}" aria-pressed="false">${capa(s, '', '200px')}<span>${esc(site(s).nome)}</span></button>`).join('')}</div>
      <h2>Bilhetes</h2><ul class="bilhetes" data-bilhetes></ul>
    </div>`;
export const naoEncontrada = () => `
    <div class="folha folha--estreita"><h1>Caiu da mesa</h1><p>Esta página não existe, ou rolou para debaixo do móvel.</p><a class="bt" href="/">Voltar à mesa</a></div>`;
