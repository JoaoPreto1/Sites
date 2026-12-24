import { SITE } from '../config/site.js';
import { LUGARES, planta } from '../data/planta.js';
import { PONTOS } from '../data/pontos.js';
import { SALAS } from '../data/salas.js';
import { SITES, site } from '../data/sites.js';
import { dadosIniciais, esc, foto } from './html.js';

const FOTO = {
  galeria: 'Sala comprida com seis quadros na parede e o chão a refletir a luz', redonda: 'Sala redonda com quadros na parede em curva e um telhado aberto ao meio', cubo: 'Sala de vidro com três quadros e peças em cima de pedestais', terracos: 'Degraus ao ar livre com quadros dos dois lados',
  cais: 'Livro aberto num cais de madeira, com barcos de papel na água', pedras: 'Monte de pedras lisas à beira da água', arvore: 'Árvore dourada sozinha num ilhéu, com folhas a cair',
};
export const capa = (slug, alt, sizes, preguica = true) => `<img src="/img/sites/${slug}-480.webp" srcset="/img/sites/${slug}-480.webp 480w, /img/sites/${slug}-960.webp 960w" sizes="${sizes}" width="960" height="600" alt="${esc(alt)}"${preguica ? ' loading="lazy" decoding="async"' : ''}>`;
const salas = PONTOS.filter((p) => p.sala);
const resto = PONTOS.filter((p) => !p.sala);

export const dadosMundo = () => ({ nome: SITE.nome, frase: SITE.frase, modos: SITE.modos, lista: SITE.lista, conta: false, pontos: PONTOS, sites: SITES, salas: SALAS });

export const inicio = (paredes) => `
    <section class="capa">
      <picture class="capa__foto">
        <source media="(max-width: 700px)" srcset="/img/capa-alta-540.webp 540w, /img/capa-alta-900.webp 900w" sizes="100vw" width="900" height="760">
        <img src="/img/capa-1280.webp" srcset="/img/capa-800.webp 800w, /img/capa-1280.webp 1280w, /img/capa-1920.webp 1920w" sizes="66vw" width="1920" height="1320" alt="Pavilhão baixo de betão e vidro sobre um lago, ao fim da tarde, com um avião de papel a passar" fetchpriority="high">
      </picture>
      <div class="capa__texto">
        <h1>Uma galeria no meio de um lago</h1>
        <p>Tem os meus sites nas paredes. Anda pelas salas, ou vê tudo de cima num avião de papel.</p>
        <div class="botoes"><button class="bt" type="button" data-entrar="andar">Entrar a pé</button><button class="bt bt--claro" type="button" data-entrar="voar">Ir de avião</button></div>
        <p class="capa__nota" data-nota>Abre em 3D aqui mesmo. <a href="#planta">Ver sem entrar</a></p>
        <div class="barra-carga" data-carga hidden role="progressbar" aria-label="A abrir a galeria" aria-valuemin="0" aria-valuemax="100"><i></i></div>
      </div>
    </section>

    <section class="planta" id="planta" aria-labelledby="t-planta">
      <div class="planta__mapa">${planta()}<ul>${PONTOS.map((p) => `<li style="left:${(((LUGARES[p.id][0] + 92) / 184) * 100).toFixed(1)}%;top:${(((LUGARES[p.id][1] + 66) / 136) * 100).toFixed(1)}%"><a href="/descobrir/${p.id}">${esc(p.nome)}</a></li>`).join('')}</ul></div>
      <div class="planta__texto">
        <h2 id="t-planta">Planta</h2>
        <p>As salas ligam-se por passadiços de madeira. Entra-se pelo cais, a sul.</p>
        <ul class="fazer">${resto.map((p) => `<li><a href="/descobrir/${p.id}">${foto(`pontos/${p.id}`, '', { sizes: '130px' })}<span><b>${esc(p.titulo)}</b>${esc(p.sub)}</span></a></li>`).join('')}</ul>
      </div>
    </section>

    ${salas.map((p) => `<section class="sala" aria-labelledby="t-${p.id}">
      <div class="sala__topo"><h2 id="t-${p.id}"><a href="/descobrir/${p.id}">${esc(p.titulo)}</a></h2><p>${esc(p.sub)}</p><button type="button" class="ver" data-ponto="${p.id}">Entrar nesta sala<span class="so-leitor">: ${esc(p.nome)}</span></button></div>
      <ul class="fila" tabindex="0" aria-label="Quadros: ${esc(p.nome)}"><li class="fila__sala">${foto(`pontos/${p.id}`, FOTO[p.id], { sizes: '(max-width: 700px) 84vw, 520px' })}</li>${paredes[p.id].map((s) => quadro(site(s))).join('')}</ul>
    </section>`).join('\n    ')}

    <section class="mover" id="mover" aria-labelledby="t-mover">
      <h2 id="t-mover">Como te moves</h2>
      <div class="mover__colunas">
        <table><caption>No computador</caption><tbody>
          <tr><th scope="row"><kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd></th><td>Andar, ou dirigir o avião</td></tr>
          <tr><th scope="row">Rato ou <kbd>←</kbd> <kbd>→</kbd></th><td>Olhar à volta. Clica para prender o rato, <kbd>Esc</kbd> solta-o</td></tr>
          <tr><th scope="row"><kbd>Espaço</kbd> e <kbd>Shift</kbd></th><td>Saltar e correr</td></tr>
          <tr><th scope="row"><kbd>F</kbd></th><td>Levantar voo e pousar</td></tr>
          <tr><th scope="row"><kbd>E</kbd> ou tocar no quadro</th><td>Ver de perto</td></tr>
        </tbody></table>
        <table><caption>No telemóvel</caption><tbody>
          <tr><th scope="row">Manípulo à esquerda</th><td>Andar, ou dirigir o avião</td></tr>
          <tr><th scope="row">Arrastar o dedo</th><td>Olhar à volta</td></tr>
          <tr><th scope="row">Saltar, Subir, Descer</th><td>Botões à direita</td></tr>
        </tbody></table>
        <div class="mover__texto"><p>Toca na água para fazer ondas. Toca num barco de papel para ler o que alguém escreveu.</p><p>Na Galeria há um botão para fazer anoitecer. As salas acendem-se sozinhas.</p></div>
      </div>
    </section>
    <div class="mundo" id="mundo" hidden><canvas aria-label="A galeria em 3D. Usa a lista para ir a cada sala." role="img"></canvas><div class="painel" id="painel"></div></div>
    ${dadosIniciais('dados-mundo', dadosMundo())}`;

