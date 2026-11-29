import { CATEGORIAS, REGRAS, TIPOS } from '../../config/site.js';
import { cabSec, cartoes, esc, num, selo, vazio } from '../html.js';
import { dataCurta } from '../../utils/dates.js';

const pct = (x) => `${Math.round(x * 100)} %`;

const avatar = (c, cls = '') => `<span class="av${cls}" aria-hidden="true">${esc((c.nome.match(/[A-Za-zÀ-ÿ0-9]/g) ?? ['?']).slice(0, 2).join('').toUpperCase())}</span>`;

const cartaoCriador = (c) => `<li><a class="cria" href="/criadores/${esc(c.handle)}">
  ${avatar(c)}
  <span class="cria__tx"><b>${esc(c.nome)} ${selo(c.certificado)}</b><small>@${esc(c.handle)}</small><span>${num(c.duelos)} ${c.duelos === 1 ? 'duelo' : 'duelos'} · ${num(c.votos)} votos</span></span>
</a></li>`;

// ---------- Comunidade ----------

export function comunidadeBody({ criadores, abertos, fechados }) {
  return `<header class="topo topo--com">
  <p class="topo__k">Comunidade</p>
  <h1 class="topo__t">Os duelos de quem cria</h1>
  <p class="topo__l">Aqui qualquer pessoa com mais de 18 anos pode criar duelos. Quem cria recebe ${pct(REGRAS.comissaoCriador)} dos super-votos dos seus duelos (${pct(REGRAS.comissaoCertificado)} se for certificado).</p>
  <p class="topo__bts"><a class="bt bt--cheio" href="/criador">Criar os meus duelos</a><a class="bt bt--linha" href="#t-como-criar">Como funciona</a></p>
</header>
<section class="sec" aria-labelledby="t-criadores">
  ${cabSec('t-criadores', 'Quem está a criar', 'Criadores em destaque')}
  ${criadores.length ? `<ul class="crias">${criadores.map(cartaoCriador).join('')}</ul>` : vazio('Ainda não há criadores. Seja o primeiro.')}
</section>
<section class="sec" aria-labelledby="t-com-ab">
  ${cabSec('t-com-ab', 'Pode votar já', 'Duelos da comunidade')}
  ${abertos.length ? cartoes(abertos) : vazio('Ainda não há duelos da comunidade abertos.')}
</section>
${fechados.length ? `<section class="sec" aria-labelledby="t-com-fe">${cabSec('t-com-fe', 'Já se decidiu', 'Fechados')}${cartoes(fechados)}</section>` : ''}
<section class="sec como-criar" id="t-como-criar" aria-labelledby="t-cc">
  ${cabSec('t-cc', 'Para quem quer criar', 'Como ganhar com os seus duelos')}
  <ol class="passos__l">
    <li><span class="passos__i" aria-hidden="true">1</span><b>Ative a conta de criador</b><span>Com a sua conta (só maiores de 18), escolha um nome público e aceite as regras.</span></li>
    <li><span class="passos__i" aria-hidden="true">2</span><b>Crie um duelo</b><span>Dois lados e uma pergunta. A equipa revê antes de abrir; quem é certificado publica logo.</span></li>
    <li><span class="passos__i" aria-hidden="true">3</span><b>Partilhe e ganhe</b><span>Recebe ${pct(REGRAS.comissaoCriador)} de cada super-voto no seu duelo (${pct(REGRAS.comissaoCertificado)} se for certificado). O resto fica para o site.</span></li>
    <li><span class="passos__i" aria-hidden="true">€</span><b>Levante o dinheiro</b><span>A partir de ${REGRAS.levantamentoMinimo} € de saldo, peça o levantamento no seu painel.</span></li>
  </ol>
  <p class="passos__calma">A certificação dá o selo <span class="selo-cert"><span aria-hidden="true">✓</span></span>, uma comissão maior, até ${REGRAS.maxDuelosCertificado} duelos ativos (em vez de ${REGRAS.maxDuelosCriador}) e publicação sem revisão. Pede-se no painel depois do primeiro duelo aprovado.</p>
</section>`;
}

// ---------- Perfil público ----------

