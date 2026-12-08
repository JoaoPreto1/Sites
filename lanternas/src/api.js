import { Router } from 'express';
import { body, matchedData, param, query, validationResult } from 'express-validator';
import { caracteres, cedict, hskDe, palavraHsk, palavras, pecas, pinyinDe, porSimplificado } from './services/dados.js';
import { LICOES, NIVEIS, ORDEM } from './services/curriculo.js';
import { frasesTatoeba, frasesTodas, juntarCaches, traducaoGuardada, traducoesTodas, traduzir, vozOnline } from './services/externos.js';
import * as progresso from './services/progresso.js';
import { ANOS, gerar, materiaAnterior } from './services/testes.js';
import { FRASES } from './conteudo/frases.js';
import { CHENGYU } from './conteudo/chengyu.js';
import { semTons } from './services/pinyin.js';

const router = Router();

const validar = (regras) => [
  ...regras,
  (req, res, next) => {
    const erros = validationResult(req);
    if (erros.isEmpty()) return next();
    res.status(400).json({ erro: 'Pedido inválido', detalhes: erros.array({ onlyFirstError: true }).map((e) => ({ campo: e.path, mensagem: e.msg })) });
  },
];

// Tudo o que se sabe de um carácter: decomposição, origem, palavras onde aparece
export function infoCaractere(c) {
  const info = caracteres[c];
  const palavrasCom = palavras.filter((w) => w.s.includes(c) && w.s !== c).slice(0, 10).map((w) => ({ s: w.s, p: w.p, m: w.m[0], l: w.l }));
  return {
    c,
    pinyin: info?.p ?? porSimplificado.get(c)?.map((e) => e.p) ?? [],
    definicao: info?.d ?? porSimplificado.get(c)?.[0]?.m.join('; ') ?? '',
    radical: info?.r ?? null,
    decomposicao: info?.dec ?? null,
    pecas: pecas(c).map((p) => ({ c: p, pinyin: caracteres[p]?.p?.[0] ?? '', definicao: caracteres[p]?.d ?? '' })),
    origem: info?.e ?? null,
    hsk: hskDe.get(c) ?? null,
    tradicional: porSimplificado.get(c)?.[0]?.t ?? c,
    palavras: palavrasCom,
  };
}

// Significados em inglês de uma palavra (HSK primeiro, depois CEDICT)
const significados = (h) => palavraHsk.get(h)?.m ?? porSimplificado.get(h)?.[0]?.m.slice(0, 3) ?? [];

router.get('/licao/:id', validar([param('id').isString().isLength({ max: 20 })]), (req, res) => {
  const found = LICOES.get(req.params.id);
  if (!found) return res.status(404).json({ erro: 'Lição não encontrada' });
  const { licao, nivel, ano, indice } = found;
  const itens = licao.itens.map(([h, p, pt]) => {
    const en = significados(h);
    return {
      h,
      p,
      pt: pt ?? en.map(traducaoGuardada).find(Boolean) ?? null,
      // significado sem revisão humana (vem da tradução automática do inglês do dicionário)
      auto: !pt,
      // nas palavras revistas à mão o inglês do dicionário não aparece: começa às vezes por sentidos raros (跟 «heel»)
      en: palavraHsk.get(h)?.pt ? [] : en,
      t: porSimplificado.get(h)?.[0]?.t ?? h,
      hsk: hskDe.get(h) ?? null,
      chars: [...h].filter((c) => /\p{Script=Han}/u.test(c)).map((c) => ({ c, ...infoCaractere(c), palavras: undefined })),
    };
  });
  const pos = ORDEM.indexOf(licao.id);
  res.json({
    licao: { id: licao.id, titulo: licao.titulo, resumo: licao.resumo, explicacao: licao.explicacao ?? [], atividade: licao.atividade ?? null },
    nivel: { id: nivel.id, nome: nivel.nome },
    ano: { id: ano.id, titulo: ano.titulo, total: ano.licoes.length, indice },
    itens,
    anterior: ORDEM[pos - 1] ?? null,
    seguinte: ORDEM[pos + 1] ?? null,
    feita: progresso.obter().licoes[licao.id] ?? null,
  });
});