const quadro = (s) => `<li><a href="${s.url}">${capa(s.slug, '', '(max-width: 700px) 72vw, 340px')}<b>${esc(s.nome)}</b><span>${esc(s.frase)}</span></a></li>`;

export function descobrir(p, { paredes, mensagens }) {
  const i = PONTOS.indexOf(p);
  const antes = PONTOS[(i + PONTOS.length - 1) % PONTOS.length];
  const depois = PONTOS[(i + 1) % PONTOS.length];
  return `
    <article class="ficha">
      ${foto(`pontos/${p.id}`, FOTO[p.id], { sizes: '100vw', preguica: false })}
      <div class="ficha__texto">
        <nav class="migalhas" aria-label="Onde estás"><a href="/">Início</a><a href="/#planta">Planta</a></nav>
        <h1>${esc(p.titulo)}</h1><p class="ficha__sub">${esc(p.sub)}</p>
        ${p.texto.map((t) => `<p>${esc(t)}</p>`).join('')}
        <a class="bt" href="/?ver=${p.id}">Ir até lá em 3D</a>
      </div>
    </article>
    ${p.sala ? `<section class="folha folha--larga"><h2>Nas paredes</h2><ul class="todos">${paredes[p.id].map((s) => quadro(site(s))).join('')}</ul></section>` : ''}
    ${p.id === 'cais' ? `<section class="folha livro"><div><h2>Deixa a tua</h2><form class="form" data-livro novalidate>${campo('nome', 'Nome', 'text', 'required maxlength="40" autocomplete="given-name"')}<label>Mensagem<textarea name="texto" rows="3" maxlength="180" required></textarea></label><input class="mel" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="erro" data-erro role="alert"></p><button class="bt" type="submit">Largar o barco</button></form></div><div><h2>Já na água</h2><ul class="recados">${mensagens.map((m) => `<li><p>${esc(m.texto)}</p><small>${esc(m.nome)}</small></li>`).join('')}</ul></div></section>` : ''}
    <nav class="seguinte" aria-label="Outros sítios"><a href="/descobrir/${antes.id}"><small>Antes</small>${esc(antes.nome)}</a><a href="/descobrir/${depois.id}"><small>A seguir</small>${esc(depois.nome)}</a></nav>`;
}
const campo = (nome, texto, tipo, extra = '') => `<label>${texto}<input name="${nome}" type="${tipo}" ${extra}></label>`;