export function perfilBody({ criador, duelos, votos }) {
  const ab = duelos.filter((d) => d.estado === 'aberto');
  const outros = duelos.filter((d) => d.estado !== 'aberto');
  return `<nav class="migalhas" aria-label="Caminho"><a href="/">Início</a><span aria-hidden="true">/</span><a href="/comunidade">Comunidade</a><span aria-hidden="true">/</span><span aria-current="page">@${esc(criador.handle)}</span></nav>
<header class="perfil">
  ${avatar(criador, ' av--grande')}
  <div>
    <p class="topo__k">Criador${criador.certificado ? ' certificado' : ''} · desde ${esc(dataCurta(criador.desde))}</p>
    <h1 class="topo__t">${esc(criador.nome)} ${selo(criador.certificado, { texto: true })}</h1>
    <p class="perfil__h">@${esc(criador.handle)}</p>
    ${criador.bio ? `<p class="topo__l">${esc(criador.bio)}</p>` : ''}
    <p class="perfil__n"><span><b>${num(duelos.length)}</b> ${duelos.length === 1 ? 'duelo' : 'duelos'}</span><span><b>${num(votos)}</b> votos</span><span><b>${num(ab.length)}</b> ${ab.length === 1 ? 'aberto' : 'abertos'}</span></p>
  </div>
</header>
<section class="sec" aria-labelledby="t-p-ab">${cabSec('t-p-ab', 'Pode votar já', 'Duelos abertos')}${ab.length ? cartoes(ab) : vazio('Nenhum duelo aberto agora.')}</section>
${outros.length ? `<section class="sec" aria-labelledby="t-p-ou">${cabSec('t-p-ou', 'Os anteriores', 'Outros duelos')}${cartoes(outros)}</section>` : ''}`;
}

// ---------- Painel do criador (privado) ----------

const campo = ({ id, name, label, type = 'text', extra = '', hint = '' }) =>
  `<div class="campo"><label for="${id}">${label}</label><input id="${id}" name="${name}" type="${type}"${hint ? ` aria-describedby="${id}-h"` : ''} ${extra}>${hint ? `<span class="campo__h" id="${id}-h">${hint}</span>` : ''}<span class="campo__e" data-error="${name}"></span></div>`;

