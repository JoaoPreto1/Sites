<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# Boreal

**Um vale do Ártico em 3D para explorar a pé ou como uma coruja: a aurora, o gelo que canta, as pegadas da raposa e a noite polar.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-0.188-8fefbf?style=flat-square&logo=threedotjs&logoColor=white)
![Testes](https://img.shields.io/badge/testes-6_a_passar-1f8a4c?style=flat-square)

</div>

![Página inicial: a cabana com as luzes acesas, a fogueira e a aurora por cima das montanhas](docs/capa.jpg)

> O vale é inventado. Os factos sobre a aurora, o gelo e os animais têm a fonte indicada em cada ficha e na página de créditos. As contas e as mensagens do lago são fictícias, ficam em memória e voltam ao início quando o servidor reinicia.

## Funcionalidades

**Quem visita**

- Andar pela neve, saltar e correr, ou levantar voo como uma coruja.
- Descobrir oito sítios, cada um com uma ficha curta: a cabana, a fogueira, a aurora, as pegadas, o lago gelado, a floresta, a noite polar e as lanternas.
- Mexer nas coisas: apagar as luzes da cabana, mudar a força do vento solar e ver a aurora responder, espreitar pelo telescópio, bater no gelo.
- Acender uma lanterna na margem do lago com uma mensagem.
- Ler tudo em texto, sem abrir o 3D.

**Com conta**

- Um caderno com os sítios já vistos e notas próprias.

**Quem guarda o lago**

- Aprovar, tirar ou apagar as mensagens das lanternas.

## Como te moves

| | Computador | Telemóvel |
| --- | --- | --- |
| Andar ou dirigir o voo | `W` `A` `S` `D` | Manípulo à esquerda |
| Olhar | Mexer o rato, depois de clicar uma vez (`Esc` solta-o), ou setas | Arrastar o dedo |
| Saltar, correr | `Espaço`, `Shift` | Botão à direita |
| Subir e descer a voar | `Espaço`, `C` | Botões à direita |
| Levantar voo e pousar | `F` | Botão no topo |
| Ver de perto | `E` ou clicar | Tocar |

A lista de sítios leva diretamente a cada um, sem ser preciso andar. Com "reduzir movimento" ligado no sistema, as animações são mais curtas.

## O design

- Noite fria, luz quente: tudo é azul e verde, menos a cabana, a fogueira e as lanternas, que chamam para perto.
- O vale, a cabana, a coruja, o fogo, a neve e a aurora são feitos em código. O som também, sem gravações.
- A lista do que há para ver é um caderno, que se vai preenchendo.

## Capturas

![A chegada ao vale, com os sítios assinalados](docs/andar.jpg)

*A chegada ao vale, com os sítios assinalados.*

![Ficha da aurora, com o telescópio e o vento solar](docs/ficha.jpg)

*Ficha da aurora, com o telescópio e o vento solar.*

![As lanternas na margem do lago](docs/ficha2.jpg)

*As lanternas na margem do lago.*

![A voar como uma coruja](docs/voar.jpg)

*A voar como uma coruja.*

![Página de quem guarda o lago](docs/painel.jpg)

*Página de quem guarda o lago.*

| Início | A andar | Ficha |
| --- | --- | --- |
| ![Página inicial no telemóvel](docs/tel1.jpg) | ![A andar no telemóvel, com o manípulo](docs/tel2.jpg) | ![Uma ficha aberta no telemóvel](docs/tel3.jpg) |

## Tecnologias

- Node.js 22+ e Express 5 em ES Modules, com páginas geradas no servidor.
- three.js, juntado num só ficheiro com esbuild. Só é descarregado quando se entra no 3D.
- Três níveis de imagem. No telemóvel começa no mais leve, e pode mudar-se no próprio ecrã.
- JWT de 15 minutos e refresh token em cookie `httpOnly`, com rotação.
- helmet com CSP sem scripts inline, express-validator, express-rate-limit e compression.
- Testes da API e das páginas com `node:test`.

As árvores, as rochas e as texturas vêm da [Poly Haven](https://polyhaven.com), com licença CC0. A lista completa está em `/creditos`.

## Lighthouse

Desempenho, acessibilidade, boas práticas e SEO. Lighthouse 13.9, medido a 24 dez 2026 com o servidor local em modo de produção.

| Página | Telemóvel | Computador |
| --- | :-: | :-: |
| Início | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Ficha da aurora | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |

A medição apanha as páginas, não o mundo em 3D, que só é descarregado quando se carrega em entrar. A fluidez do 3D foi vista num computador com placa gráfica. Num telemóvel verdadeiro ainda não foi medida.

## Como pôr a correr

```bash
cd boreal
npm install
npm run dev        # http://localhost:3025
npm test
npm run mundo      # só depois de mexer no 3D
```

Em produção, copiar `.env.example` para `.env` e definir `SITE_URL` (https) e os dois segredos JWT.

**Contas de teste** (palavra-passe `boreal-demo-2026`)

| Perfil | Email | O que tem para ver |
| --- | --- | --- |
| Visitante | `marta@boreal.exemplo` | Caderno e notas |
| Quem guarda o lago | `guarda@boreal.exemplo` | Mensagens por aprovar |

## API

| Método | Rota | Quem | O que faz |
| --- | --- | --- | --- |
| `POST` | `/api/auth/registar`, `/login`, `/refresh`, `/logout` | Público | Conta e sessão |
| `GET` | `/api/auth/me` | Conta | A própria conta |
| `GET` | `/api/lanternas` | Público | Mensagens acesas |
| `POST` | `/api/lanternas` | Público | Deixar uma mensagem, que fica por aprovar |
| `GET` | `/api/caderno` | Conta | Sítios vistos e notas |
| `POST` | `/api/caderno/vistos` | Conta | Guardar os sítios vistos |
| `POST` | `/api/caderno/notas` | Conta | Escrever uma nota |
| `DELETE` | `/api/caderno/notas/:id` | Conta | Apagar uma nota |
| `GET` | `/api/guarda/lanternas` | Guarda | Todas as mensagens |
| `PATCH` | `/api/guarda/lanternas/:id` | Guarda | Acender ou tirar do lago |
| `DELETE` | `/api/guarda/lanternas/:id` | Guarda | Apagar |
