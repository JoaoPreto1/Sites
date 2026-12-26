<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# A Sala das Figuras

**Um jogo de terror em 3D, na primeira pessoa. Três níveis, três monstros e uma regra para cada um.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-0.188-1b3f91?style=flat-square&logo=threedotjs&logoColor=white)
![Testes](https://img.shields.io/badge/testes-13_a_passar-1f8a4c?style=flat-square)
![Níveis](https://img.shields.io/badge/níveis-3-c99a2e?style=flat-square)

</div>

![Ecrã inicial: a galeria à noite, com a Noiva de Loiça à frente](docs/capa.jpg)

> O palácio, as pessoas e a história são inventados.

## A história

Inês restaura azulejos. Em 1987 é contratada para recuperar sozinha a galeria do Palácio Avelar, em sete noites. O contrato pede-lhe que conte as figuras todas as manhãs. Têm de ser sempre doze.

O [guião](GUIAO.md) tem a história completa e os três finais. **Conta tudo**, por isso lê só se não fores jogar.

## Os três níveis

| | Mapa | Monstro | A regra | O objetivo |
| --- | --- | --- | --- | --- |
| 1 | **O Palácio**, com onze divisões | **A Noiva de Loiça** | Só anda quando não a vês | Reparar quatro painéis, descobrir três nomes e fugir pela galeria |
| 2 | **As Caves**, com dez divisões | **O Avesso** | É cego e caça pelo som | Encontrar o cabo de ferro, rodar três manivelas ruidosas e correr para o portão |
| 3 | **O Cemitério**, ao ar livre, e a capela | **A Viúva** | Segue a luz da vela | Acender as lamparinas dos quatro filhos e escolher um de três finais |

A história segue por esta ordem, mas no menu **Níveis** pode abrir-se qualquer um.

### 1. O Palácio

- **A Noiva e as cópias:** há onze cópias, quase uma por sala, e a verdadeira persegue-te pela casa. Todas matam pelas costas. Cada nome certo abre um pouco mais a cara da Noiva.
- **Azulejos escondidos:** há 30 sítios onde procurar, e 16 azulejos mudam de lugar em cada jogo novo. A única pista é uma charada.
- **O restauro:** arrastas a peça para o buraco e rodas até encaixar, de costas para a sala. Podes parar e olhar por cima do ombro.
- **Enigmas:** um relógio parado, um cravo e três torneiras dão as chaves das portas trancadas.

### 2. As Caves

- **O barulho conta:** um medidor mostra o que fazes ouvir. Correr e pisar loiça partida chama o Avesso.
- **Enganá-lo:** apanhas pratos e atira-los para longe, ou escondes-te num armário até ele desistir.
- **As manivelas:** chiam enquanto as rodas. Podes parar a meio, esconder-te e voltar.
- **A chave da carvoaria:** está numa pipa. O ano certo sai de contas espalhadas por dois papéis.

### 3. O Cemitério

- **A vela denuncia-te:** precisas dela para ler as campas, mas a Viúva vê-a ao longe. Apagas e acendes quando quiseres.
- **Doze campas com nome:** mudam de sítio em cada jogo novo, e só quatro são dos filhos dela. Acender a errada chama-a.
- **Os finais:** um deles só se abre com seis das nove memórias escondidas nos três níveis.

### Em todos

- **Ser apanhado:** a câmara vira-se à força e o monstro atira-se a ti. Não perdes o que já fizeste, e a partir da segunda vez podes saltar a cena.
- **Missões e mapa:** `Tab` pára o jogo e mostra a regra do nível, o que falta fazer, as pistas e a planta.
- **O resto:** gravação automática por nível, três dificuldades, caderno com o que já leste, legendas dos sons e comandos para telemóvel.

## Comandos

| | Computador | Telemóvel |
| --- | --- | --- |
| Andar | `W` `A` `S` `D` | Manípulo à esquerda |
| Olhar | Rato, depois de clicar uma vez, ou setas | Arrastar o dedo |
| Correr | `Shift` | Botão Correr |
| Andar devagar (níveis 2 e 3) | `C`, sem largar | Botão Devagar |
| Atirar um prato (nível 2) | `Q` | Botão Atirar |
| Apagar e acender a vela (nível 3) | `F` | Botão Vela |
| Pegar, ler, abrir | `E` ou clicar | Botão Agir |
| Rodar a peça no restauro | `R` | Botão Rodar |
| Olhar para trás no restauro e nos enigmas | `Espaço`, sem largar | Botão, sem largar |
| Missões, mapa e caderno | `Tab`, `Esc` ou `P` | Botão Missões |

## O design

- Cada nível tem a sua luz: a vela e o luar no palácio, as brasas nas caves e a Lua cheia no cemitério.
- Os três monstros são esculpidos por código, com pele, dentes e ossos próprios. `npm run monstros` volta a criá-los.
- Os painéis são pintados por código, um a um, com paisagem, figura, cercadura e azulejos partidos.
- No restauro, a sombra dela cresce por cima do painel à medida que se aproxima, para também se jogar sem som.
- Não há ficheiros de áudio. O vento, os passos, os gemidos e a loiça a raspar são gerados no momento, e o que se arrasta ouve-se do sítio certo. As cordas agudas crescem quando uma figura se aproxima.
- Há trovoada, chuva nas janelas, nevoeiro junto ao chão, pó no ar e marcas nas paredes. Com movimento reduzido no sistema, a câmara não abana e os clarões são suaves.
- Na sala dos espelhos há reflexos verdadeiros. O teu não aparece.

## Capturas

| | |
| --- | --- |
| ![A escolha de níveis](docs/niveis.jpg) | ![A Noiva de Loiça, com a cara aberta](docs/noiva.jpg) |
| ![O Avesso na passagem das caves](docs/avesso.jpg) | ![A Viúva entre os jazigos](docs/viuva.jpg) |
| ![A galeria, com a vela na mão](docs/mao.jpg) | ![A fuga pela galeria](docs/fuga.jpg) |
| ![O restauro de um painel](docs/restauro.jpg) | ![A mão que procura na gaveta](docs/procurar.jpg) |
| ![A Noiva no quarto das crianças](docs/quarto.jpg) | ![Os reflexos na sala dos espelhos](docs/espelhos.jpg) |
| ![O atelier, onde estás a salvo](docs/atelier.jpg) | ![A sala de jantar, com o relógio parado](docs/jantar.jpg) |
| ![A sala de música](docs/musica.jpg) | ![A estufa, com o tanque e as torneiras](docs/estufa.jpg) |
| ![A rouparia, entre lençóis estendidos](docs/rouparia.jpg) | ![A Noiva no arquivo](docs/arquivo.jpg) |
| ![A cozinha das caves](docs/cozinha.jpg) | ![A adega, com as pipas datadas](docs/adega.jpg) |
| ![A fornalha](docs/fornalha.jpg) | ![Dentro do armário, a ver pelas frestas](docs/armario.jpg) |
| ![O cemitério ao luar](docs/cemiterio.jpg) | ![Uma campa lida à luz da vela](docs/campa.jpg) |
| ![A capela e o último painel](docs/capela.jpg) | ![Apanhada pela Noiva](docs/apanhada.jpg) |

![No telemóvel](docs/telemovel.jpg)

## Tecnologias

| Parte | O que usa |
| --- | --- |
| Jogo | three.js, JavaScript em módulos, Web Audio |
| Servidor | Node.js, Express 5, helmet com CSP sem scripts inline, compression, express-rate-limit |
| Gravação | `localStorage`, só no browser de quem joga. Não há contas |
| Testes | `node --test`: páginas, os três mapas, portas trancadas, alcance de todos os objetos e história |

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
