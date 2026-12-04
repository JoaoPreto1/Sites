import { DIAS, DOR, SENSACAO } from '../../config/site.js';
import { esc, pageHead } from '../html.js';

// As páginas da app chegam com o esqueleto e o JavaScript enche-as com os dados da conta
// (ou com a cópia guardada no telemóvel, quando não há rede)
const carregar = (texto) => `<div class="carrega" data-carrega><span class="carrega__p" aria-hidden="true"></span><p>${texto}</p></div>`;

export const hoje = () => `<section class="hoje" data-hoje>
  <header class="hoje__cab">
    <p class="k" data-h-data>Treino de hoje</p>
    <h1 data-h-titulo>Treino de hoje</h1>
    <p class="hoje__meta" data-h-meta></p>
    <p class="offline-aviso" data-offline hidden>Sem rede: estás a ver a cópia guardada neste aparelho. O que registares é enviado quando a ligação voltar.</p>
  </header>
  ${carregar('A abrir o treino…')}
  <div class="hoje__corpo" data-h-corpo hidden></div>
  <aside class="hoje__lado" data-h-lado hidden>
    <section class="painel-c">
      <h2 class="k">Como correu</h2>
      <fieldset class="rpe"><legend>Esforço sentido (1 = nada, 10 = máximo)</legend><div class="rpe__g">${Array.from({ length: 10 }, (_, i) => `<label><input type="radio" name="esforco" value="${i + 1}"><span>${i + 1}</span></label>`).join('')}</div></fieldset>
      <fieldset class="sens"><legend>O dia</legend><div class="sens__g">${Object.entries(SENSACAO).map(([k, v]) => `<label><input type="radio" name="sensacao" value="${k}"><span>${v}</span></label>`).join('')}</div></fieldset>
      <fieldset class="sens"><legend>Dores?</legend><div class="sens__g">${Object.entries(DOR).map(([k, v]) => `<label><input type="radio" name="dor" value="${k}"><span>${v}</span></label>`).join('')}</div></fieldset>
      <p class="aviso-dor" data-aviso-dor hidden>Dor numa articulação não é cansaço. Não insistas nesse exercício: no Plano podes trocá-lo por uma versão mais fácil. Se a dor durar mais de uns dias, inchar ou não te deixar dormir, procura um médico ou fisioterapeuta. Na próxima semana as metas não sobem.</p>
      <label class="campo"><span>Notas</span><textarea name="notas" rows="3" maxlength="400" placeholder="Joelho sem queixas, dormi mal…"></textarea></label>
      <label class="campo campo--min"><span>Minutos</span><input name="duracao" type="number" min="1" max="240" inputmode="numeric"></label>
      <p class="hoje__gravar"><button class="bt bt--lima bt--g" type="button" data-gravar>Guardar treino</button></p>
      <p class="nota" data-gravado></p>
    </section>
    <section class="painel-c parar">
      <h2 class="k">Para logo se sentires</h2>
      <ul><li>Dor ou aperto no peito</li><li>Tonturas, falta de ar fora do normal ou o coração aos saltos</li><li>Dor aguda ou que piora numa articulação</li></ul>
      <p class="nota">Cansaço e ardor nos músculos são normais. Isto não substitui um médico.</p>
    </section>
    <section class="painel-c cinta" data-cinta hidden>
      <h2 class="k">Ritmo cardíaco</h2>
      <p class="cinta__v"><span data-bpm>—</span> <small>bpm</small></p>
      <button class="bt bt--fio" type="button" data-ligar-cinta>Ligar cinta Bluetooth</button>
      <p class="nota">Experimental. Só no Chrome, com cintas que usam o serviço normal de ritmo cardíaco.</p>
    </section>
  </aside>
</section>`;

export const plano = () => `<section class="pl" data-plano>
  <header class="pl__cab">
    <div><p class="k" data-p-sub>O meu plano</p><h1 data-p-nome>O meu plano</h1><p class="pl__meta" data-p-meta></p></div>
    <div class="pl__acoes"><a class="bt bt--fio" href="/criar">Novo plano</a><a class="bt bt--fio" href="/sincronizar#calendario">Pôr no calendário</a></div>
  </header>
  <p class="offline-aviso" data-offline hidden>Sem rede: estás a ver a cópia guardada. Para mudar o plano é preciso ligação.</p>
  ${carregar('A abrir o plano…')}
  <div data-p-corpo hidden></div>
</section>
<dialog class="dlg" data-dlg-troca aria-labelledby="dlg-troca-t">
  <form method="dialog" class="dlg__c">
    <h2 id="dlg-troca-t">Trocar exercício</h2>
    <p class="nota" data-troca-de></p>
    <ul class="troca" data-troca-lista></ul>
    <p class="dlg__pe"><button class="bt bt--fio" value="cancelar">Fechar</button></p>
  </form>
</dialog>
<dialog class="dlg" data-dlg-material aria-labelledby="dlg-mat-t">
  <form method="dialog" class="dlg__c" data-form-material>
    <h2 id="dlg-mat-t">O que tens em casa</h2>
    <p class="nota">Os exercícios que deixarem de ser possíveis são trocados por outros parecidos.</p>
    <div class="caixas caixas--mat" data-mat-lista></div>
    <p class="dlg__pe"><button class="bt bt--fio" value="cancelar" formnovalidate>Cancelar</button><button class="bt bt--lima" value="ok">Atualizar plano</button></p>
  </form>
</dialog>`;

