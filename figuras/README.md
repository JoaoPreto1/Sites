<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# A Sala das Figuras

**Um jogo de terror em 3D, na primeira pessoa, num palácio de azulejos. Elas só se mexem quando não estás a olhar.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-0.188-1b3f91?style=flat-square&logo=threedotjs&logoColor=white)
![Testes](https://img.shields.io/badge/testes-11_a_passar-1f8a4c?style=flat-square)
![Capítulos](https://img.shields.io/badge/capítulos-1_de_6-c99a2e?style=flat-square)

</div>

![Ecrã inicial: a galeria à noite, com a dama do leque ao fundo](docs/capa.jpg)

> O palácio, as pessoas e a história são inventados. Neste momento joga-se o primeiro de seis capítulos.

## A história

Inês restaura azulejos. Em 1987 é contratada para recuperar sozinha a galeria do Palácio Avelar, em sete noites. O contrato pede-lhe que conte as figuras todas as manhãs. Têm de ser sempre doze.

O [guião](GUIAO.md) tem os seis capítulos, o mapa e os três finais. **Conta tudo**, por isso lê só se não fores jogar.

## O que já se joga

- **Capítulo 1, a galeria:** onze divisões. Atelier, galeria, biblioteca, corredor, sala de música, sala de jantar, quarto das crianças, sala dos espelhos, estufa, rouparia e arquivo. O quarto, os espelhos e o arquivo estão trancados.
- **Três senhoras de loiça:** só andam quando não as vês. D. Constança traz uma gaiola na cabeça. D. Mariana não tem cara e avança ao longe mesmo que a vejas. D. Leonor é a mais rápida. Persegue-te uma de cada vez, a da missão em que vais. Na dificuldade Terror podem andar todas à solta.
- **Azulejos escondidos:** há 30 sítios onde procurar, como gavetas, armários, vasos e tábuas soltas. Dezasseis azulejos calham em sítios diferentes em cada jogo novo, e a única pista é uma charada. Na dificuldade Calma, o mapa diz também em que sala estão. Nos outros sítios pode haver um coto de vela, nada, ou uma mão.
- **A tua mão:** a direita segura o castiçal e treme quando tens medo. A esquerda estica-se quando apanhas ou procuras alguma coisa.
- **Os cobertos:** onze lençóis que mudam de sítio desde o início. Cada um fica na sua sala e também te apanha. Só na dificuldade Calma é que se limitam a roubar a vela, até à fuga final.
- **A chama:** às vezes apaga-se. No escuro ouves passos a correr e, quando a luz volta, a figura está mais perto, mas nunca em cima de ti.
- **As caras:** se olhares muito tempo para uma figura, a cabeça tomba e a boca vai abrindo. Se ela tiver de sair do caminho, reaparece longe.
- **Ser apanhado:** a câmara vira-se à força, tudo se cala, ela atira-se a ti e acabas pintado na parede. A partir da segunda vez podes saltar a cena.
- **Missões e mapa:** `Tab` pára o jogo e mostra o que falta fazer, as charadas dos azulejos e a planta da casa com as portas trancadas.
- **O restauro:** são quatro painéis. Encontras os azulejos por qualquer ordem e os buracos onde servem brilham na parede. Arrastas a peça para o sítio e rodas até encaixar. Para isso ficas de costas para a sala. Podes parar e olhar por cima do ombro.
- **A vela:** gasta-se, e mais depressa se correres. Às escuras vês pouco, e ela sabe.
- **Enigmas:** um relógio parado, um cravo e três torneiras dão as chaves das portas trancadas. As pistas estão nos papéis da casa.
- **Investigar:** cada senhora só descansa quando lhe dizes o nome certo. Há cinco memórias escondidas que vão contar para o final.
- **A fuga:** o capítulo acaba com a galeria inteira para atravessar, com sete cobertos à espera.
- **O resto:** gravação automática, três dificuldades, caderno com o que já leste, legendas dos sons e comandos para telemóvel.

## Comandos

| | Computador | Telemóvel |
| --- | --- | --- |
| Andar | `W` `A` `S` `D` | Manípulo à esquerda |
| Olhar | Rato, depois de clicar uma vez, ou setas | Arrastar o dedo |
| Correr | `Shift` | Botão Correr |
| Pegar, ler, abrir | `E` ou clicar | Botão Agir |
| Rodar a peça no restauro | `R` | Botão Rodar |
| Olhar para trás no restauro e nos enigmas | `Espaço`, sem largar | Botão, sem largar |
| Missões, mapa e caderno | `Tab`, `Esc` ou `P` | Botão Missões |

## O design

- Só há duas luzes: a vela, quente, e a Lua, fria. O azul dos painéis só aparece onde bate o luar.
- Os painéis são pintados por código, um a um, com paisagem, figura, cercadura e azulejos partidos.
- No restauro, a sombra dela cresce por cima do painel à medida que se aproxima, para também se jogar sem som.
- Não há ficheiros de áudio. O vento, os passos, os gemidos e a loiça a raspar são gerados no momento, e o que se arrasta ouve-se do sítio certo. As cordas agudas crescem quando uma figura se aproxima.
- Há trovoada, chuva nas janelas, nevoeiro junto ao chão, pó no ar e marcas nas paredes. Com movimento reduzido no sistema, a câmara não abana e os clarões são suaves.
- Na sala dos espelhos há reflexos verdadeiros. O teu não aparece.

## Capturas

| | |
| --- | --- |
| ![O atelier, o único sítio seguro](docs/atelier.jpg) | ![A sala de jantar, com o relógio parado](docs/jantar.jpg) |
| ![D. Mariana no quarto das crianças](docs/quarto.jpg) | ![Os reflexos na sala dos espelhos](docs/espelhos.jpg) |
| ![A fuga pela galeria](docs/fuga.jpg) | ![Apanhada por D. Leonor](docs/apanhada.jpg) |
| ![As missões e o mapa](docs/missoes.jpg) | ![A sala de música](docs/musica.jpg) |
| ![O restauro de um painel](docs/restauro.jpg) | ![A mão que procura na gaveta](docs/procurar.jpg) |
| ![A estufa, com o tanque e as torneiras](docs/estufa.jpg) | ![A rouparia, entre lençóis estendidos](docs/rouparia.jpg) |
| ![D. Leonor no arquivo](docs/arquivo.jpg) | ![A galeria, com a vela na mão](docs/mao.jpg) |

![No telemóvel](docs/telemovel.jpg)

## Tecnologias

| Parte | O que usa |
| --- | --- |
| Jogo | three.js, JavaScript em módulos, Web Audio |
| Servidor | Node.js, Express 5, helmet com CSP sem scripts inline, compression, express-rate-limit |
| Gravação | `localStorage`, só no browser de quem joga. Não há contas |
| Testes | `node --test`: páginas, mapa, portas trancadas, alcance de todos os objetos e história |

## Lighthouse

Página inicial, medida em modo de produção. O jogo só é descarregado quando se carrega em Começar.

| | Desempenho | Acessibilidade | Boas práticas | SEO |
| --- | :-: | :-: | :-: | :-: |
| Telemóvel | 100 | 100 | 100 | 100 |
| Computador | 100 | 100 | 100 | 100 |

## Como pôr a correr

```bash
cd figuras
npm install
npm start
```

Abre em <http://localhost:3028>. Depois de mexer em `mundo/`, `npm run jogo` volta a criar o ficheiro do jogo, e `npm test` corre os testes.

| Endereço | O que devolve |
| --- | --- |
| `GET /` | Ecrã inicial e jogo |
| `GET /robots.txt`, `GET /sitemap.xml` | Ficheiros para os motores de busca |
