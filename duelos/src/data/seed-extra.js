import { env } from '../config/env.js';
import { duels } from './seed.js';

// Mais dados de demonstração: a evolução de cada duelo, a atividade recente, argumentos, sugestões e mensagens.
// Tudo fictício e só existe com DEMO ligado (num lançamento real tudo começa vazio).
const agora = Date.now();
const H = 3600000;

// Gerador de números "aleatórios" sempre iguais, para o gráfico não mudar a cada arranque
function aleatorio(semente) {
  let s = semente;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// Evolução dos pontos de um duelo, de 2 em 2 horas, a acabar nos totais de hoje
function serie(duel, semente) {
  const inicio = Date.parse(duel.inicio);
  const fim = Math.min(agora, Date.parse(duel.fim));
  const { a, b } = duel.tally;
  const total = a.pontos + b.pontos;
  if (!total || fim <= inicio) return [];
  const passo = Math.max(H, Math.round((fim - inicio) / 60 / H) * H);
  const n = Math.max(2, Math.floor((fim - inicio) / passo));
  const rnd = aleatorio(semente);
  const quotaFinal = a.pontos / total;
  const pontos = [];
  let antA = 0;
  let antB = 0;
  for (let i = 0; i <= n; i++) {
    const f = i / n;
    const t = i === n ? fim : inicio + i * passo;
    const totalT = total * Math.pow(f, 1.15);
    const oscila = (0.07 * Math.sin(i / 4 + semente) + (rnd() - 0.5) * 0.04) * (1 - f);
    const quota = Math.min(0.9, Math.max(0.1, quotaFinal + oscila));
    let pa = Math.round(totalT * quota);
    let pb = Math.round(totalT - pa);
    if (i === n) [pa, pb] = [a.pontos, b.pontos];
    antA = Math.max(antA, pa);
    antB = Math.max(antB, pb);
    pontos.push({ t: new Date(t).toISOString(), a: antA, b: antB });
  }
  return pontos;
}

export const historico = env.demo ? duels.filter((d) => d.tally.a.pontos).map((d, i) => ({ id: d.id, pontos: serie(d, 7 + i * 13) })) : [];

const ha = (min) => new Date(agora - min * 60000).toISOString();

export const atividade = env.demo
  ? [
      { id: 'a1', duelId: 'd-messi-ronaldo', lado: 'b', tipo: 'gratis', qtd: 1, createdAt: ha(1) },
      { id: 'a2', duelId: 'd-nata-berlim', lado: 'a', tipo: 'super', qtd: 5, createdAt: ha(2) },
      { id: 'a3', duelId: 'd-messi-ronaldo', lado: 'a', tipo: 'gratis', qtd: 1, createdAt: ha(3) },
      { id: 'a4', duelId: 'd-messi-ronaldo', lado: 'a', tipo: 'super', qtd: 2, createdAt: ha(5) },
      { id: 'a5', duelId: 'd-nata-berlim', lado: 'b', tipo: 'gratis', qtd: 1, createdAt: ha(6) },
    ]
  : [];

// Argumentos de cada lado (autores de demonstração). Só factos conhecidos ou opiniões, sem ofensas.
const arg = (id, duelId, lado, userId, autor, texto, apoios, minutos) => ({ id, duelId, lado, userId, autor, texto, apoios, apoiantes: [], denuncias: 0, denunciantes: [], oculto: false, createdAt: ha(minutos) });

export const argumentos = env.demo
  ? [
      arg('g1', 'd-messi-ronaldo', 'a', 'u-demo-0', 'Tiago', 'Ganhou o Mundial de 2022 a jogar como ninguém. Faz o difícil parecer fácil.', 412, 900),
      arg('g2', 'd-messi-ronaldo', 'a', 'u-demo-1', 'Marta', 'Vê-lo com a bola colada ao pé é o mais bonito que o futebol tem.', 188, 1500),
      arg('g3', 'd-messi-ronaldo', 'b', 'u-demo-2', 'Nuno', 'O maior marcador de sempre em seleções e campeão da Europa em 2016. Trabalho e mais trabalho.', 437, 700),
      arg('g4', 'd-messi-ronaldo', 'b', 'u-demo-3', 'Carla', 'Marcou em todo o lado: Inglaterra, Espanha, Itália. Ninguém se adaptou assim.', 205, 2100),
      arg('g5', 'd-nata-berlim', 'a', 'u-demo-4', 'Hugo', 'Quentinho, com canela e um café. Não há discussão possível.', 96, 120),
      arg('g6', 'd-nata-berlim', 'b', 'u-demo-1', 'Marta', 'Na praia, depois de um mergulho, a bola de Berlim ganha sempre.', 71, 200),
      arg('g7', 'd-francesinha-bifana', 'a', 'u-demo-2', 'Nuno', 'É uma refeição inteira e o molho de cada casa é um mundo.', 230, 12000),
      arg('g8', 'd-francesinha-bifana', 'b', 'u-demo-0', 'Tiago', 'Barata, rápida e boa a qualquer hora. A bifana é do povo.', 198, 12500),
    ]
  : [];

const sug = (id, pergunta, aNome, bNome, categoria, votos, minutos, estado = 'nova') => ({ id, pergunta, aNome, bNome, categoria, autor: '', votos, votantes: [], estado, createdAt: ha(minutos) });

export const sugestoes = env.demo
  ? [
      sug('s1', 'Qual é o melhor petisco?', 'Tremoços', 'Amendoins', 'comida', 312, 3000),
      sug('s2', 'Quem foi o melhor da história?', 'Eusébio', 'Figo', 'futebol', 287, 5000),
      sug('s3', 'Qual é o melhor prato de inverno?', 'Cozido à portuguesa', 'Arroz de pato', 'comida', 164, 7000),
      sug('s4', 'Qual é o melhor doce de festa?', 'Arroz doce', 'Leite creme', 'doces', 139, 9000),
      sug('s5', 'Qual é a melhor pastelaria?', 'Pão de Deus', 'Croissant', 'doces', 58, 400),
    ]
  : [];

export const mensagens = env.demo
  ? [{ id: 'm1', nome: 'Paulo M.', email: 'paulo@exemplo.pt', assunto: 'sugestao', mensagem: 'Façam um duelo de praias: Comporta ou Algarve?', lida: false, createdAt: ha(240) }]
  : [];
