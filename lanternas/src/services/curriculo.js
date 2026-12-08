// O programa completo: primária escrita à mão, e os ciclos seguintes a partir do vocabulário HSK.
import { PRIMARIA } from '../conteudo/primaria.js';
import { palavras } from './dados.js';

const TAMANHO = 12;
const porNivel = (n) => palavras.filter((w) => w.l === n);

function licoesDe(lista, prefixo) {
  const licoes = [];
  for (let i = 0; i < lista.length; i += TAMANHO) {
    const itens = lista.slice(i, i + TAMANHO).map((w) => [w.s, w.p, w.pt ?? null]);
    licoes.push({
      id: `${prefixo}-${licoes.length + 1}`,
      titulo: `Lição ${licoes.length + 1}`,
      resumo: itens.slice(0, 4).map(([h]) => h).join(' · '),
      itens,
    });
  }
  return licoes;
}

const hsk7 = porNivel(7);
const partes = [hsk7.slice(0, 1000), hsk7.slice(1000, 2000), hsk7.slice(2000, 3200), hsk7.slice(3200, 4400), hsk7.slice(4400)];

export const NIVEIS = [
  {
    id: 'primaria',
    nome: 'Primária',
    zh: '小学',
    descricao: 'Sons, tons, traços, números, as primeiras peças e as primeiras frases.',
    anos: PRIMARIA.map((a) => ({ id: `p${a.ano}`, titulo: a.titulo, licoes: a.licoes })),
  },
  {
    id: 'ciclo2',
    nome: '2.º ciclo',
    zh: '初级',
    descricao: 'O vocabulário do HSK 1 e 2: a vida de todos os dias.',
    anos: [
      { id: 'a5', titulo: '5.º ano · HSK 1', hsk: 1, licoes: licoesDe(porNivel(1), 'h1') },
      { id: 'a6', titulo: '6.º ano · HSK 2', hsk: 2, licoes: licoesDe(porNivel(2), 'h2') },
    ],
  },
  {
    id: 'ciclo3',
    nome: '3.º ciclo',
    zh: '中级',
    descricao: 'HSK 3 a 5: ler textos, contar histórias e dar opiniões.',
    anos: [
      { id: 'a7', titulo: '7.º ano · HSK 3', hsk: 3, licoes: licoesDe(porNivel(3), 'h3') },
      { id: 'a8', titulo: '8.º ano · HSK 4', hsk: 4, licoes: licoesDe(porNivel(4), 'h4') },
      { id: 'a9', titulo: '9.º ano · HSK 5', hsk: 5, licoes: licoesDe(porNivel(5), 'h5') },
    ],
  },
  {
    id: 'secundario',
    nome: 'Secundário',
    zh: '高级',
    descricao: 'HSK 6 e o início do HSK 7-9: notícias, trabalho e debate.',
    anos: [
      { id: 'a10', titulo: '10.º ano · HSK 6', hsk: 6, licoes: licoesDe(porNivel(6), 'h6') },
      { id: 'a11', titulo: '11.º ano · HSK 7-9 (1.ª parte)', hsk: 7, licoes: licoesDe(partes[0], 'h7a') },
      { id: 'a12', titulo: '12.º ano · HSK 7-9 (2.ª parte)', hsk: 7, licoes: licoesDe(partes[1], 'h7b') },
    ],
  },
  {
    id: 'universidade',
    nome: 'Universidade',
    zh: '大学',
    descricao: 'O resto do HSK 7-9, provérbios e chinês académico.',
    anos: [
      { id: 'u1', titulo: '1.º ano · HSK 7-9 (3.ª parte)', hsk: 7, licoes: licoesDe(partes[2], 'h7c') },
      { id: 'u2', titulo: '2.º ano · HSK 7-9 (4.ª parte)', hsk: 7, licoes: licoesDe(partes[3], 'h7d') },
      { id: 'u3', titulo: '3.º ano · HSK 7-9 (5.ª parte)', hsk: 7, licoes: licoesDe(partes[4], 'h7e') },
    ],
  },
];

// Índice para encontrar uma lição pelo id, com o nível e o ano
export const LICOES = new Map();
for (const nivel of NIVEIS) {
  for (const ano of nivel.anos) {
    ano.licoes.forEach((licao, i) => LICOES.set(licao.id, { licao, nivel, ano, indice: i }));
  }
}
export const ORDEM = [...LICOES.keys()];

export const contagem = () =>
  NIVEIS.map((n) => ({ id: n.id, licoes: n.anos.reduce((s, a) => s + a.licoes.length, 0), palavras: n.anos.reduce((s, a) => s + a.licoes.reduce((t, l) => t + l.itens.length, 0), 0) }));