export const criadorBody = () => `<section class="area" data-criador-area>
  <header class="area__cab"><p class="topo__k">Painel do criador</p><h1 class="topo__t" data-cri-titulo>Os seus duelos</h1><a class="bt bt--linha" href="/comunidade">Ver a comunidade</a></header>
  <div data-carregar><p class="vazio">A carregar…</p></div>

  <form class="form painel ativar" data-ativar novalidate hidden>
    <h2>Ative a conta de criador</h2>
    <p>Crie duelos, partilhe-os e receba ${pct(REGRAS.comissaoCriador)} dos super-votos que derem aos seus duelos (${pct(REGRAS.comissaoCertificado)} quando for certificado).</p>
    <p class="form__erro" data-form-error tabindex="-1" hidden></p>
    ${campo({ id: 'a-handle', name: 'handle', label: 'Nome de criador', extra: 'required maxlength="20" autocomplete="nickname" placeholder="ex.: debatesdaines"', hint: 'Fica no endereço do seu perfil: duelos.io/criadores/… (3 a 20 letras, números ou _).' })}
    ${campo({ id: 'a-nome', name: 'nome', label: 'Nome público', extra: 'required maxlength="40"' })}
    <div class="campo"><label for="a-bio">Apresentação <span class="opc">(opcional)</span></label><textarea id="a-bio" name="bio" rows="2" maxlength="160"></textarea><span class="campo__e" data-error="bio"></span></div>
    <div class="check"><input id="a-ok" name="aceito" type="checkbox" value="true"><label for="a-ok">Li e aceito as <a class="lk" href="/termos#criadores" target="_blank">regras dos criadores</a>: tenho mais de 18 anos, os duelos não são apostas nem dão prémios, e não crio duelos sobre pessoas privadas nem com insultos.</label><span class="campo__e" data-error="aceito"></span></div>
    <button class="bt bt--cheio" type="submit">Ativar conta de criador</button>
  </form>

  <div class="cri" data-cri hidden>
    <div class="numeros" data-cri-numeros></div>
    <div class="area__g area__g--2">
      <form class="form painel" data-novo-duelo novalidate>
        <h2>Novo duelo</h2>
        <p data-cri-limite></p>
        <p class="form__erro" data-form-error tabindex="-1" hidden></p>
        ${campo({ id: 'd-perg', name: 'pergunta', label: 'Pergunta', extra: 'required maxlength="90" placeholder="Qual é o melhor…?"' })}
        <div class="linha2">
          ${campo({ id: 'd-a', name: 'aNome', label: 'Lado A', extra: 'required maxlength="40"' })}
          ${campo({ id: 'd-b', name: 'bNome', label: 'Lado B', extra: 'required maxlength="40"' })}
        </div>
        <div class="linha2">
          ${campo({ id: 'd-as', name: 'aSub', label: 'Subtítulo A <span class="opc">(opcional)</span>', extra: 'maxlength="40"' })}
          ${campo({ id: 'd-bs', name: 'bSub', label: 'Subtítulo B <span class="opc">(opcional)</span>', extra: 'maxlength="40"' })}
        </div>
        <div class="linha2">
          <div class="campo"><label for="d-cat">Categoria</label><select id="d-cat" name="categoria">${CATEGORIAS.map((c) => `<option value="${c.slug}">${esc(c.nome)}</option>`).join('')}</select><span class="campo__e" data-error="categoria"></span></div>
          <div class="campo"><label for="d-tipo">Duração</label><select id="d-tipo" name="tipo">${Object.entries(TIPOS).map(([k, v]) => `<option value="${k}"${k === 'semanal' ? ' selected' : ''}>${v} (${k === 'diario' ? '1 dia' : '7 dias'})</option>`).join('')}</select></div>
        </div>
        <div class="check"><input id="d-ok" name="regras" type="checkbox" value="true"><label for="d-ok">O duelo não é sobre pessoas privadas, não tem insultos nem mentiras, e não promete prémios.</label><span class="campo__e" data-error="regras"></span></div>
        <p class="campo__h">Os lados aparecem com um cartaz com as iniciais. Para usar fotografias, a equipa tem de confirmar a licença.</p>
        <button class="bt bt--cheio" type="submit">Criar duelo</button>
      </form>
      <div class="painel">
        <h2>Ganhos</h2>
        <div data-cri-ganhos></div>
        <form class="form" data-levantar novalidate>
          ${campo({ id: 'l-euros', name: 'euros', label: 'Levantar (€)', type: 'number', extra: `min="${REGRAS.levantamentoMinimo}" step="0.01" inputmode="decimal" required`, hint: `Mínimo ${REGRAS.levantamentoMinimo} €. Pagamento simulado na demonstração.` })}
          <p class="form__erro" data-form-error tabindex="-1" hidden></p>
          <button class="bt bt--linha" type="submit">Pedir levantamento</button>
        </form>
        <h3>Levantamentos</h3>
        <ul class="eventos" data-cri-pedidos></ul>
      </div>
    </div>
    <section class="painel painel--largo" aria-labelledby="t-cri-d"><h2 id="t-cri-d">Os meus duelos</h2><div data-cri-duelos></div></section>
    <div class="area__g area__g--2">
      <form class="form painel" data-cert novalidate>
        <h2>Certificação <span data-cri-selo></span></h2>
        <p data-cri-cert-estado></p>
        <div class="campo" data-cert-campo><label for="c-motivo">Porque quer ser certificado?</label><textarea id="c-motivo" name="motivo" rows="3" maxlength="300" placeholder="Ex.: tenho um canal com 20 mil seguidores e quero publicar duelos todas as semanas."></textarea><span class="campo__e" data-error="motivo"></span></div>
        <p class="form__erro" data-form-error tabindex="-1" hidden></p>
        <button class="bt bt--linha" type="submit" data-cert-bt>Pedir certificação</button>
      </form>
      <form class="form painel" data-perfil-cri novalidate>
        <h2>Perfil público</h2>
        <p class="form__erro" data-form-error tabindex="-1" hidden></p>
        ${campo({ id: 'p-nome', name: 'nome', label: 'Nome público', extra: 'required maxlength="40"' })}
        <div class="campo"><label for="p-bio">Apresentação</label><textarea id="p-bio" name="bio" rows="2" maxlength="160"></textarea><span class="campo__e" data-error="bio"></span></div>
        <p class="campo__h" data-cri-link></p>
        <button class="bt bt--linha" type="submit">Guardar</button>
      </form>
    </div>
  </div>
</section>`;
