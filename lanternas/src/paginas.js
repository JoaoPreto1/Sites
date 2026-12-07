import { Router } from 'express';
import { pagina } from './views/layout.js';
import * as v from './views/paginas.js';
import { obter } from './services/progresso.js';
import { RADICAIS } from './conteudo/radicais.js';

const router = Router();
const enviar = (res, opcoes) => res.type('html').set('Cache-Control', 'no-cache').send(pagina(opcoes));

router.get('/', (req, res) => enviar(res, { caminho: '/', corpo: v.inicio(), scripts: ['inicio'], classe: 'pg-inicio' }));
router.get('/niveis', (req, res) => enviar(res, { titulo: 'Níveis', caminho: '/niveis', corpo: v.niveis(obter().licoes) }));
router.get('/licao/:id', (req, res) => enviar(res, { titulo: 'Lição', caminho: '/niveis', corpo: v.licao(), scripts: ['licao'], dados: { id: req.params.id } }));
router.get('/pinyin', (req, res) => enviar(res, { titulo: 'Pinyin e tons', caminho: '/pinyin', corpo: v.pinyin(), scripts: ['pinyin'] }));
router.get('/escrever', (req, res) => enviar(res, { titulo: 'Escrever', caminho: '/escrever', corpo: v.escrever(), scripts: ['escrever'], dados: { c: typeof req.query.c === 'string' ? [...req.query.c][0] : null } }));
router.get('/dicionario', (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q.slice(0, 40) : '';
  enviar(res, { titulo: 'Dicionário', caminho: '/dicionario', corpo: v.dicionario(q), scripts: ['dicionario'] });
});
router.get('/frases', (req, res) => enviar(res, { titulo: 'Frases', caminho: '/frases', corpo: v.frases() }));
router.get('/gramatica', (req, res) => enviar(res, { titulo: 'Gramática', caminho: '/gramatica', corpo: v.gramatica() }));
router.get('/sotaques', (req, res) => enviar(res, { titulo: 'Sotaques', caminho: '/sotaques', corpo: v.sotaques(), scripts: ['sotaques'] }));
router.get('/radicais', (req, res) => enviar(res, { titulo: 'Radicais e peças', caminho: '/radicais', corpo: v.radicais(), scripts: ['radicais'], dados: { radicais: RADICAIS } }));
router.get('/hoje', (req, res) => enviar(res, { titulo: 'Aula de hoje', caminho: '/hoje', corpo: v.hoje(), scripts: ['hoje'] }));
router.get('/testes', (req, res) => enviar(res, { titulo: 'Testes', caminho: '/testes', corpo: v.testes(), scripts: ['testes'] }));
router.get('/estudo', (req, res) => enviar(res, { titulo: 'Sala de estudo', caminho: '/estudo', corpo: v.estudo(), scripts: ['estudo'] }));
router.get('/app', (req, res) => enviar(res, { titulo: 'App no telemóvel', caminho: '/app', corpo: v.app(), scripts: ['app'] }));
router.get('/revisao',(req, res) => enviar(res, { titulo: 'Revisão', caminho: '/revisao', corpo: v.revisao(), scripts: ['revisao'] }));

export default router;
