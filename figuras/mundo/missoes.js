import { SALAS, PORTAS, TRANCADAS, salaEm } from './mapa.js';
import { LUGAR_PAINEL } from './cenario.js';
import { PECAS, DOCUMENTOS } from './historia.js';
import { ESCONDERIJOS } from './esconderijos.js';

export const NOME_SALA = { atelier: 'atelier', galeria: 'galeria', biblioteca: 'biblioteca', corredor: 'corredor', musica: 'sala de música', jantar: 'sala de jantar', quarto: 'quarto das crianças', espelhos: 'sala dos espelhos', estufa: 'estufa', rouparia: 'rouparia', arquivo: 'arquivo' };
const COM_ARTIGO = { atelier: 'no atelier', galeria: 'na galeria', biblioteca: 'na biblioteca', corredor: 'no corredor', musica: 'na sala de música', jantar: 'na sala de jantar', quarto: 'no quarto das crianças', espelhos: 'na sala dos espelhos', estufa: 'na estufa', rouparia: 'na rouparia', arquivo: 'no arquivo' };
const QUEM = { 2: ['a senhora da gaiola', 'razao'], 5: ['a senhora da rosa', 'menina'], 7: ['a senhora do leque', 'irma'] };
const lista = (l) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} e ${l.at(-1)}`);
const sala = ([x, , z]) => salaEm(x, z);

// O que falta fazer para uma sala trancada se abrir
const abrirCaminho = (S, k) => {
  if (k === 'espelhos' && !S.abertas.some((a) => a.startsWith('espelhos'))) {
    if (S.chaves.includes('prata')) return { dica: 'Tens a chave de prata. Abre a sala dos espelhos, pela sala de música, pelo quarto ou pelo arquivo.', salas: ['espelhos'] };
    const quarto = abrirCaminho(S, 'quarto'); if (quarto) return quarto;
    return { dica: 'A sala dos espelhos está trancada. Dá corda à caixa de música do quarto das crianças e toca as mesmas notas no cravo da sala de música.', salas: ['quarto', 'musica'] };
  }
  if (k === 'quarto' && !S.abertas.includes('quarto')) {
    if (S.chaves.includes('bronze')) return { dica: 'Tens a chave de bronze. Abre o quarto das crianças, ao fundo da sala de jantar.', salas: ['quarto'] };
    if (!S.docs.includes('ementa')) return { dica: 'O quarto das crianças está trancado. A chave está dentro do relógio da sala de jantar. Lê a ementa que está na mesa para saberes a hora.', salas: ['jantar'] };
    return { dica: 'Acerta o relógio da sala de jantar pela hora escrita na ementa. Podes relê-la no caderno, aqui em baixo.', salas: ['jantar'] };
  }
  if (k === 'arquivo' && !S.abertas.includes('arquivo') && !(S.abertas.includes('espelhosE') && S.abertas.length > 1)) {
    if (S.chaves.includes('ferro')) return { dica: 'Tens a chave de ferro. Abre o arquivo, ao fundo da rouparia.', salas: ['arquivo'] };
    if (!S.docs.includes('jardineiro')) return { dica: 'O arquivo está trancado. Quem tratava da estufa sabia da chave.', salas: ['estufa'] };
    return { dica: 'A chave do arquivo está no fundo do tanque da estufa. Acerta as torneiras como diz o caderno do jardineiro.', salas: ['estufa'] };
  }
  return null;
};

export const missoes = (S) => {
  const ordem = ['vela', 'contrato', 'tres', 'damas', 'pano', 'chave', 'porta'], em = ordem.indexOf(S.passo), depois = (p) => em > ordem.indexOf(p);
  const soltas = PECAS[3].filter((p) => !S.pecas.includes(p.id)).length;
  const l = [
    { titulo: 'Pega na vela', dica: 'Está em cima da mesa do atelier.', salas: ['atelier'], feita: depois('vela') },
    { titulo: 'Repara o painel 3', dica: soltas ? `Apanha os ${soltas} azulejos caídos no chão da galeria, à esquerda.`.replace('os 1 azulejos caídos', 'o azulejo caído') : 'Tens os azulejos todos. Vai ao painel 3, na parede da esquerda da galeria.', salas: ['galeria'], feita: depois('tres') },
  ];
  for (const n of [2, 5, 7]) {
    const [quem, doc] = QUEM[n], m = { titulo: `Devolve ${quem} ao painel ${n}`, feita: S.nomes.includes(n) || depois('damas') }; l.push(m); if (m.feita) continue;
    const falta = PECAS[n].filter((p) => !S.pecas.includes(p.id)), sitios = falta.map((p) => ESCONDERIJOS[S.onde[p.id]]), salas = [...new Set(sitios.map((e) => e.sala))], sabe = S.docs.includes(doc), onde = sala(DOCUMENTOS[doc].pos);
    const abertas = salas.filter((k) => !abrirCaminho(S, k));
    // Só há charadas. O nome da sala aparece apenas na dificuldade Calma
    const dizer = (e) => `«${e.charada}»${S.ajuda ? ` (${NOME_SALA[e.sala]})` : ''}`;
    if (abertas.length) { const l = sitios.filter((e) => abertas.includes(e.sala)); Object.assign(m, { dica: `Falta${falta.length > 1 ? 'm' : ''} ${falta.length} azulejo${falta.length > 1 ? 's' : ''}. ${dizer(l[0])}`, pistas: l.slice(1).map(dizer).concat(sitios.length > l.length ? [`${sitios.length - l.length > 1 ? 'Os outros estão' : 'O outro está'} atrás de uma porta trancada.`] : []), salas: S.ajuda ? abertas : [] }); }
    else if (salas.length) Object.assign(m, abrirCaminho(S, salas[0]));
    else if (!sabe) Object.assign(m, abrirCaminho(S, onde) ?? { dica: `Tens os azulejos todos. Falta o nome dela: está num papel ${COM_ARTIGO[onde]}.`, salas: [onde] });
    else Object.assign(m, { dica: `Vai ao painel ${n}, na galeria. Encaixa os azulejos e escolhe o nome que leste.`, salas: ['galeria'] });
  }
  l.push(
    { titulo: 'Vê o que estava debaixo do pano', dica: 'Fica ao fundo da galeria, à esquerda.', salas: ['galeria'], feita: depois('pano') },
    { titulo: 'Vai buscar a chave das caves', dica: 'Está em cima da mesa do atelier.', salas: ['atelier'], feita: depois('chave') },
    { titulo: 'Foge', dica: 'Atravessa a galeria até à porta do fundo. Vai olhando para trás.', salas: ['galeria'], feita: !!S.feito },
  );
  return l;
};

// Planta desenhada à mão, com as portas trancadas, onde estás e onde tens de ir
export const planta = (c, J, S, missao) => {
  const g = c.getContext('2d'), e = 18.2, X = (x) => 38 + (x + 4.2) * e, Z = (z) => 14 + (z + 32.4) * e; g.clearRect(0, 0, c.width, c.height);
  for (const k in SALAS) {
    const s = SALAS[k], alvo = missao?.salas?.includes(k); g.fillStyle = alvo ? 'rgba(255,190,100,.24)' : 'rgba(238,241,245,.07)'; g.strokeStyle = alvo ? '#ffbe64' : 'rgba(238,241,245,.6)'; g.lineWidth = alvo ? 4 : 2; g.beginPath(); g.rect(X(s.x0), Z(s.z0), (s.x1 - s.x0) * e, (s.z1 - s.z0) * e); g.fill(); g.stroke();
    g.fillStyle = alvo ? '#ffd9a0' : '#dfe4ec'; g.font = '22px Newsreader, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; const cx = X((s.x0 + s.x1) / 2), cy = Z((s.z0 + s.z1) / 2), deitado = k === 'galeria' || k === 'corredor';
    g.save(); g.translate(cx, cy); if (deitado) g.rotate(-Math.PI / 2); const t = NOME_SALA[k].split(/ (?=das|dos)/); t.forEach((q, i) => g.fillText(q, 0, (i - (t.length - 1) / 2) * 23)); g.restore();
  }
  // Os painéis por reparar, com o número. A laranja, aqueles para os quais já tens peças
  for (const n of [2, 3, 5, 7]) { const l = LUGAR_PAINEL[n], tens = PECAS[n].some((p) => S.pecas.includes(p.id) && !S.feitas[n].includes(p.id)); g.fillStyle = tens ? '#ffbe64' : 'rgba(238,241,245,.75)'; g.beginPath(); g.arc(X(l.x) - Math.sign(l.x) * 15, Z(l.z), 12, 0, 7); g.fill(); g.fillStyle = '#0b0e16'; g.font = '17px Newsreader, serif'; g.fillText(n, X(l.x) - Math.sign(l.x) * 15, Z(l.z) + 1); }
  for (const p of PORTAS) { const tr = TRANCADAS.find((q) => Math.abs(q.x - (p.x0 + p.x1) / 2) < 0.6 && Math.abs(q.z - (p.z0 + p.z1) / 2) < 0.6), fechada = tr && !S.abertas.includes(tr.id); g.fillStyle = fechada ? '#c9483a' : '#0b0e16'; g.fillRect(X(p.x0) - 2, Z(p.z0) - 2, (p.x1 - p.x0) * e + 4, (p.z1 - p.z0) * e + 4); }
  g.save(); g.translate(X(J.x), Z(J.z)); g.rotate(-J.yaw); g.fillStyle = '#fff'; g.strokeStyle = '#05070d'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -16); g.lineTo(11, 11); g.lineTo(0, 5); g.lineTo(-11, 11); g.closePath(); g.fill(); g.stroke(); g.restore();
  c.setAttribute('aria-label', `Planta da casa. Estás ${COM_ARTIGO[salaEm(J.x, J.z)] ?? 'numa passagem'}. ${missao?.salas?.length ? `Tens de ir ${lista(missao.salas.map((k) => COM_ARTIGO[k])).replace(/\bno\b/g, 'ao').replace(/\bna\b/g, 'à')}.` : ''}`);
};
