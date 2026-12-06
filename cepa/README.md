<div align="center">

<img src="public/favicon.svg" alt="Cepa" width="72">

# Cepa

**Garrafeira no Porto, desenhada como uma carta de vinhos impressa.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-d63aff?style=flat-square&logo=jsonwebtokens&logoColor=white)
![express-validator](https://img.shields.io/badge/Validação-express--validator-000000?style=flat-square&logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-f7df1e?style=flat-square&logo=javascript&logoColor=black)
![Lighthouse](https://img.shields.io/badge/Lighthouse-97%2B%20·%20100%20·%20100%20·%20100-0cce6b?style=flat-square&logo=lighthouse&logoColor=white)

[Funcionalidades](#-funcionalidades) · [Design](#-o-design) · [Capturas](#-capturas) · [Tecnologias](#-tecnologias) · [Lighthouse](#-seo-e-desempenho) · [Correr](#-como-pôr-a-correr) · [API](#-api)

</div>

<br>

![Página inicial da Cepa](docs/capa.jpg)

## 🍷 Sobre o projeto

Loja online de uma garrafeira inventada que só vende vinho português de pequenos produtores. Tem a carta com notas de prova, os produtores, um clube com uma caixa por mês e provas na loja.

A página inicial começa com uma frase: *"Esta noite há polvo à lagareiro, somos quatro e cada garrafa pode custar até 20 €."* Cada parte é um menu e a sugestão de vinho muda à medida que se escolhe.

Os dados ficam em memória: 27 vinhos, 8 produtores, provas, encomendas e contas de exemplo.

## 🎨 O design

- Papel com grão, vinhos em colunas como numa carta de restaurante e um único tom de vinho.
- Newsreader e IBM Plex Mono, como num rótulo.
- As garrafas não são fotografias: são desenhadas em SVG a partir dos dados de cada vinho (formato, cor do vidro e rótulo).
- No telemóvel, o menu abre como uma folha de papel.

## ✨ Funcionalidades

**Quem visita**
- Sugestão de vinho para o jantar.
- Carta com filtros por tipo, região, prato e preço, em lista ou em prateleira.
- Página de cada vinho e de cada produtor.
- Provas com os lugares livres e o clube com a caixa do mês.

**Cliente** (só maiores de 18)
- Cesto com envio ou levantamento e desconto de sócio.
- Encomendas, reservas em provas e gestão da subscrição do clube.

**Garrafeira**
- Vendas, stock a acabar e estado das encomendas.
- Preços e stock editados na própria tabela, carta da semana.
- Convidados de cada prova e sócios do clube.

## 📸 Capturas

| A carta | Um vinho |
|---|---|
| ![A carta](docs/carta.jpg) | ![Um vinho](docs/vinho.jpg) |
| **Provas** | **Clube** |
| ![Provas](docs/provas.jpg) | ![Clube](docs/clube.jpg) |
| **Cesto** | **Entrar** |
| ![Cesto](docs/cesto.jpg) | ![Entrar](docs/entrar.jpg) |
| **A minha conta** | **Painel da garrafeira** |
| ![Conta](docs/conta.jpg) | ![Painel](docs/painel.jpg) |
| **Produtores** | **Página inicial completa** |
| ![Produtores](docs/produtores.jpg) | ![Página inicial](docs/inicio.jpg) |

### 📱 No telemóvel

Todas as páginas são responsivas (testadas de 360 px a 1920 px). No telemóvel o menu abre como uma folha de papel por cima da página.

<p align="center">
  <img src="docs/telemovel.jpg" alt="Página inicial no telemóvel" width="260">
  &nbsp;&nbsp;
  <img src="docs/menu-telemovel.jpg" alt="Menu no telemóvel" width="260">
</p>

## 🧰 Tecnologias

- Node.js 22+ e Express 5, páginas geradas no servidor.
- JWT com refresh token e bcryptjs.
- helmet com CSP, express-rate-limit, cors, compression.
- express-validator com mensagens em português.
- HTML, CSS e JavaScript sem build; os mesmos módulos desenham a carta no servidor e no browser.
- Garrafas e rótulos em SVG.

## 📈 SEO e desempenho

Lighthouse 12 (telemóvel com 4G lenta simulada / computador):

| Página | Desempenho | Acessibilidade | Boas práticas | SEO |
|---|:---:|:---:|:---:|:---:|
| Início | 98 / 100 | 100 | 100 | 100 |
| A carta | 100 / 100 | 100 | 100 | 100 |
| Vinho | 100 / 100 | 100 | 100 | 100 |
| Produtores | 100 / 100 | 100 | 100 | 100 |
| Provas | 97 / 100 | 100 | 100 | 100 |
| Clube | 100 / 100 | 100 | 100 | 100 |

- Título, descrição, `canonical`, Open Graph e Twitter Card em cada página e em cada vinho.
- JSON-LD: `LiquorStore`, `Product`, `Event`, `FAQPage` e `BreadcrumbList`.
- `sitemap.xml` a partir da carta e `robots.txt`.
- Os filtros da carta funcionam também sem JavaScript.
- Contraste AA, teclado e `prefers-reduced-motion`.

## 🚀 Como pôr a correr

```bash
cd cepa
npm install
cp .env.example .env
npm run dev
```

Abrir <http://localhost:3000>. Em produção, `npm start`.

Todas as contas usam a palavra-passe `cepa1234`:

| Email | Perfil | Para ver |
|---|---|---|
| `cliente@cepa.pt` | Cliente | Encomendas e reservas em provas |
| `socio@cepa.pt` | Sócio do clube | Desconto de 10% e subscrição |
| `admin@cepa.pt` | Garrafeira | Painel |

Os dados voltam ao início quando o servidor reinicia.

## 🔌 API

Todas as rotas começam por `/api`. As marcadas com 🔒 precisam do cabeçalho `Authorization: Bearer <accessToken>`.

<details>
<summary><strong>Autenticação</strong></summary>

| Método | Rota | Descrição |
|---|---|---|
| POST | `/auth/register` | Criar conta (com data de nascimento, só maiores de 18) |
| POST | `/auth/login` | Entrar |
| POST | `/auth/refresh` | Novo access token a partir do cookie de refresh |
| POST | `/auth/logout` | Terminar sessão |
| GET / PATCH | `/auth/me` 🔒 | Ver e editar dados e morada |
| PATCH | `/auth/me/password` 🔒 | Mudar a palavra-passe |

</details>

<details>
<summary><strong>Carta</strong></summary>

| Método | Rota | Descrição |
|---|---|---|
| GET | `/catalog` | Tipos, regiões e pratos, com contagens |
| GET | `/wines?tipo&regiao&prato&ate&q&ordem` | Lista de vinhos com filtros |
| GET | `/wines/pairing?prato&pessoas&orcamento` | Sugestão de vinhos para um prato |
| GET | `/wines/:slug` | Detalhe, produtor e vinhos relacionados |
| GET | `/producers` | Produtores |

</details>

<details>
<summary><strong>Encomendas</strong></summary>

| Método | Rota | Descrição |
|---|---|---|
| POST | `/orders/quote` | Calcular o cesto (com desconto de sócio se houver sessão) |
| GET | `/orders` 🔒 | As minhas encomendas |
| POST | `/orders` 🔒 | Encomendar (verifica stock e maioridade) |
| POST | `/orders/:id/cancel` 🔒 | Cancelar enquanto ainda não foi preparada |

</details>

<details>
<summary><strong>Provas e clube</strong></summary>

| Método | Rota | Descrição |
|---|---|---|
| GET | `/tastings` | Próximas provas com lugares livres |
| GET | `/tastings/mine` 🔒 | As minhas reservas |
| POST | `/tastings/:id/reservations` 🔒 | Reservar até 4 lugares |
| DELETE | `/tastings/reservations/:id` 🔒 | Cancelar reserva |
| GET | `/club` | Planos, caixa do mês e caixas anteriores |
| GET | `/club/me` 🔒 | A minha subscrição |
| POST | `/club` 🔒 | Aderir ao clube |
| PATCH | `/club/me` 🔒 | Mudar plano ou preferência, pausar, retomar ou cancelar |
| POST | `/newsletter` | Subscrever a newsletter |

</details>

<details>
<summary><strong>Painel</strong> (perfil <code>admin</code>)</summary>

| Método | Rota | Descrição |
|---|---|---|
| GET | `/admin/overview` 🔒 | Resumo de vendas, stock, sócios e próxima prova |
| GET | `/admin/orders?estado` 🔒 | Encomendas com cliente |
| PATCH | `/admin/orders/:id` 🔒 | Mudar o estado (cancelar devolve o stock) |
| GET | `/admin/wines` 🔒 | Vinhos com stock |
| PATCH | `/admin/wines/:id` 🔒 | Preço, stock, carta da semana e nota do escanção |
| GET | `/admin/tastings` 🔒 | Provas com lista de convidados |
| DELETE | `/admin/reservations/:id` 🔒 | Cancelar uma reserva |
| GET | `/admin/members` 🔒 | Sócios do clube |

</details>

Os erros de validação respondem com `400` e a lista de campos:

```json
{
  "error": "Há campos por corrigir",
  "details": [{ "field": "birthDate", "message": "Só vendemos vinho a maiores de 18 anos" }]
}
```
