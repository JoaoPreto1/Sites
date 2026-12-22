<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# Vaivém

**O Porto em 3D visto de cima: procura uma rua, voa até lá e vê o que há à volta.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![MapLibre](https://img.shields.io/badge/MapLibre_GL-6-396cb2?style=flat-square)
![three.js](https://img.shields.io/badge/three.js-0.188-c35f3a?style=flat-square&logo=threedotjs&logoColor=white)
![Testes](https://img.shields.io/badge/testes-9_a_passar-1f8a4c?style=flat-square)

</div>

![O Porto visto de cima, com telhados de telha, o Douro e a Ponte Luiz I](docs/capa.jpg)

> As ruas, os lugares e a planta dos edifícios são verdadeiros e vêm do OpenStreetMap. A cor das fachadas, os telhados, as janelas e a posição das árvores são gerados pelo site, não são os reais.

## Funcionalidades

- Procurar entre 2269 ruas e 1530 lugares do concelho, mesmo com abreviaturas ou erros ("av boavista").
- Abrir a ficha de uma rua: comprimento aproximado, ruas que cruza e o que há perto. Também dá para tocar numa rua no mapa.
- Mostrar miradouros, estações, museus, jardins, igrejas e mercados.
- Voar até sete sítios da cidade, ou fazer o passeio por todos.
- Ver de cima ou inclinado, de dia ou de noite, e encontrar onde estou.

Ainda não mostra autocarros, metro nem comboios. É o passo seguinte.

## O design

- As cores são as da cidade: telha, granito, calçada, jardins e o azul do Douro.
- Cada casa é feita a partir da planta verdadeira, com telhado de águas, fachada, janelas e portas. À noite, algumas janelas acendem.
- As ruas têm passeio e asfalto, e as maiores têm o traço ao meio.
- Cinco pontes, a Casa da Música, o Dragão e o Pavilhão Rosa Mota foram desenhados à parte, em versão simplificada.
- O azul forte só marca o que está escolhido.

## Capturas

| Computador | Telemóvel |
| --- | --- |
| ![Torre dos Clérigos e os telhados da Baixa](docs/clerigos.jpg) | ![Página inicial no telemóvel](docs/inicio-tel.jpg) |
| ![Rua das Flores marcada a azul, com a ficha ao lado](docs/rua.jpg) | ![Rua de Cedofeita no telemóvel](docs/rua-tel.jpg) |

| De noite | Jardins do Palácio de Cristal |
| --- | --- |
| ![A Baixa à noite com janelas acesas](docs/noite.jpg) | ![Árvores à volta do Pavilhão Rosa Mota](docs/jardins.jpg) |

## Tecnologias

- Node.js 22+ e Express 5 em ES Modules, páginas geradas no servidor.
- MapLibre GL para o mapa e o relevo, three.js para as casas, as árvores e os monumentos.
- As casas são construídas num processo à parte (Web Worker), só para a zona que se está a ver.
- helmet com CSP sem scripts inline, express-validator, express-rate-limit e compression.
- Mapa do OpenFreeMap e relevo dos Terrain Tiles. É preciso internet para os carregar.

## Lighthouse

Desempenho, acessibilidade, boas práticas e SEO. Lighthouse 12, medido a 22 dez 2026 com o servidor local. Primeiro aparece uma imagem da cidade; o 3D arranca ao primeiro gesto ou passados 3,5 segundos.

| Página | Telemóvel | Computador |
| --- | :-: | :-: |
| Início | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Rua das Flores | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |

## Como pôr a correr

```bash
cd vaivem
npm install
npm run dev        # http://localhost:3022
npm test
```

`npm run dados` volta a recolher as ruas e os lugares. Não há contas nem palavras-passe.

## API

| Método | Caminho | O que devolve |
| --- | --- | --- |
| GET | `/api/pesquisa?q=flores` | Ruas e lugares que combinam com o texto |
| GET | `/api/perto?lng=-8.61&lat=41.14` | A rua mais próxima de um ponto |
| GET | `/api/grupos/:grupo` | Os lugares de um grupo, como os museus |
| GET | `/api/rua/:id` e `/api/lugar/:id` | A ficha e o desenho no mapa |

Dados do mapa © [contribuidores do OpenStreetMap](https://www.openstreetmap.org/copyright), licença ODbL.
