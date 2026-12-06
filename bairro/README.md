<div align="center">

<img src="public/favicon.svg" alt="Bairro" width="72">

# Bairro

**Estúdio de design no Porto, com o site feito como um ambiente de trabalho antigo.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-d63aff?style=flat-square&logo=jsonwebtokens&logoColor=white)
![express-validator](https://img.shields.io/badge/Validação-express--validator-000000?style=flat-square&logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-f7df1e?style=flat-square&logo=javascript&logoColor=black)
![Lighthouse](https://img.shields.io/badge/Lighthouse-99%2B%20·%20100%20·%20100%20·%20100-0cce6b?style=flat-square&logo=lighthouse&logoColor=white)

[Funcionalidades](#-funcionalidades) · [Design](#️-o-ambiente-de-trabalho) · [Capturas](#-capturas) · [Tecnologias](#-tecnologias) · [Lighthouse](#-seo-e-desempenho) · [Correr](#-como-pôr-a-correr) · [API](#-api)

</div>

<br>

![Página inicial do Bairro, com as janelas de boas-vindas, equipa, projeto em destaque e bloco de notas](docs/capa.jpg)

## 🗂️ Sobre o projeto

Um estúdio inventado de três pessoas e um gato, na Rua do Almada. Faz marcas, sites, embalagens e cartazes para negócios pequenos.

Cada página abre como uma janela: o portefólio é um explorador de ficheiros, os preços são uma folha de cálculo que faz a conta, o orçamento pede-se num bloco de notas e há um caixote do lixo com as ideias más do estúdio.

Os dados ficam em memória, com 8 projetos, a equipa, vagas por mês e um trabalho em curso com provas e mensagens.

## ✨ Funcionalidades

**Quem visita**
- Janelas que se arrastam, minimizam e maximizam, com barra de tarefas.
- Explorador de projetos e visualizador com fotografias e paleta.
- Equipa e vagas de cada mês, processo num assistente de instalação.
- Folha de preços com estimativa e pedido de orçamento.

**Cliente**
- Progresso do projeto por fases.
- Aprovar provas ou pedir alterações.
- Mensagens, pedidos e faturas.

**Estúdio**
- Pedidos de orçamento e passar um pedido a trabalho.
- Mudar a fase de cada trabalho, enviar provas e responder.
- Publicar projetos e gerir as vagas.

## 🖥️ O ambiente de trabalho

- O servidor desenha a janela principal de cada página. Sem JavaScript, o site funciona como outro qualquer.
- Com JavaScript, os links abrem a página numa janela nova, sem recarregar. O endereço e o botão de voltar funcionam.
- O gestor de janelas está em `public/js/os/wm.js`. O botão **Arrumar** volta a pô-las em cascata.
- As janelas encolhem para caber no ecrã. Abaixo de 1024 px empilham-se.
- Cada janela só carrega o seu script quando abre.
- Ícones desenhados em CSS. A cor do fundo muda e fica guardada.
- Letra: Pixelify Sans e IBM Plex Mono.

## 📸 Capturas

| Várias janelas abertas | Projetos |
|---|---|
| ![Várias janelas abertas](docs/janelas.jpg) | ![Projetos](docs/projetos.jpg) |
| **Um projeto** | **Equipa e vagas** |
| ![Projeto](docs/projeto.jpg) | ![Equipa](docs/equipa.jpg) |
| **Folha de preços** | **Pedir orçamento** |
| ![Preços](docs/precos.jpg) | ![Orçamento](docs/orcamento.jpg) |
| **Como trabalhamos** | **Manifesto** |
| ![Como trabalhamos](docs/processo.jpg) | ![Manifesto](docs/manifesto.jpg) |
| **Ideias más** | **Entrar** |
| ![Lixo](docs/lixo.jpg) | ![Entrar](docs/entrar.jpg) |
| **Ficheiro não encontrado** | **O meu projeto** |
| ![Erro](docs/erro.jpg) | ![Conta](docs/conta.jpg) |
| **Provas** | **Mensagens** |
| ![Provas](docs/provas.jpg) | ![Mensagens](docs/mensagens.jpg) |
| **Gestor de tarefas** | **Trabalhos em curso** |
| ![Painel](docs/painel.jpg) | ![Trabalhos](docs/painel-trabalhos.jpg) |

### 📱 No telemóvel

Todas as páginas são responsivas (testadas de 360 px a 1920 px).

<p align="center">
  <img src="docs/telemovel.jpg" alt="Página inicial no telemóvel" width="240">
  &nbsp;
  <img src="docs/telemovel-projetos.jpg" alt="Projetos no telemóvel" width="240">
</p>

## 🧰 Tecnologias

- Node.js 22+ e Express 5, páginas geradas no servidor.
- JWT com refresh token e bcryptjs.
- helmet com CSP, express-rate-limit, cors, compression.
- express-validator com mensagens em português.
- HTML, CSS e JavaScript sem build. A conta dos preços é o mesmo módulo no servidor e no browser.

## 📈 SEO e desempenho

Lighthouse 12 (telemóvel com 4G lenta simulada / computador):

| Página | Desempenho | Acessibilidade | Boas práticas | SEO |
|---|:---:|:---:|:---:|:---:|
| Início | 99 / 100 | 100 | 100 | 100 |
| Projetos | 100 | 100 | 100 | 100 |
| Um projeto | 99 / 100 | 100 | 100 | 100 |
| Equipa | 100 / 100 | 100 | 100 | 100 |
| Preços | 100 / 100 | 100 | 100 | 100 |
| Como trabalhamos | 100 / 100 | 100 | 100 | 100 |
| Pedir orçamento | 100 | 100 | 100 | 100 |
| Manifesto | 100 | 100 | 100 | 100 |

- Título, descrição, `canonical`, Open Graph e Twitter Card em cada página.
- JSON-LD: `ProfessionalService`, `CreativeWork`, `HowTo`, `ItemList`, `AboutPage`, `OfferCatalog`, `FAQPage` e `BreadcrumbList`.
- `sitemap.xml` a partir dos projetos publicados e `robots.txt`.
- Duas fontes pequenas com `font-display: optional`, imagens com `srcset` e a principal pré-carregada.
- Contraste AA, teclado e `prefers-reduced-motion`.

## 🚀 Como pôr a correr

```bash
cd bairro
npm install
cp .env.example .env
npm run dev
```

Abrir <http://localhost:3005>. Em produção, `npm start`.

Todas as contas usam a palavra-passe `bairro123`:

| Email | Perfil | Para ver |
|---|---|---|
| `cliente@bairro.pt` | Cliente | Projeto na fase de esboços, com duas provas à espera |
| `admin@bairro.pt` | Estúdio | Gestor de tarefas |

Os dados voltam ao início quando o servidor reinicia.

## 🔌 API

Todas as rotas começam por `/api`. As marcadas com 🔒 precisam do cabeçalho `Authorization: Bearer <accessToken>`.

<details>
<summary><strong>Autenticação</strong></summary>

| Método | Rota | Descrição |
|---|---|---|
| POST | `/auth/register` | Criar conta (junta os pedidos feitos com o mesmo email) |
| POST | `/auth/login` | Entrar |
| POST | `/auth/refresh` | Novo access token a partir do cookie de refresh |
| POST | `/auth/logout` | Terminar sessão |
| GET / PATCH | `/auth/me` 🔒 | Ver e editar nome, negócio e telefone |
| PATCH | `/auth/me/password` 🔒 | Mudar a palavra-passe |

</details>

<details>
<summary><strong>Estúdio e orçamentos</strong></summary>

| Método | Rota | Descrição |
|---|---|---|
| GET | `/projetos?categoria` | Projetos publicados e contagem por categoria |
| GET | `/projetos/:slug` | Projeto com imagens, texto, paleta e vizinhos |
| GET | `/equipa` | Equipa e vagas dos próximos meses |
| GET | `/servicos` | Serviços, extras e valores aproximados |
| POST | `/orcamento/estimativa` | Estimativa para uma lista de serviços e extras |
| POST | `/pedidos` | Pedido de orçamento (com ou sem sessão, limite por hora) |
| GET | `/pedidos/meus` 🔒 | Os meus pedidos |

</details>

<details>
<summary><strong>Trabalhos</strong></summary>

| Método | Rota | Descrição |
|---|---|---|
| GET | `/trabalhos` 🔒 | Os meus trabalhos, com fases, provas, mensagens e faturas |
| GET | `/trabalhos/:id` 🔒 | Um trabalho |
| PATCH | `/trabalhos/:id/provas/:proofId` 🔒 | Aprovar ou pedir alterações (com comentário) |
| POST | `/trabalhos/:id/mensagens` 🔒 | Enviar mensagem |

</details>

<details>
<summary><strong>Painel do estúdio</strong> (só perfil <code>admin</code>)</summary>

| Método | Rota | Descrição |
|---|---|---|
| GET | `/admin/resumo` 🔒 | Pedidos novos, trabalhos em curso, provas à espera e próxima vaga |
| GET | `/admin/pedidos?estado` 🔒 | Pedidos de orçamento |
| PATCH | `/admin/pedidos/:id` 🔒 | Mudar estado ou nota |
| POST | `/admin/pedidos/:id/trabalho` 🔒 | Passar um pedido a trabalho (o cliente precisa de conta) |
| GET | `/admin/trabalhos` 🔒 | Todos os trabalhos |
| PATCH | `/admin/trabalhos/:id` 🔒 | Mudar a fase |
| POST | `/admin/trabalhos/:id/provas` 🔒 | Enviar uma prova ao cliente |
| GET / PATCH | `/admin/projetos[/:id]` 🔒 | Publicar e destacar projetos |
| GET / PATCH | `/admin/vagas[/:id]` 🔒 | Vagas de cada mês |

</details>