router.get('/caractere/:c', validar([param('c').isString().isLength({ min: 1, max: 2 })]), (req, res) => {
  res.json(infoCaractere([...req.params.c][0]));
});

// Pontua uma entrada do CEDICT para uma pesquisa em inglês (palavra inteira nos significados)
function pontuarIngles(e, termo) {
  if (!termo) return 0;
  const mm = e.m.map((m) => m.toLowerCase());
  const exp = new RegExp(`(^|[^a-z])${termo.replace(/[^a-z ]/g, '')}([^a-z]|$)`);
  if (mm.some((m) => m === termo || m === `to ${termo}`)) return 85;
  if (mm.some((m) => exp.test(m))) return mm[0].startsWith(termo) || mm[0].startsWith(`to ${termo}`) ? 70 : 45;
  return 0;
}

function pesquisar(q, ingles) {
  const qPy = semTons(q.replace(/\d/g, ''));
  const temHan = /\p{Script=Han}/u.test(q);
  const resultados = [];
  for (const e of cedict) {
    let pont = 0;
    if (temHan) {
      if (e.s === q || e.t === q) pont = 100;
      else if (e.s.startsWith(q)) pont = 60;
      else if (e.s.includes(q)) pont = 30;
    } else {
      if (e.pk === qPy) pont = 90;
      else if (e.pk.startsWith(qPy) && qPy.length > 3) pont = 35;
      pont = Math.max(pont, pontuarIngles(e, q.toLowerCase()), ingles ? pontuarIngles(e, ingles) + 5 : 0);
    }
    if (pont) {
      const l = hskDe.get(e.s);
      // as palavras do HSK (mais úteis) e as mais curtas vêm primeiro
      resultados.push({ ...e, l: l ?? null, pont: pont + (l ? 24 - l * 2 : 0) - e.s.length * 2 });
    }
  }
  return resultados.sort((a, b) => b.pont - a.pont).slice(0, 40);
}

router.get('/dicionario', validar([query('q').isString().trim().isLength({ min: 1, max: 40 })]), async (req, res) => {
  const q = req.query.q.trim();
  let ingles = null;
  // sem caracteres chineses: pode ser português, por isso traduz-se para inglês para procurar nos significados
  if (!/\p{Script=Han}/u.test(q) && /[a-zà-ú]{2,}/i.test(q)) {
    const t = await traduzir([q], 'pt-PT|en');
    ingles = t[q]?.toLowerCase().replace(/[.!?]$/, '') ?? null;
    if (ingles === q.toLowerCase()) ingles = null;
  }
  const resultados = pesquisar(q, ingles).map(({ pont, pk, ...r }) => {
    // tira as notas do CEDICT (“CL:隻|只[zhi1]”, “[pin1 yin1]”) do texto e guarda os classificadores à parte
    const cl = r.m.join(' ').match(/CL:([^)/;]*)/)?.[1]?.replace(/[^\s,|]+\|/g, '').replace(/\[[^\]]*\]/g, '').trim() ?? null;
    const m = r.m
      .map((x) => x.replace(/\s*\(?CL:[^)]*\)?/g, '').replace(/[㐀-鿿]+\|([㐀-鿿]+)/g, '$1').replace(/\[[^\]]*\]/g, '').trim())
      .filter((x) => x && !/^CL:/.test(x));
    // no HSK 1, se a leitura for a revista, usa o significado revisto em vez da tradução automática
    const rev = palavraHsk.get(r.s);
    const igual = (x = '') => x.toLowerCase().replace(/[\s'’-]/g, '');
    const ptRevisto = rev?.pt && igual(rev.p) === igual(r.p) ? rev.pt : null;
    return { ...r, m: m.length ? m : r.m, cl, pt: ptRevisto ?? traducaoGuardada(m[0] ?? r.m[0]) };
  });
  res.json({ ingles, resultados });
});

