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
      arg('g9', 'd-stable-jason', 'a', 'u-demo-3', 'Carla', 'Não há stream dele em que eu não me ria até às lágrimas.', 154, 300),
      arg('g10', 'd-stable-jason', 'b', 'u-demo-4', 'Hugo', 'As reações em direto são as melhores. Nunca sabes o que vem a seguir.', 171, 420),
      arg('g11', 'd-wuant-numeiro', 'a', 'u-demo-2', 'Nuno', 'Cresci a ver os vídeos dele. Foi dos primeiros a pôr o YouTube português no mapa.', 263, 900),
      arg('g12', 'd-wuant-numeiro', 'b', 'u-demo-1', 'Marta', 'Os vídeos dele têm sempre uma ideia nova. Nunca é mais do mesmo.', 241, 1100),
      arg('g13', 'd-porto-lisboa', 'a', 'u-demo-0', 'Tiago', 'Come-se melhor, as pessoas são mais diretas e a Ribeira ao fim da tarde não tem igual.', 388, 2000),
      arg('g14', 'd-porto-lisboa', 'b', 'u-demo-3', 'Carla', 'Sol quase o ano todo, rio, praia a 20 minutos e sempre alguma coisa para fazer.', 356, 2300),
      arg('g17', 'd-playstation-xbox', 'a', 'u-demo-2', 'Nuno', 'Os exclusivos fazem toda a diferença.', 98, 500),
      arg('g18', 'd-playstation-xbox', 'b', 'u-demo-0', 'Tiago', 'Pagar uma mensalidade e ter centenas de jogos para experimentar é imbatível.', 87, 640),
      arg('g20', 'd-mbappe-haaland', 'a', 'u-demo-1', 'Marta', 'A velocidade dele não é deste planeta. Quando arranca, ninguém o apanha.', 211, 600),
      arg('g21', 'd-mbappe-haaland', 'b', 'u-demo-2', 'Nuno', 'Um avançado que marca de todas as maneiras. Na área é uma máquina.', 198, 700),
      arg('g22', 'd-lebron-jordan', 'a', 'u-demo-0', 'Tiago', 'O maior marcador da história da NBA, e jogou ao mais alto nível durante mais de 20 anos.', 302, 1300),
      arg('g23', 'd-lebron-jordan', 'b', 'u-demo-3', 'Carla', 'Seis finais, seis títulos. Nunca perdeu quando chegou lá.', 341, 1500),
      arg('g24', 'd-drake-kendrick', 'a', 'u-demo-4', 'Hugo', 'Ninguém tem tantos êxitos. Metade das músicas da tua playlist são dele.', 187, 800),
      arg('g25', 'd-drake-kendrick', 'b', 'u-demo-1', 'Marta', 'Cada álbum conta uma história. As letras são outro nível.', 256, 900),
      arg('g26', 'd-kai-speed', 'a', 'u-demo-2', 'Nuno', 'As maratonas em direto dele juntam meio mundo a ver.', 143, 120),
      arg('g27', 'd-kai-speed', 'b', 'u-demo-0', 'Tiago', 'Energia infinita. As viagens pelo mundo em direto são histórias de cinema.', 166, 150),
      arg('g28', 'd-naruto-onepiece', 'a', 'u-demo-3', 'Carla', 'A história de quem ninguém acreditava e chegou ao topo. Clássico.', 154, 700),
      arg('g29', 'd-naruto-onepiece', 'b', 'u-demo-4', 'Hugo', 'O mundo mais bem construído do anime. Cada ilha é uma aventura nova.', 189, 650),
      arg('g30', 'd-ananas', 'a', 'u-demo-1', 'Marta', 'Doce e salgado juntos é perfeito. Experimentem sem preconceito.', 77, 60),
      arg('g31', 'd-ananas', 'b', 'u-demo-2', 'Nuno', 'Fruta na pizza é crime. Ponto final.', 132, 45),
      arg('g32', 'd-real-barca', 'a', 'u-demo-0', 'Tiago', 'Ninguém tem tantas Ligas dos Campeões. Os números falam.', 264, 1100),
      arg('g33', 'd-real-barca', 'b', 'u-demo-3', 'Carla', 'La Masia e o futebol mais bonito que já se viu. Mais que um clube.', 249, 1200),
      arg('g34', 'd-iphone-android', 'a', 'u-demo-4', 'Hugo', 'Funciona, dura anos e liga-se a tudo o resto sem dores de cabeça.', 118, 400),
      arg('g35', 'd-iphone-android', 'b', 'u-demo-1', 'Marta', 'Escolhes o telemóvel, o preço e mudas tudo como quiseres.', 109, 450),
      arg('g19', 'd-fifa-pes', 'b', 'u-demo-3', 'Carla', 'Os jogos de PES na casa dos amigos depois das aulas eram outra coisa.', 176, 13000),
    ]
  : [];

const sug = (id, pergunta, aNome, bNome, categoria, votos, minutos, estado = 'nova') => ({ id, pergunta, aNome, bNome, categoria, autor: '', votos, votantes: [], estado, createdAt: ha(minutos) });

export const sugestoes = env.demo
  ? [
      sug('s1', 'Qual é o melhor streamer de sempre?', 'Ninja', 'xQc', 'criadores', 344, 1200),
      sug('s2', 'Quem é o maior de sempre?', 'Pelé', 'Maradona', 'futebol', 312, 3000),
      sug('s3', 'Qual é a melhor marca de carros?', 'BMW', 'Mercedes', 'tecnologia', 287, 5000),
      sug('s4', 'Quem é o melhor rapper de sempre?', 'Eminem', 'Tupac', 'musica', 264, 2200),
      sug('s5', 'Qual é a melhor saga?', 'Star Wars', 'Marvel', 'series', 231, 4100),
      sug('s6', 'Qual é o melhor jogo de futebol?', 'EA FC', 'eFootball', 'jogos', 198, 2600),
      sug('s7', 'Qual é a melhor cidade do mundo?', 'Nova Iorque', 'Londres', 'cidades', 176, 4000),
      sug('s8', 'Quem ganha?', 'Travis Scott', 'Kanye West', 'musica', 152, 800),
      sug('s9', 'Qual é o melhor fast food?', "McDonald's", 'Burger King', 'comida', 133, 300),
      sug('s10', 'Quem é o melhor tenista de agora?', 'Alcaraz', 'Sinner', 'desporto', 97, 500),
    ]
  : [];

export const mensagens = env.demo
  ? [{ id: 'm1', nome: 'Paulo M.', email: 'paulo@exemplo.pt', assunto: 'sugestao', mensagem: 'Façam um duelo de praias: Comporta ou Algarve?', lida: false, createdAt: ha(240) }]
  : [];

// Levantamentos dos criadores (pagamentos simulados)
export const levantamentos = env.demo
  ? [
      { id: 'p1', criadorId: 'u-criador', handle: 'debatesdaines', euros: 30, estado: 'pago', pagoEm: ha(60 * 24 * 5), createdAt: ha(60 * 24 * 6) },
      { id: 'p2', criadorId: 'u-criador-2', handle: 'ruidobairro', euros: 20, estado: 'pendente', createdAt: ha(60 * 5) },
    ]
  : [];
