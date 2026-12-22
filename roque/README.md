<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# Roque

**Clube de xadrez em Braga: torneio com emparelhamento automático, partidas para rever num tabuleiro 3D, aulas e mesas para reservar.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-0.187-2b3cff?style=flat-square&logo=threedotjs&logoColor=white)
![Testes](https://img.shields.io/badge/testes-12_a_passar-1f8a4c?style=flat-square)

</div>

![Página inicial: o lance Td8# em letras gigantes e o tabuleiro 3D com o mate da partida da Ópera](docs/capa.jpg)

> Projeto fictício de demonstração. O clube, os sócios, a morada e os contactos (`.exemplo`) são inventados. As seis partidas da biblioteca são verdadeiras. Os dados ficam em memória e voltam ao início quando o servidor reinicia.

## Funcionalidades

**Quem visita**

- Rever partidas lance a lance no tabuleiro 3D, com os botões, a lista de lances ou as setas do teclado.
- Ver o torneio: a posição de cada mesa, o quadro com as cores de cada jogo e as rondas anteriores.
- Ver o Elo de cada sócio e calcular quantos pontos estão em jogo entre duas pessoas.
- Guardar uma mesa sem conta e cancelar com o código.
- Resolver mates num lance, com o rato, o dedo ou o teclado.

**Sócios**

- Escrever o resultado da partida. O adversário confirma na conta dele e só então conta.
- Guardar partidas: jogar os lances no tabuleiro ou colar o texto. O site recusa lances impossíveis.
- Inscrever-se em torneios e aulas, e gerir as mesas guardadas.

**Direção**

- Lançar resultados em falta. Com o último, a ronda seguinte fica emparelhada.
- Fechar inscrições e começar um torneio, publicar partidas dos sócios, ver mesas e aulas.

## Regras do torneio

- Sistema suíço: joga-se contra quem tem pontos parecidos e nunca duas vezes contra a mesma pessoa.
- As cores alternam. Com número ímpar, folga quem tem menos pontos e ainda não folgou.
- Desempate por Buchholz, depois vitórias, depois Elo. O Elo usa K = 20.

É uma versão simplificada, não o regulamento oficial da FIDE.

## O design

- O título da página é o lance que está no tabuleiro e muda com ele.
- Preto, branco e um azul (`#2b3cff`), que marca sempre a mesma coisa: o que acabou de mexer ou está escolhido.
- Uma só letra, Archivo, do estreito ao muito largo.
- As peças são torneadas em código, sem modelos descarregados. Até alguém mexer na página aparece uma imagem da mesma posição, e só depois arranca o 3D.
- A planta da sala é um tabuleiro de doze casas.

## Capturas

| Computador | Telemóvel |
| --- | --- |
| ![Partida do século no tabuleiro 3D](docs/partida-pc.jpg) | ![Página inicial no telemóvel](docs/inicio-tel.jpg) |
| ![Reservar mesa: noites, planta da sala e dados](docs/mesas-pc.jpg) | ![Torneio no telemóvel](docs/torneio-tel.jpg) |
| ![Conta de um sócio com um resultado por confirmar](docs/conta-pc.jpg) | ![Mate num lance no telemóvel](docs/aulas-tel.jpg) |
| ![Painel da direção com os resultados da ronda](docs/direcao-pc.jpg) | ![Painel da direção no telemóvel](docs/direcao-tel.jpg) |

<details>
<summary>Páginas completas</summary>

![Página inicial completa](docs/inicio-pc.jpg)

![Torneio completo](docs/torneio-pc.jpg)

</details>

## Tecnologias

- Node.js 22+ e Express 5 em ES Modules, páginas geradas no servidor e um módulo JS por página.
- As regras do xadrez estão num só módulo, usado pelo servidor e pelo browser.
- JWT de 15 minutos e refresh token em cookie `httpOnly`, com rotação.
- helmet com CSP sem scripts inline, express-validator, express-rate-limit e compression.
- Testes com `node:test`: contagem de posições possíveis, partidas históricas, emparelhamento, Elo, sessões, permissões e reservas.

## Lighthouse

Desempenho, acessibilidade, boas práticas e SEO. Lighthouse 12, medido a 22 dez 2026 com o servidor local. O telemóvel simula uma ligação 4G lenta.

| Página | Telemóvel | Computador |
| --- | :-: | :-: |
| Início | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Torneio | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Classificação | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Partidas | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Uma partida | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Aulas | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Mesas | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Fazer-me sócio | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Entrar | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |

A medição apanha a imagem inicial. O 3D só arranca com o primeiro movimento, por isso não entra nestes valores.

## Como pôr a correr

```bash
cd roque
npm install
npm run dev        # http://localhost:3021
npm test
```

Em produção, copiar `.env.example` para `.env` e definir `SITE_URL` (https) e os dois segredos JWT.

**Contas de teste** (palavra-passe `roque-demo-2026`)

| Perfil | Email | O que tem para ver |
| --- | --- | --- |
| Sócia | `ines@roque.exemplo` | Lidera o torneio, com a partida da ronda 4 por acabar |
| Sócio | `ivo@roque.exemplo` | Um resultado por confirmar |
| Direção | `direcao@roque.exemplo` | Resultados, partidas por publicar, mesas e aulas |

## API

| Método | Rota | Quem | O que faz |
| --- | --- | --- | --- |
| `POST` | `/api/auth/registar`, `/login`, `/refresh`, `/logout` | Público | Conta e sessão |
| `GET` | `/api/auth/me` | Conta | A própria conta |
| `PATCH` | `/api/auth/me/password` | Conta | Mudar a palavra-passe |
| `GET` | `/api/torneios/:id` | Público | Torneio com tabela e jogos |
| `GET` | `/api/classificacao` | Público | Elo dos sócios |
| `GET` | `/api/partidas` | Público | Partidas publicadas |
| `GET` | `/api/aulas` | Público | Aulas e lugares livres |
| `GET` | `/api/mesas` | Público | Próximas noites e estado das mesas |
| `POST` | `/api/mesas` | Público | Guardar mesa |
| `POST` | `/api/mesas/cancelar` | Público | Cancelar com o código |
| `GET` | `/api/eu` | Sócio | Dados da conta |
| `POST` | `/api/eu/mesas` | Sócio | Guardar mesa na conta |
| `DELETE` | `/api/mesas/:id` | Dono ou direção | Libertar mesa |
| `POST` | `/api/jogos/:id/resultado` | Jogadores ou direção | Escrever ou confirmar resultado |
| `POST` | `/api/torneios/:id/inscricao` | Sócio | Inscrever ou desistir |
| `POST` | `/api/partidas` | Sócio | Guardar partida |
| `DELETE` | `/api/partidas/:id` | Dono ou direção | Apagar partida |
| `POST` | `/api/aulas/:id/inscricao` | Sócio | Inscrever numa aula |
| `DELETE` | `/api/inscricoes/:id` | Dono ou direção | Sair de uma aula |
| `GET` | `/api/direcao` | Direção | Dados do painel |
| `POST` | `/api/torneios/:id/comecar` | Direção | Fechar inscrições e emparelhar |
| `POST` | `/api/partidas/:id/publicar` | Direção | Publicar partida |