router.get('/frases', validar([query('q').isString().trim().isLength({ min: 1, max: 12 })]), async (req, res) => {
  res.json({ frases: await frasesTatoeba(req.query.q.trim()) });
});

router.post('/traduzir', validar([body('textos').isArray({ min: 1, max: 30 }), body('textos.*').isString().isLength({ max: 200 })]), async (req, res) => {
  res.json({ traducoes: await traduzir(req.body.textos) });
});

router.get('/voz', validar([query('t').isString().isLength({ min: 1, max: 180 }), query('l').optional().isIn(['zh-CN', 'zh-TW', 'yue'])]), async (req, res) => {
  try {
    const mp3 = await vozOnline(req.query.t, req.query.l ?? 'zh-CN');
    res.set({ 'Content-Type': 'audio/mpeg', 'Cache-Control': 'public, max-age=2592000' }).send(mp3);
  } catch {
    res.status(502).json({ erro: 'Sem ligação ao serviço de voz.' });
  }
});

router.get('/pinyin', validar([query('t').isString().isLength({ min: 1, max: 200 })]), (req, res) => {
  res.json({ pinyin: pinyinDe(req.query.t) });
});

// Palavras ao acaso de um nível HSK, para jogos e ditados
router.get('/palavras', validar([query('hsk').optional().isInt({ min: 1, max: 7 }).toInt(), query('n').optional().isInt({ min: 1, max: 60 }).toInt(), query('chars').optional().isBoolean().toBoolean()]), (req, res) => {
  // no Express 5 o req.query não muda, por isso os valores convertidos vêm do matchedData
  const { hsk = 1, n = 20, chars = false } = matchedData(req, { locations: ['query'] });
  const lista = palavras.filter((w) => w.l === hsk && (!chars || w.s.length === 1));
  const escolhidas = [...lista].sort(() => Math.random() - 0.5).slice(0, n);
  res.json({ palavras: escolhidas.map((w) => ({ s: w.s, p: w.p, m: w.m[0], pt: w.pt ?? traducaoGuardada(w.m[0]) })) });
});

// Um carácter de exemplo para cada sílaba e tom (o mais frequente), para a tabela do pinyin
let silabas = null;
function tabelaSilabas() {
  if (silabas) return silabas;
  // quantas palavras do HSK usam cada carácter: os mais usados são os melhores exemplos
  const uso = new Map();
  for (const w of palavras) for (const c of new Set(w.s)) uso.set(c, (uso.get(c) ?? 0) + 1);
  const leituras = (c) => new Set((porSimplificado.get(c) ?? []).filter((e) => !/[A-Z]/.test(e.n)).map((e) => e.n.toLowerCase())).size;
  // leitura principal de cada carácter: a que mais aparece nas palavras do HSK
  const contagem = new Map();
  for (const w of palavras) {
    const cs = [...w.s];
    const ss = w.n.toLowerCase().replace(/u:/g, 'v').split(/\s+/);
    if (cs.length !== ss.length) continue;
    cs.forEach((c, i) => {
      const m = contagem.get(c) ?? new Map();
      m.set(ss[i], (m.get(ss[i]) ?? 0) + 1);
      contagem.set(c, m);
    });
  }
  const principal = (c) => [...(contagem.get(c) ?? new Map())].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
  const melhor = {};
  for (const e of cedict) {
    if ([...e.s].length !== 1 || /[A-Z]/.test(e.n)) continue;
    const m = e.n.toLowerCase().replace(/u:/g, 'v').match(/^([a-z]+)([1-5])$/);
    if (!m) continue;
    const chave = `${m[1]}|${m[2]}`;
    // a voz lê o carácter na leitura habitual, por isso uma leitura só vale mais
    const lida = `${m[1]}${m[2]}`;
    const certa = principal(e.s) === lida || (!principal(e.s) && leituras(e.s) === 1);
    const pont = (certa ? 100000 : 0) + (uso.get(e.s) ?? 0) * 10 + (leituras(e.s) === 1 ? 5 : 0) - (e.m.every((x) => /^(variant of|old variant|surname)/i.test(x)) ? 50 : 0);
    if (!melhor[chave] || pont > melhor[chave].pont) melhor[chave] = { c: e.s, pont };
  }
  silabas = {};
  for (const [chave, { c }] of Object.entries(melhor)) {
    const [s, t] = chave.split('|');
    silabas[s] ??= {};
    silabas[s][t] = c;
  }
  return silabas;
}

