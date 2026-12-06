<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# Pilha

**Estúdio de marcas e sites em Lisboa (fictício), com os serviços em blocos que caem e se arrastam.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-d63aff?style=flat-square&logo=jsonwebtokens&logoColor=white)
![express-validator](https://img.shields.io/badge/Validação-express--validator-000000?style=flat-square&logo=express&logoColor=white)
![Matter.js](https://img.shields.io/badge/Física-Matter.js-e8402a?style=flat-square)
![Lighthouse](https://img.shields.io/badge/Lighthouse-97–100%20·%20100%20·%20100%20·%20100-0cce6b?style=flat-square&logo=lighthouse&logoColor=white)

[Funcionalidades](#-funcionalidades) · [Design](#-o-design) · [Capturas](#-capturas) · [Tecnologias](#-tecnologias) · [Lighthouse](#-seo-e-desempenho) · [Correr](#-como-pôr-a-correr) · [API](#-api)

</div>

<br>

![Página inicial: o título “Atira-nos um problema.” e a pilha de blocos no chão](docs/capa.jpg)

## 🧱 Sobre o projeto

Um estúdio inventado que faz marcas, sites, movimento, rótulos e livros. Tem páginas públicas, uma área de cliente para acompanhar o projeto e um painel do estúdio.

O estúdio, as pessoas, os clientes e os trabalhos são fictícios. As imagens dos trabalhos são composições em HTML e SVG convertidas para webp (`scripts/imagens`). Os dados ficam em memória, com datas calculadas a partir de hoje.

## ✨ Funcionalidades

**Quem visita**
- Sete blocos com física que caem, se arrastam e se atiram. Um toque abre o serviço; o "?" abre um trabalho ao calhas.
- Com teclado, cada bloco é um link e o espaço dá-lhe um pulo.
- Projetos em curso, trabalhos com filtro, serviços com prazo e preço, estúdio e diário.
- Briefing onde se escolhem os blocos e se conta o problema.

**Cliente**
- As seis fases do projeto numa fila de blocos.
- Provas para aprovar ou pedir alterações, com histórico.
- Mensagens com o estúdio.

**Estúdio**
- Pedidos de briefing e "aceitar e criar projeto" (cria também a conta do cliente).
- Mudar a fase, enviar provas e responder.
- Gerir os trabalhos publicados e o diário.

## 🎨 O design

A pilha é o site.

- Fundo creme pontilhado, título enorme em Archivo condensada e os serviços como blocos de cores e formas diferentes.
- Os blocos são corpos do [Matter.js](https://brm.io/matter-js/) com a forma do desenho, mas continuam a ser links normais. A física pára quando tudo assenta.
- As mesmas formas repetem-se nos filtros, no briefing, nas fases e no painel.
- Contornos pretos de 3 px e sombras duras, como papel recortado.
- Uma só letra: Archivo variável.
- Sem fotografias de pessoas: cada pessoa do estúdio é um bloco com as iniciais.
- Com `prefers-reduced-motion`, a pilha aparece já assente.

## 📸 Capturas

<table>
  <tr>
    <td width="50%"><img src="docs/trabalhos.jpg" alt="Lista de trabalhos"><br><sub><b>Trabalhos</b> · filtro por bloco e cartões que se endireitam</sub></td>
    <td width="50%"><img src="docs/trabalho.jpg" alt="Página de um trabalho"><br><sub><b>Um trabalho</b> · capa, texto, pormenores e o próximo</sub></td>
  </tr>
  <tr>
    <td><img src="docs/servicos.jpg" alt="Serviços"><br><sub><b>Serviços</b> · cinco blocos, o que inclui, prazo e preço</sub></td>
    <td><img src="docs/contacto.jpg" alt="Contacto"><br><sub><b>Briefing</b> · escolher os blocos e contar o problema</sub></td>
  </tr>
  <tr>
    <td><img src="docs/cliente.jpg" alt="Área de cliente"><br><sub><b>Área de cliente</b> · fases, provas para aprovar e mensagens</sub></td>
    <td><img src="docs/painel.jpg" alt="Painel do estúdio"><br><sub><b>Painel</b> · pedidos de briefing, aceitar e criar projeto</sub></td>
  </tr>
  <tr>
    <td><img src="docs/painel-projeto.jpg" alt="Projeto no painel"><br><sub><b>Projeto no painel</b> · fase, provas e mensagens com o cliente</sub></td>
    <td><img src="docs/estudio.jpg" alt="Estúdio"><br><sub><b>Estúdio</b> · as pessoas como blocos e as seis fases</sub></td>
  </tr>
</table>

<p align="center"><img src="docs/telemovel.jpg" alt="A pilha no telemóvel" width="260"> <img src="docs/telemovel-trabalho.jpg" alt="Um trabalho no telemóvel" width="260"> <img src="docs/telemovel-cliente.jpg" alt="Área de cliente no telemóvel" width="260"></p>

## 🛠️ Tecnologias

- Node.js 22+ e Express 5 em ES Modules, páginas geradas no servidor.
- JWT de 15 minutos e refresh token `httpOnly` com rotação; perfis `cliente` e `estudio`.
- express-validator, helmet com CSP, express-rate-limit, bcryptjs.
- Matter.js carregado só na página inicial.
- Dados em memória com repositórios.
- Imagens webp com `srcset` e a principal pré-carregada.
- Testes com `node:test` (`npm test`).

## 🚀 SEO e desempenho

Lighthouse (desempenho · acessibilidade · boas práticas · SEO):

| Página | Telemóvel | Computador |
| --- | :-: | :-: |
| Início (a pilha) | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Trabalhos | 97 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Um trabalho | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Serviços | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Um serviço | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Estúdio | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Diário | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Uma entrada do diário | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Contacto | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |

A página de entrar tem SEO 66 de propósito, porque leva `noindex`.

- Título, descrição, canonical, Open Graph e Twitter Card em todas as páginas.
- JSON-LD: `WebSite`, `ProfessionalService`, `Service`, `CreativeWork`, `BlogPosting`, `AboutPage`, `ContactPage`, `ItemList` e `BreadcrumbList`.
- `robots.txt` e `sitemap.xml`.
- Os blocos mexem-se só com `transform`, por isso não há saltos (CLS 0).

## ▶️ Como pôr a correr

```bash
npm install
cp .env.example .env
npm run dev
```

Abre em `http://localhost:3011`. Testes: `npm test`. Gerar as imagens de novo: `node scripts/imagens/gerar.mjs` (precisa do Chrome).

| Perfil | Email | Palavra-passe |
| --- | --- | --- |
| Cliente (site do teatro, provas por aprovar) | `teatro@cliente.exemplo` | `pilha-cliente-2026` |
| Cliente (rótulos de Natal) | `lota@cliente.exemplo` | `pilha-cliente-2026` |
| Cliente (marca a começar) | `sotao@cliente.exemplo` | `pilha-cliente-2026` |
| Estúdio | `ines@pilha.exemplo` | `pilha-estudio-2026` |
| Estúdio | `tomas@pilha.exemplo` | `pilha-estudio-2026` |

Os dados voltam ao início quando o servidor reinicia.

## 🔌 API

| Método | Rota | Quem | O que faz |
| --- | --- | --- | --- |
| `POST` | `/api/auth/login` | Todos | Entrar; devolve o token e põe o refresh token na cookie |
| `POST` | `/api/auth/refresh` | Com cookie | Renova a sessão e roda o refresh token |
| `POST` | `/api/auth/logout` | Com cookie | Termina a sessão |
| `GET` | `/api/auth/me` | Com sessão | Dados da conta |
| `PATCH` | `/api/auth/me/password` | Com sessão | Mudar a palavra-passe (termina as outras sessões) |
| `GET` | `/api/trabalhos?tipo=` | Público | Trabalhos publicados, filtráveis por serviço |
| `GET` | `/api/diario` | Público | Entradas publicadas do diário |
| `POST` | `/api/briefing` | Público | Enviar um pedido de orçamento; devolve a referência |
| `GET` | `/api/cliente/projetos` | Cliente | Os seus projetos, com fases, provas e mensagens |
| `POST` | `/api/cliente/provas/:id/decisao` | Cliente | Aprovar ou pedir alterações a uma prova |
| `POST` | `/api/cliente/projetos/:id/mensagens` | Cliente | Escrever ao estúdio |
| `POST` | `/api/cliente/projetos/:id/lidas` | Cliente | Marcar as mensagens como lidas |
| `GET` | `/api/estudio/opcoes` | Estúdio | Listas para os formulários do painel |
| `GET` | `/api/estudio/pedidos` | Estúdio | Pedidos de briefing |
| `PATCH` | `/api/estudio/pedidos/:id` | Estúdio | Mudar o estado e a nota interna |
| `POST` | `/api/estudio/pedidos/:id/aceitar` | Estúdio | Criar o projeto (e a conta do cliente, se não existir) |
| `GET` | `/api/estudio/projetos` | Estúdio | Todos os projetos |
| `PATCH` | `/api/estudio/projetos/:id/fase` | Estúdio | Mudar a fase |
| `POST` | `/api/estudio/projetos/:id/provas` | Estúdio | Enviar uma prova ao cliente |
| `POST` | `/api/estudio/projetos/:id/mensagens` | Estúdio | Responder ao cliente |
| `POST` | `/api/estudio/projetos/:id/lidas` | Estúdio | Marcar as mensagens como lidas |
| `GET` `POST` `PUT` `DELETE` | `/api/estudio/trabalhos[/:id]` | Estúdio | Gerir os trabalhos publicados |
| `GET` `POST` `PUT` `DELETE` | `/api/estudio/diario[/:id]` | Estúdio | Gerir o diário |
| `GET` | `/api/estudio/clientes` | Estúdio | Lista de clientes |

## 📁 Estrutura

```
pilha/
├── src/
│   ├── config/        # estúdio, serviços (forma e cor de cada bloco), fases, imagens
│   ├── data/seed.js   # dados fictícios com datas a partir de hoje
│   ├── repositories/  # repositórios em memória
│   ├── services/      # regras: autenticação, projetos, pedidos, conteúdos
│   ├── routes/        # API e páginas
│   ├── seo/           # cabeçalho e JSON-LD
│   └── views/         # HTML das páginas
├── public/
│   ├── css/           # base, componentes e um ficheiro por página (servidos juntos)
│   ├── js/            # módulos do browser; pages/pilha.js é a física da página inicial
│   ├── fonts/ img/
├── scripts/imagens/   # composições dos trabalhos e o gerador de webp
└── test/              # testes dos fluxos
```

<sub>Estúdio, pessoas, clientes e trabalhos fictícios. As imagens são composições originais feitas para este projeto. Archivo é distribuída pela Omnibus-Type sob a SIL Open Font License; Matter.js sob a licença MIT.</sub>