export const progresso = () => `<section class="prog" data-progresso>
  <header class="prog__cab"><p class="k" data-g-sub>Progresso</p><h1>Progresso</h1></header>
  <p class="offline-aviso" data-offline hidden>Sem rede: números da última vez que abriste com ligação.</p>
  ${carregar('A juntar os teus treinos…')}
  <div data-g-corpo hidden></div>
</section>`;

export const conta = () => `${pageHead({ kicker: 'Conta', title: 'A minha conta' })}
<section class="conta" data-conta-pag>
  ${carregar('A abrir…')}
  <div class="conta__g" data-c-corpo hidden>
    <article class="painel-c"><h2 class="k">Dados</h2><p data-c-dados></p><p><button class="bt bt--fio" type="button" data-sair>Sair</button></p></article>
    <article class="painel-c">
      <h2 class="k">Mudar palavra-passe</h2>
      <form data-form-pass novalidate>
        <p class="erro-caixa" role="alert" tabindex="-1" hidden data-erros></p>
        <label class="campo"><span>Palavra-passe atual</span><input type="password" name="currentPassword" autocomplete="current-password" required><small class="campo__erro" data-error="currentPassword"></small></label>
        <label class="campo"><span>Nova (10 ou mais caracteres)</span><input type="password" name="newPassword" autocomplete="new-password" minlength="10" required><small class="campo__erro" data-error="newPassword"></small></label>
        <button class="bt bt--lima" type="submit">Mudar</button>
      </form>
    </article>
    <article class="painel-c"><h2 class="k">Neste aparelho</h2><p>O plano e o diário ficam guardados aqui para funcionarem sem rede.</p><p><button class="bt bt--fio" type="button" data-limpar>Apagar a cópia deste aparelho</button></p></article>
  </div>
</section>`;

export const painel = () => `${pageHead({ kicker: 'Equipa', title: 'Painel' })}
<section class="painel" data-painel>
  ${carregar('A abrir o painel…')}
  <div data-e-corpo hidden></div>
</section>`;

export function entrar({ registar = false } = {}) {
  return `<section class="auth">
  <div class="auth__c">
    <p class="k">${registar ? 'Conta nova' : 'Bem-vindo de volta'}</p>
    <h1>${registar ? 'Criar conta' : 'Entrar'}</h1>
    <p class="auth__lead">${registar ? 'Para guardar o plano, seguir os treinos e vê-los noutro aparelho.' : 'Para abrires o teu plano e o diário de treinos.'}</p>
    <form class="auth__f" data-auth="${registar ? 'registar' : 'entrar'}" novalidate>
      <p class="erro-caixa" role="alert" tabindex="-1" hidden data-erros></p>
      ${registar ? '<label class="campo"><span>Nome</span><input name="name" autocomplete="name" required minlength="2" maxlength="80"><small class="campo__erro" data-error="name"></small></label>' : ''}
      <label class="campo"><span>Email</span><input name="email" type="email" autocomplete="email" required maxlength="120"><small class="campo__erro" data-error="email"></small></label>
      <label class="campo"><span>Palavra-passe${registar ? ' (10 ou mais caracteres)' : ''}</span><input name="password" type="password" autocomplete="${registar ? 'new-password' : 'current-password'}" required ${registar ? 'minlength="10"' : ''} maxlength="128"><small class="campo__erro" data-error="password"></small></label>
      ${registar ? '<div class="hp" aria-hidden="true"><label>Não preencher <input name="website" tabindex="-1" autocomplete="off"></label></div>' : ''}
      <button class="bt bt--lima bt--g" type="submit">${registar ? 'Criar conta' : 'Entrar'}</button>
    </form>
    <p class="auth__alt">${registar ? 'Já tens conta? <a href="/entrar" data-manter-next>Entrar</a>' : 'Ainda não tens conta? <a href="/criar-conta" data-manter-next>Criar conta</a>'}</p>
    ${registar ? '' : '<p class="auth__demo nota">Conta de demonstração: <code>pessoa@pulso.exemplo</code> · <code>pulso-pessoa-2026</code></p>'}
  </div>
</section>`;
}

export const offline = () => `<section class="erro-pag"><p class="k">Sem rede</p><h1>Esta página ainda não está guardada</h1><p>O treino de hoje, o plano e o progresso funcionam sem rede depois de os abrires uma vez com ligação.</p><p><a class="bt bt--lima" href="/hoje">Abrir o treino de hoje</a></p></section>`;

export const naoEncontrada = () => `<section class="erro-pag"><p class="k">404</p><h1>Esta página não existe</h1><p>Pode ter mudado de sítio.</p><p><a class="bt bt--lima" href="/">Ir para o início</a> <a class="bt bt--fio" href="/exercicios">Ver exercícios</a></p></section>`;

export { DIAS, esc };