router.get('/silabas', (req, res) => res.json({ silabas: tabelaSilabas() }));

// Caracteres que levam todas as peças escolhidas (os do HSK primeiro)
router.get('/montar', validar([query('p').isString().isLength({ min: 1, max: 8 })]), (req, res) => {
  const escolhidas = [...req.query.p].filter((c) => !/\s/.test(c));
  const lista = [];
  for (const c of Object.keys(caracteres)) {
    const ps = pecas(c);
    if (escolhidas.every((p) => ps.includes(p))) lista.push({ c, p: caracteres[c].p?.[0] ?? '', d: caracteres[c].d ?? '', l: hskDe.get(c) ?? 99 });
  }
  lista.sort((a, b) => a.l - b.l);
  res.json({ caracteres: lista.slice(0, 40) });
});

router.get('/progresso', (req, res) => {
  const p = progresso.obter();
  res.json({
    licoes: p.licoes,
    sequencia: progresso.sequencia(),
    palavras: Object.keys(p.srs).length,
    escritos: Object.values(p.escritos).reduce((a, b) => a + b, 0),
    revisoes: progresso.revisoes(999).length,
    niveis: NIVEIS.map((n) => {
      const ids = n.anos.flatMap((a) => a.licoes.map((l) => l.id));
      return { id: n.id, total: ids.length, feitas: ids.filter((id) => p.licoes[id]).length };
    }),
  });
});

router.post(
  '/progresso/licao',
  validar([body('id').isString().isLength({ max: 20 }), body('nota').isInt({ min: 0, max: 100 }).toInt(), body('itens').isArray({ max: 40 })]),
  (req, res) => {
    if (!LICOES.has(req.body.id)) return res.status(404).json({ erro: 'Lição não encontrada' });
    const itens = req.body.itens.filter((i) => Array.isArray(i) && i.length === 3 && i.every((x) => x === null || (typeof x === 'string' && x.length < 120)));
    res.json({ licao: progresso.concluirLicao(req.body.id, req.body.nota, itens) });
  },
);

router.get('/revisao', (req, res) => {
  res.json({ cartoes: progresso.revisoes(30) });
});

router.post('/revisao', validar([body('h').isString().isLength({ min: 1, max: 20 }), body('certo').isBoolean().toBoolean()]), (req, res) => {
  const c = progresso.responderRevisao(req.body.h, req.body.certo);
  if (!c) return res.status(404).json({ erro: 'Cartão não encontrado' });
  res.json({ cartao: c });
});

router.post('/escrita', validar([body('c').isString().isLength({ min: 1, max: 2 })]), (req, res) => {
  progresso.registarEscrita(req.body.c);
  res.status(204).end();
});

// ---------- Aula diária e meta ----------
const proximaLicao = () => ORDEM.find((id) => !progresso.obter().licoes[id]) ?? null;
const numeroDoDia = () => Math.floor(Date.now() / 86400000);

