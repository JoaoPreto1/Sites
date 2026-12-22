import { QUOTAS, SITE } from '../../config/site.js';

const campo = (id, rotulo, atributos, erro) => `<label for="${id}">${rotulo}</label><input id="${id}" ${atributos}><p class="erro" data-error="${erro}"></p>`;

export const naoEncontrada = () => `<section class="pag"><h1 class="titulo">Lance impossível</h1><p class="intro">Esta página não existe, ou mudou de casa.</p><p><a class="bt" href="/">Voltar ao início</a></p></section>`;

export const entrar = () => `<section class="pag porta">
  <div><h1 class="titulo">Entrar</h1><p class="intro">Para ver a tua próxima partida, escrever resultados e guardar jogos.</p>
  <div class="demo"><h2>Contas de demonstração</h2><p>Carrega numa para entrar logo.</p><button class="bt bt--fio" type="button" data-demo="ines@roque.exemplo">Inês, joga o torneio</button><button class="bt bt--fio" type="button" data-demo="ivo@roque.exemplo">Ivo, tem um resultado por confirmar</button><button class="bt bt--fio" type="button" data-demo="direcao@roque.exemplo">Helena, direção</button></div></div>
  <form class="dados" id="form-entrar" novalidate>
    ${campo('e-email', 'Email', 'name="email" type="email" autocomplete="username" required', 'email')}
    ${campo('e-pass', 'Palavra-passe', 'name="password" type="password" autocomplete="current-password" required', 'password')}
    <p class="form__erro" role="alert" hidden></p>
    <button class="bt" type="submit">Entrar</button>
    <p>Ainda não és do clube? <a class="lk" href="/socio">Fazer-me sócio</a></p>
  </form>
</section>`;

export const socio = (quota) => `<section class="pag porta">
  <div><h1 class="titulo">Fazer-me sócio</h1><p class="intro">Cria a conta agora e paga a primeira quota ao balcão, na noite em que vieres. Começas com 1200 de Elo.</p></div>
  <form class="dados" id="form-registar" novalidate>
    <fieldset class="escolher"><legend>Quota</legend>${Object.entries(QUOTAS).map(([id, q]) => `<label><input type="radio" name="quota" value="${id}"${id === quota ? ' checked' : ''}><span><strong>${q.nome}, ${q.preco} € por mês</strong>${q.texto}</span></label>`).join('')}</fieldset>
    ${campo('r-nome', 'Nome', 'name="name" autocomplete="name" maxlength="80" required', 'name')}
    ${campo('r-email', 'Email', 'name="email" type="email" autocomplete="email" required', 'email')}
    ${campo('r-pass', 'Palavra-passe', 'name="password" type="password" autocomplete="new-password" aria-describedby="r-dica" required', 'password')}
    <p class="dica" id="r-dica">Pelo menos 10 caracteres.</p>
    <input class="sr" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="form__erro" role="alert" hidden></p>
    <button class="bt" type="submit">Fazer-me sócio</button>
    <p>Já tens conta? <a class="lk" href="/entrar">Entrar</a></p>
  </form>
</section>`;

export const privacidade = () => `<section class="pag texto">
  <h1 class="titulo">Privacidade</h1>
  <h2>O que guardamos</h2><p>De quem reserva uma mesa: nome, email, noite e mesa. De quem é sócio: nome, email, quota, Elo, resultados e partidas.</p>
  <h2>O que se vê no site</h2><p>O nome, o Elo e os resultados dos torneios são públicos, como em qualquer clube. O email nunca aparece. Na página das mesas só se vê se cada mesa está livre ou ocupada.</p>
  <h2>Cookies</h2><p>Usamos um só cookie, para manter a sessão de quem entra na conta. Não há publicidade nem estatísticas de visitas.</p>
  <h2>Demonstração</h2><p>O Roque é um projeto fictício. Os dados ficam na memória do servidor e apagam-se quando ele reinicia. As dúvidas vão para ${SITE.email}, que também é inventado.</p>
</section>`;

export const conta = () => `<section class="pag app" data-app aria-busy="true"><h1 class="titulo" data-ola>A minha conta</h1><div data-conteudo><p class="intro">A abrir a tua conta.</p></div></section>`;
export const direcao = () => `<section class="pag app" data-app aria-busy="true"><h1 class="titulo">Direção</h1><div data-conteudo><p class="intro">A abrir o painel.</p></div></section>`;

export const novaPartida = () => `<section class="pag nova">
  <h1 class="titulo">Nova partida</h1>
  <p class="intro">Joga os lances no tabuleiro, ou cola-os na caixa. O site confirma cada um e avisa se algum não for possível.</p>
  <div class="nova__g">
    <div><div class="tabuleiro" data-tab></div><div class="botoes"><button class="bt bt--fio" type="button" data-desfazer>Desfazer</button><button class="bt bt--fio" type="button" data-virar>Virar o tabuleiro</button></div></div>
    <form class="dados" id="form-partida" novalidate>
      <label for="n-lances">Lances</label><textarea id="n-lances" name="lances" rows="7" spellcheck="false" placeholder="1. e4 e5 2. Cf3 Cc6"></textarea><p class="erro" data-error="lances"></p><p class="dica" data-leitura role="status"></p>
      ${campo('n-titulo', 'Título', 'name="titulo" maxlength="80" required', 'titulo')}
      ${campo('n-brancas', 'Brancas', 'name="brancas" maxlength="80" required', 'brancas')}
      ${campo('n-pretas', 'Pretas', 'name="pretas" maxlength="80" required', 'pretas')}
      <fieldset class="tres"><legend>Resultado</legend>${[['1-0', 'Brancas'], ['½-½', 'Empate'], ['0-1', 'Pretas']].map(([v, t]) => `<label><input type="radio" name="resultado" value="${v}"><span>${t}</span></label>`).join('')}</fieldset><p class="erro" data-error="resultado"></p>
      <label for="n-resumo">O que aconteceu (opcional)</label><textarea id="n-resumo" name="resumo" rows="3" maxlength="300"></textarea><p class="erro" data-error="resumo"></p>
      <p class="form__erro" role="alert" hidden></p>
      <button class="bt" type="submit">Guardar partida</button>
    </form>
  </div>
</section>`;
