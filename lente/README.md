<div align="center">

<img src="public/favicon.svg" alt="Lente Studio" width="72">

# Lente Studio

**Estúdio de fotografia e vídeo no Porto, com portefólio e galerias privadas para clientes.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-d63aff?style=flat-square&logo=jsonwebtokens&logoColor=white)
![express-validator](https://img.shields.io/badge/Validação-express--validator-000000?style=flat-square&logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-f7df1e?style=flat-square&logo=javascript&logoColor=black)
![Lighthouse](https://img.shields.io/badge/Lighthouse-97%2B%20·%20100%20·%20100%20·%20100-0cce6b?style=flat-square&logo=lighthouse&logoColor=white)

[Funcionalidades](#-funcionalidades) · [Design](#-o-design) · [Capturas](#-capturas) · [Tecnologias](#-tecnologias) · [Lighthouse](#-seo-e-desempenho) · [Correr](#-como-pôr-a-correr) · [API](#-api)

</div>

<br>

![Página inicial do Lente Studio](docs/capa.jpg)

## 📷 Sobre o projeto

Site de um estúdio inventado que fotografa moda, música, editorial e hotelaria. Mostra o portefólio, os serviços, a equipa e o espaço, e recebe pedidos de orçamento.

O mais importante é a área de cliente: cada cliente vê só as suas galerias, marca favoritas para retoque e descarrega o material quando o estúdio o liberta. Os dados ficam em memória.

## 🎨 O design

Escuro e editorial, para as fotografias mandarem. Playfair Display nos títulos, Manrope no texto, um só tom champanhe de destaque e grelhas com muito espaço. No telemóvel o menu abre em ecrã inteiro.

## ✨ Funcionalidades

**Quem visita**
- Portefólio com filtros, em grelha ou lista, e página de cada projeto.
- Serviços com preços de referência, equipa e espaço.
- Pedido de orçamento guiado e newsletter.

**Cliente**
- Vê só as suas galerias, com fotografias em ecrã inteiro.
- Marca favoritas e descarrega uma, as favoritas ou tudo.
- Aviso de quando a galeria expira.

**Estúdio**
- Pedidos de orçamento e o seu estado.
- Criar galerias, ativar o download, prolongar ou apagar.
- Criar acessos de clientes e publicar projetos.

## 📸 Capturas

| Trabalho | Projeto |
|---|---|
| ![Trabalho](docs/trabalho.jpg) | ![Projeto](docs/projeto.jpg) |
| **Serviços** | **Estúdio** |
| ![Serviços](docs/servicos.jpg) | ![Estúdio](docs/estudio.jpg) |
| **Pedir orçamento** | **Entrar** |
| ![Pedir orçamento](docs/orcamento.jpg) | ![Entrar](docs/entrar.jpg) |
| **As minhas galerias** | **Galeria privada** |
| ![Galerias](docs/galerias.jpg) | ![Galeria](docs/galeria.jpg) |
| **Painel do estúdio** | **Página inicial completa** |
| ![Painel](docs/painel.jpg) | ![Página inicial](docs/inicio.jpg) |

### 📱 No telemóvel

Todas as páginas são responsivas (testadas de 360 px a 1920 px). No telemóvel a navegação abre um menu em ecrã inteiro.

<p align="center">
  <img src="docs/telemovel.jpg" alt="Página inicial no telemóvel" width="260">
  &nbsp;&nbsp;
  <img src="docs/menu-telemovel.jpg" alt="Menu no telemóvel" width="260">
</p>

## 🧰 Tecnologias

- Node.js 22+ e Express 5.
- JWT com refresh token e bcryptjs.
- helmet com CSP, express-rate-limit, cors, compression.
- express-validator com mensagens em português.
- HTML, CSS e JavaScript sem build, com ícones SVG próprios.

## 📈 SEO e desempenho

Lighthouse 12 (telemóvel com 4G lenta simulada / computador):

| Página | Desempenho | Acessibilidade | Boas práticas | SEO |
|---|:---:|:---:|:---:|:---:|
| Início | 99 / 100 | 100 | 100 | 100 |
| Trabalho | 98 / 100 | 100 | 100 | 100 |
| Projeto | 99 / 100 | 100 | 100 | 100 |
| Serviços | 99 / 100 | 100 | 100 | 100 |
| Estúdio | 99 / 100 | 100 | 100 | 100 |
| Orçamento | 99 / 100 | 100 | 100 | 100 |

- Título, descrição, `canonical`, Open Graph e Twitter Card em cada página e projeto.
- JSON-LD: `ProfessionalService`, `CreativeWork`, `Service`, `FAQPage`, `AboutPage` e `BreadcrumbList`.
- `sitemap.xml` a partir dos projetos e `robots.txt`. Galerias e painel com `noindex`.
- Fontes com `preload`, imagens com `srcset` e a primeira pré-carregada.
- Contraste AA sobre o fundo escuro.

## 🚀 Como pôr a correr

```bash
cd lente
npm install
cp .env.example .env
npm run dev
```

Abrir <http://localhost:3000>. Em produção, `npm start`.

Todas as contas usam a palavra-passe `lente1234`:

| Email | Perfil | Abre em |
|---|---|---|
| `cliente@lente.pt` | Cliente (Atelier Nove) | 2 galerias, uma com download |
| `banda@lente.pt` | Cliente (Ruído Branco) | 1 galeria |
| `estudio@lente.pt` | Estúdio | Painel |

Não há registo público: as contas de cliente são criadas no painel. Os dados voltam ao início quando o servidor reinicia.

## 🔌 API

Todas as rotas começam por `/api`. As marcadas com 🔒 precisam do cabeçalho `Authorization: Bearer <accessToken>`.

<details>
<summary><strong>Autenticação</strong></summary>

| Método | Rota | Descrição |
|---|---|---|
| POST | `/auth/login` | Entrar |
| POST | `/auth/refresh` | Novo access token a partir do cookie de refresh |
| POST | `/auth/logout` | Terminar sessão |
| GET / PATCH | `/auth/me` 🔒 | Ver e editar os dados da conta |
| PATCH | `/auth/me/password` 🔒 | Mudar a palavra-passe |

</details>

<details>
<summary><strong>Portefólio e orçamentos</strong></summary>

| Método | Rota | Descrição |
|---|---|---|
| GET | `/projects?category&featured` | Projetos publicados e categorias |
| GET | `/projects/:slug` | Detalhe de um projeto e o seguinte |
| GET | `/services` | Serviços e preços de referência |
| GET | `/quotes/options` | Serviços e escalões de orçamento do formulário |
| POST | `/quotes` | Enviar pedido de orçamento |
| POST | `/newsletter` | Subscrever a newsletter |

</details>

<details>
<summary><strong>Galerias do cliente</strong></summary>

| Método | Rota | Descrição |
|---|---|---|
| GET | `/galleries` 🔒 | Galerias do cliente (o admin vê todas) |
| GET | `/galleries/:id` 🔒 | Fotografias de uma galeria |
| POST | `/galleries/:id/photos/:photoId/favorite` 🔒 | Marcar ou tirar das favoritas |
| POST | `/galleries/:id/download` 🔒 | Links em alta resolução (todas ou só algumas) |

</details>

<details>
<summary><strong>Painel do estúdio</strong> (só admin)</summary>

| Método | Rota | Descrição |
|---|---|---|
| GET | `/admin/overview` 🔒 | Números, últimos pedidos e galerias a expirar |
| GET / PATCH | `/admin/quotes[/:id]` 🔒 | Listar pedidos e mudar o estado |
| GET / POST | `/admin/clients` 🔒 | Listar e criar acessos de clientes |
| GET / POST | `/admin/galleries` 🔒 | Listar e criar galerias |
| PATCH / DELETE | `/admin/galleries/:id` 🔒 | Ativar download, prolongar ou apagar |
| GET / PATCH | `/admin/projects[/:id]` 🔒 | Publicar e destacar projetos |

</details>

### 🔐 Regras de acesso às galerias

- Um cliente só vê as suas galerias; as dos outros respondem como se não existissem.
- Depois da data de expiração a galeria fecha para o cliente, mas o estúdio continua a vê-la e pode prolongá-la.
- O download só funciona quando o estúdio o ativa; antes disso o cliente pode ver e escolher favoritas.
- O login usa access token de 15 minutos e refresh token de 7 dias num cookie `httpOnly`, renovado automaticamente.

## 📋 Antes de ir para produção

- [ ] Segredos JWT longos, `NODE_ENV=production` e `SITE_URL` com o domínio real
- [ ] HTTPS
- [ ] Fotografias num serviço de ficheiros e ZIP para "descarregar tudo"
- [ ] Emails ao cliente e ao estúdio
- [ ] Trocar as fotografias de exemplo pelo portefólio real

## 🙏 Créditos

Fotografias do [Unsplash](https://unsplash.com/license), de uso gratuito. Fontes Playfair Display e Manrope com licença [SIL Open Font License](https://openfontlicense.org).