router.get('/hoje', (req, res) => {
  const p = progresso.obter();
  const meta = progresso.metaDeHoje();
  const id = proximaLicao();
  const l = id ? LICOES.get(id) : null;
  // caracteres para escrever hoje: os das palavras aprendidas que menos vezes escreveste; sem palavras, os da próxima lição
  const daLista = (hs) => [...new Set(hs.flatMap((h) => [...h].filter((c) => /\p{Script=Han}/u.test(c))))];
  const ontem = materiaAnterior();
  // primeiro os caracteres da matéria anterior, depois os que menos vezes escreveste
  let chars = [...(ontem ? daLista(ontem.palavras.map((w) => w.h)) : []), ...daLista(Object.keys(p.srs)).sort((a, b) => (p.escritos[a] ?? 0) - (p.escritos[b] ?? 0))];
  if (chars.length < 3 && l) chars = [...chars, ...daLista(l.licao.itens.map(([h]) => h))];
  const todas = FRASES.flatMap((g) => g.frases.map((f) => ({ zh: f[0], py: f[1], pt: f[2], tema: g.titulo })));
  const frase = todas[numeroDoDia() % todas.length];
  const [cz, cpy, cletra, csentido] = CHENGYU[numeroDoDia() % CHENGYU.length];
  res.json({
    meta,
    metas: progresso.METAS,
    calendario: progresso.calendario(84),
    sequencia: progresso.sequencia(),
    licao: l ? { id, titulo: l.licao.titulo, resumo: l.licao.resumo, nivel: l.nivel.nome, ano: l.ano.titulo, primeiro: l.licao.itens[0]?.[0] ?? '' } : null,
    ontem,
    escrever: [...new Set(chars)].slice(0, Math.max(3, meta.meta.escritos)),
    frase,
    proverbio: { zh: cz, py: cpy, letra: cletra, sentido: csentido },
  });
});

router.post(
  '/meta',
  validar([body('tipo').isIn(['leve', 'normal', 'intenso', 'pessoal']), ...['licoes', 'revisoes', 'escritos', 'testes'].map((k) => body(k).optional().isInt({ min: 0, max: 200 }).toInt())]),
  (req, res) => {
    const { tipo, licoes = 1, revisoes = 20, escritos = 5, testes = 1 } = req.body;
    res.json({ meta: progresso.definirMeta(tipo, { licoes, revisoes, escritos, testes }) });
  },
);

// ---------- Testes ----------
router.get('/teste', validar([query('tipo').isIn(['rapido', 'hsk', 'ano', 'licao', 'nivel', 'revisao', 'ouvido', 'ontem']), query('id').optional().isString().isLength({ max: 20 })]), async (req, res) => {
  const t = await gerar(req.query.tipo, req.query.id);
  if (!t) return res.status(404).json({ erro: 'Teste não encontrado' });
  res.json(t);
});

router.post(
  '/teste',
  validar([body('tipo').isString().isLength({ max: 20 }), body('titulo').isString().isLength({ max: 120 }), body('certas').isInt({ min: 0, max: 200 }).toInt(), body('total').isInt({ min: 1, max: 200 }).toInt()]),
  (req, res) => {
    const { tipo, titulo, certas, total } = req.body;
    res.json({ teste: progresso.registarTeste({ tipo, titulo, certas: Math.min(certas, total), total }) });
  },
);

router.get('/testes', (req, res) => {
  const p = progresso.obter();
  const anos = ANOS.map((a) => ({ ...a, feitas: a.licoes.filter((id) => p.licoes[id]).length, total: a.licoes.length, licoes: undefined }));
  res.json({ historico: p.testes.slice(0, 50), anos });
});

router.get('/revisao/previsao', (req, res) => res.json(progresso.previsao(7)));

// ---------- Passar o progresso entre o computador e o telemóvel ----------
router.get('/progresso/tudo', (req, res) => res.json({ progresso: progresso.obter(), traducoes: traducoesTodas(), frases: frasesTodas() }));

router.put('/progresso/tudo', validar([body('progresso').isObject(), body('progresso.licoes').isObject(), body('progresso.srs').isObject()]), (req, res) => {
  juntarCaches(req.body);
  progresso.substituir(req.body.progresso);
  res.json({ ok: true, licoes: Object.keys(progresso.obter().licoes).length });
});

router.use((req, res) => res.status(404).json({ erro: 'Endpoint não encontrado' }));

export default router;