export const sites = () => `
    <div class="folha folha--larga">
      <h1>Todos os sites</h1><p>Do mais novo ao mais antigo. A maior parte é de negócios inventados.</p>
      <ul class="todos">${SITES.map((s) => quadro(s)).join('')}</ul>
    </div>`;

const MODELOS = [['Jacarandá', 'jacaranda_tree'], ['Abeto', 'fir_sapling'], ['Cadeira', 'mid_century_lounge_chair'], ['Vaso', 'ceramic_vase_01'], ['Betão', 'concrete_wall_008'], ['Reboco', 'white_plaster_02'], ['Soalho', 'plank_flooring_04'], ['Pedra', 'large_sandstone_blocks'], ['Madeira do teto', 'wood_plank_wall'], ['Erva', 'leafy_grass'], ['Folhas no chão', 'forest_ground_04'], ['Céu', 'qwantani_late_afternoon_puresky']];
export const creditos = () => `
    <div class="folha">
      <h1>Créditos</h1>
      <p>Os pavilhões, o lago, o avião, os barcos de papel e todos os sons foram feitos em código para este site. O sítio não existe.</p>
      <h2>Modelos, texturas e céu</h2>
      <p>Vêm da <a href="https://polyhaven.com">Poly Haven</a>, com licença <a href="https://polyhaven.com/license">CC0</a>, e foram reduzidos para abrirem depressa.</p>
      <ul class="simples simples--duas">${MODELOS.map(([n, i]) => `<li><a href="https://polyhaven.com/a/${i}">${n}</a></li>`).join('')}</ul>
      <h2>Ferramentas</h2>
      <p>3D com <a href="https://threejs.org">three.js</a>, licença MIT. Letras Newsreader e Schibsted Grotesk, licença SIL Open Font.</p>
    </div>`;

export const privacidade = () => `
    <div class="folha">
      <h1>Privacidade</h1>
      <p>Não há contas para visitantes, estatísticas nem publicidade. As salas que já viste ficam guardadas só neste aparelho.</p>
      <p>Se deixares uma mensagem no livro, guardamos o nome e o texto. Depois de aprovada, fica visível para toda a gente.</p>
      <p>Este é um projeto de demonstração: os dados estão em memória e apagam-se quando o servidor reinicia. O único cookie é o da sessão do dono.</p>
    </div>`;

export const entrar = () => `
    <div class="folha folha--estreita">
      <h1>Abrir o atelier</h1><p>Só para o dono da galeria.</p>
      <form class="form" data-form="login" novalidate>${campo('email', 'Email', 'email', 'required autocomplete="email"')}${campo('password', 'Palavra-passe', 'password', 'required autocomplete="current-password"')}<p class="erro" data-erro role="alert"></p><button class="bt" type="submit">Entrar</button></form>
    </div>`;
export const atelier = () => `
    <div class="folha folha--larga">
      <div class="folha__topo"><h1>Atelier</h1><button class="bt bt--claro" type="button" data-sair>Sair</button></div>
      <p data-resumo role="status">A abrir o atelier…</p>
      <h2>Livro de visitas</h2><ul class="recados recados--atelier" data-mensagens></ul>
      <h2>Ordem nas paredes</h2><p>Muda a ordem e a galeria em 3D muda também.</p>
      <div data-paredes></div>
    </div>
    ${dadosIniciais('dados-atelier', { salas: Object.fromEntries(salas.map((p) => [p.id, p.nome])), nomes: Object.fromEntries(SITES.map((s) => [s.slug, s.nome])) })}`;
export const naoEncontrada = () => `
    <div class="folha folha--estreita"><h1>Aqui só há água</h1><p>Esta página não existe, ou o passadiço ainda não chega cá.</p><a class="bt" href="/">Voltar à margem</a></div>`;
