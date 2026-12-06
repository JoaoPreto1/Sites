<div align="center">

<img src="public/favicon.svg" alt="Fechadura" width="72">

# Fechadura

**Escape rooms no Porto, com um site que abre trancado.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-d63aff?style=flat-square&logo=jsonwebtokens&logoColor=white)
![express-validator](https://img.shields.io/badge/Validação-express--validator-000000?style=flat-square&logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-f7df1e?style=flat-square&logo=javascript&logoColor=black)
![Lighthouse](https://img.shields.io/badge/Lighthouse-99%2B%20·%20100%20·%20100%20·%20100-0cce6b?style=flat-square&logo=lighthouse&logoColor=white)

[Funcionalidades](#-funcionalidades) · [Design](#️-o-design) · [Capturas](#-capturas) · [Tecnologias](#-tecnologias) · [Lighthouse](#-seo-e-desempenho) · [Correr](#-como-pôr-a-correr) · [API](#-api)

</div>

<br>

![Página inicial da Fechadura, com o cadeado de quatro rodas e as pistas](docs/capa.jpg)

## 🔐 Sobre o projeto

Quatro salas inventadas em Cedofeita: um banco que faliu em 1932, um farol apagado, um hotel com um quarto de onde ninguém saiu e a cave de uma avó.

O site é o primeiro enigma. A página inicial abre com um cadeado de quatro algarismos e duas pistas. Quem não quer jogar tem um atalho sempre à vista, e as salas estão no HTML para o Google e para leitores de ecrã.

Os dados ficam em memória e são gerados a partir de hoje, por isso há sempre sessões livres e ocupadas.

## ✨ Funcionalidades

**Quem visita**
- Cadeado de entrada com pistas.
- Quadro das salas com a próxima sessão livre e o recorde.
- Dossier de cada sala com a história e uma agenda de 14 dias.
- Reserva numa ficha, vouchers em envelopes lacrados e registo de fugas.

**Cliente**
- Próximas sessões em bilhetes.
- Mudar o número de pessoas ou cancelar até 24 horas antes.
- Histórico de fugas e vouchers oferecidos.

**Game master**
- Grelha do dia com salas, horas e reservas.
- Registar o resultado de cada sessão.
- Bloquear sessões, cancelar reservas e marcar vouchers como pagos.

## 🗝️ O design

Cada página é um objeto do mundo das salas: quadro de cortiça, pastas de processo, dossier confidencial, livro de registos.

- O cadeado é feito em CSS e SVG, com rodas que se mexem com setas, teclado, roda do rato ou dedo. Com o código errado abana; com o certo abre e a página desce até às salas.
- O fio vermelho do quadro é desenhado em SVG a partir da posição real dos alfinetes.
- Mapa dobrado de Cedofeita em SVG, com o caminho a pé desde o metro da Trindade.
- Cada sala tem a sua cor, que aparece na pasta, na agenda e no bilhete.
- Anton nos títulos e Special Elite (máquina de escrever) no papel.
- No telemóvel os cartões deixam de estar tortos e o fio desaparece.
- Respeita `prefers-reduced-motion`.

## 📸 Capturas

| Cadeado aberto | Quadro das salas |
|---|---|
| ![Cadeado aberto](docs/aberto.jpg) | ![Quadro das salas](docs/quadro.jpg) |
| **Preços e vouchers** | **Onde fica** |
| ![Preços](docs/precos.jpg) | ![Mapa](docs/mapa.jpg) |
| **Arquivo das salas** | **Dossier de uma sala** |
| ![Arquivo](docs/salas.jpg) | ![Sala](docs/sala.jpg) |
| **O caso e as provas** | **Ficha de reserva** |
| ![Caso](docs/sala-caso.jpg) | ![Reservar](docs/reservar.jpg) |
| **Voucher** | **Registo de fugas** |
| ![Vouchers](docs/vouchers.jpg) | ![Registo](docs/registo.jpg) |
| **Antes de vir** | **Cartão de acesso** |
| ![Antes de vir](docs/antes-de-vir.jpg) | ![Entrar](docs/entrar.jpg) |
| **O meu dossier** | **Painel do game master** |
| ![Conta](docs/conta.jpg) | ![Painel](docs/painel.jpg) |
| **Página não encontrada** | |
| ![Erro](docs/erro.jpg) | |

### 📱 No telemóvel

Todas as páginas são responsivas (testadas de 360 px a 1920 px).

<p align="center">
  <img src="docs/telemovel.jpg" alt="Cadeado da página inicial no telemóvel" width="240">
  &nbsp;
  <img src="docs/telemovel-sala.jpg" alt="Agenda de uma sala no telemóvel" width="240">
</p>

## 🧰 Tecnologias

- Node.js 22+ e Express 5, páginas geradas no servidor.
- JWT com refresh token e bcryptjs.
- helmet com CSP, express-rate-limit, cors, compression.
- express-validator com mensagens em português.
- HTML, CSS e JavaScript sem build; a tabela de preços é o mesmo módulo no servidor e no browser.

## 📈 SEO e desempenho

Lighthouse 12 (telemóvel com 4G lenta simulada / computador):

| Página | Desempenho | Acessibilidade | Boas práticas | SEO |
|---|:---:|:---:|:---:|:---:|
| Início | 99 / 100 | 100 | 100 | 100 |
| Salas | 99 | 100 | 100 | 100 |
| Uma sala | 99 / 100 | 100 | 100 | 100 |
| Reservar | 99 | 100 | 100 | 100 |
| Vouchers | 99 | 100 | 100 | 100 |
| Registo de fugas | 100 | 100 | 100 | 100 |
| Antes de vir | 100 | 100 | 100 | 100 |

- Título, descrição, `canonical`, Open Graph e Twitter Card em cada página.
- JSON-LD: `EntertainmentBusiness`, `Product` com `AggregateOffer`, `ItemList`, `FAQPage` e `BreadcrumbList`.
- `sitemap.xml` com as salas e `robots.txt`.
- Fontes com `font-display: optional`, imagens com `srcset`.
- Contraste AA, teclado (rodas do cadeado incluídas) e `prefers-reduced-motion`.

## 🚀 Como pôr a correr

```bash
cd fechadura
npm install
cp .env.example .env
npm run dev
```

Abrir <http://localhost:3006>. Em produção, `npm start`. O código do cadeado é **1964**.

Todas as contas usam a palavra-passe `fechadura123`:

| Email | Perfil | Para ver |
|---|---|---|
| `cliente@fechadura.pt` | Cliente | Uma sessão no Farol, duas fugas e um voucher |
| `admin@fechadura.pt` | Game master | Grelha do dia, reservas e vouchers |

Voucher para experimentar: `CHAVE-4K7Q` (até 4 pessoas). Os dados voltam ao início quando o servidor reinicia.

## 🔌 API

Todas as rotas começam por `/api`. As marcadas com 🔒 precisam do cabeçalho `Authorization: Bearer <accessToken>`.

<details>
<summary><strong>Autenticação</strong></summary>

| Método | Rota | Descrição |
|---|---|---|
| POST | `/auth/register` | Criar conta (junta as reservas e vouchers feitos com o mesmo email) |
| POST | `/auth/login` | Entrar |
| POST | `/auth/refresh` | Novo access token a partir do cookie de refresh |
| POST | `/auth/logout` | Terminar sessão |
| GET / PATCH | `/auth/me` 🔒 | Ver e editar nome e telefone |
| PATCH | `/auth/me/password` 🔒 | Mudar a palavra-passe |

</details>

<details>
<summary><strong>Salas, reservas e vouchers</strong></summary>

| Método | Rota | Descrição |
|---|---|---|
| GET | `/salas` | Todas as salas |
| GET | `/salas/:slug` | Uma sala |
| GET | `/salas/:slug/calendario` | Sessões livres por dia, nas próximas semanas |
| GET | `/salas/:slug/horarios?data=AAAA-MM-DD` | Horas de um dia, livres ou ocupadas |
| POST | `/reservas` | Reservar (com sessão iniciada, fica na conta); aceita um código de voucher |
| POST | `/vouchers` | Pedir um voucher (fica por pagar) |
| GET | `/vouchers/:code` | Confirmar um voucher antes de reservar |
| GET | `/registo?mes=AAAA-MM` | Registo de fugas do mês, por sala |

</details>

<details>
<summary><strong>Área de cliente</strong> 🔒</summary>

| Método | Rota | Descrição |
|---|---|---|
| GET | `/conta` | Reservas e vouchers do cliente |
| PATCH | `/conta/reservas/:id` | Mudar o número de pessoas (até 24 horas antes) |
| POST | `/conta/reservas/:id/cancelar` | Cancelar (até 24 horas antes; o voucher volta a ficar ativo) |

</details>

<details>
<summary><strong>Painel</strong> 🔒 (só game master)</summary>

| Método | Rota | Descrição |
|---|---|---|
| GET | `/admin/dia?data=AAAA-MM-DD` | Grelha do dia: salas, horas, reservas e bloqueios |
| GET | `/admin/reservas?estado=&q=` | Próximas, jogadas ou canceladas, com procura |
| POST | `/admin/reservas/:id/resultado` | Registar se saíram, o tempo e as pistas |
| POST | `/admin/reservas/:id/cancelar` | Cancelar uma reserva |
| POST | `/admin/bloqueios` | Bloquear ou desbloquear uma sessão ou um dia |
| GET | `/admin/vouchers` | Todos os vouchers |
| PATCH | `/admin/vouchers/:id` | Marcar como pago (ativo) |

</details>

---

<div align="center">

As salas, as histórias e as equipas do registo são inventadas. As fotografias são do [Unsplash](https://unsplash.com).

</div>
