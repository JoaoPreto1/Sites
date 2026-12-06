<div align="center">

<img src="public/favicon.svg" alt="Maré" width="72">

# Maré

**Casas de férias em Lagos, com reservas diretas.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-d63aff?style=flat-square&logo=jsonwebtokens&logoColor=white)
![express-validator](https://img.shields.io/badge/Validação-express--validator-000000?style=flat-square&logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-f7df1e?style=flat-square&logo=javascript&logoColor=black)
![Lighthouse](https://img.shields.io/badge/Lighthouse-95%2B%20·%20100%20·%20100%20·%20100-0cce6b?style=flat-square&logo=lighthouse&logoColor=white)

[Funcionalidades](#-funcionalidades) · [Capturas](#-capturas) · [Tecnologias](#-tecnologias) · [Lighthouse](#-seo-e-desempenho) · [Correr](#-como-pôr-a-correr) · [API](#-api)

</div>

<br>

![Página inicial do Maré](docs/inicio.jpg)

## 🌊 Sobre o projeto

Site de uma pequena empresa familiar, inventada, com seis casas de alojamento local em Lagos. Os hóspedes procuram por datas, reservam com experiências extra (barco, surf, vinhos) e tratam de tudo na sua área. A proprietária confirma pedidos, muda preços e bloqueia datas.

Os dados ficam em memória, com casas, reservas e contas de exemplo.

## 🎨 O design

Claro e calmo, com fotografias grandes das casas. Instrument Serif nos títulos e Inter no texto. No telemóvel, menu lateral e uma barra fixa para reservar na página de cada casa.

## ✨ Funcionalidades

**Quem visita**
- Pesquisa por datas e hóspedes, com filtros (vista mar, piscina, famílias).
- Calendário com o preço de cada noite e galeria em ecrã inteiro.
- Guia da região, experiências, contacto e newsletter.

**Hóspede**
- Reserva com experiências extra e o total com limpeza e taxa turística.
- Check-in online e juntar experiências depois.
- Cancelar até 14 dias antes.

**Proprietária**
- Ocupação, faturação, chegadas e check-ins.
- Confirmar ou recusar pedidos.
- Mudar preços, limpeza e estadia mínima, esconder uma casa e bloquear datas.
- Ler as mensagens do contacto.

## 📸 Capturas

| Alojamentos | Página da casa |
|---|---|
| ![Alojamentos](docs/alojamentos.jpg) | ![Casa](docs/casa.jpg) |
| **Reserva** | **Área do hóspede** |
| ![Reserva](docs/reserva.jpg) | ![Área do hóspede](docs/conta.jpg) |
| **Painel de gestão** | **Experiências** |
| ![Painel de gestão](docs/painel.jpg) | ![Experiências](docs/experiencias.jpg) |
| **A região** | **Contactos** |
| ![A região](docs/regiao.jpg) | ![Contactos](docs/contactos.jpg) |

### 📱 No telemóvel

Todas as páginas são responsivas (testadas de 360 px a 1920 px). A navegação passa para um menu lateral e a página de cada casa ganha uma barra fixa para reservar.

<p align="center">
  <img src="docs/telemovel.jpg" alt="Página inicial no telemóvel" width="260">
  &nbsp;&nbsp;
  <img src="docs/menu-telemovel.jpg" alt="Menu lateral no telemóvel" width="260">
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
| Início | 90 – 99 / 96 | 100 | 100 | 100 |
| Alojamentos | 97 / 99 | 100 | 100 | 100 |
| Casa | 95 / 100 | 100 | 100 | 100 |
| Experiências | 96 / 100 | 100 | 100 | 100 |
| A região | 98 / 100 | 100 | 100 | 100 |
| Contactos | 98 / 100 | 100 | 100 | 100 |

- Título, descrição, `canonical`, Open Graph e Twitter Card em cada página e casa.
- JSON-LD: `LodgingBusiness`, `VacationRental`, `FAQPage`, `TouristDestination` e `BreadcrumbList`.
- `sitemap.xml` a partir das casas ativas e `robots.txt`. Páginas privadas com `noindex`.
- Fontes com `preload`, imagens com `srcset` e a principal pré-carregada.
- Contraste AA e ordem de títulos correta.

## 🚀 Como pôr a correr

```bash
cd mare
npm install
cp .env.example .env
npm run dev
```

Abrir <http://localhost:3000>. Em produção, `npm start`.

Todas as contas usam a palavra-passe `mare1234`:

| Email | Perfil | Abre em |
|---|---|---|
| `hospede@mare.pt` | Hóspede | A minha conta |
| `dono@mare.pt` | Proprietária | Painel das suas casas |
| `admin@mare.pt` | Administração | Painel de todas as casas |

Os dados voltam ao início quando o servidor reinicia.

## 🔌 API

Todas as rotas começam por `/api`. As marcadas com 🔒 precisam do cabeçalho `Authorization: Bearer <accessToken>`.

<details>
<summary><strong>Autenticação</strong></summary>

| Método | Rota | Descrição |
|---|---|---|
| POST | `/auth/register` | Criar conta (perfil `hospede`) |
| POST | `/auth/login` | Entrar |
| POST | `/auth/refresh` | Novo access token a partir do cookie de refresh |
| POST | `/auth/logout` | Terminar sessão |
| GET / PATCH | `/auth/me` 🔒 | Ver e editar os dados da conta |
| PATCH | `/auth/me/password` 🔒 | Mudar a palavra-passe |

</details>

<details>
<summary><strong>Casas e experiências</strong></summary>

| Método | Rota | Descrição |
|---|---|---|
| GET | `/properties?checkIn&checkOut&guests&tag` | Casas com disponibilidade e preço para as datas |
| GET | `/properties/:slug` | Detalhe de uma casa |
| GET | `/properties/:slug/calendar?from&to` | Preço e disponibilidade por noite |
| GET | `/experiences` | Experiências |

</details>

<details>
<summary><strong>Reservas</strong></summary>

| Método | Rota | Descrição |
|---|---|---|
| POST | `/bookings/quote` | Calcular o preço de uma estadia |
| POST | `/bookings` 🔒 | Criar reserva |
| GET | `/bookings/mine` 🔒 | Reservas do utilizador |
| GET | `/bookings/:code` 🔒 | Detalhe de uma reserva |
| POST | `/bookings/:code/cancel` 🔒 | Cancelar |
| POST | `/bookings/:code/checkin` 🔒 | Check-in online |
| POST | `/bookings/:code/extras` 🔒 | Juntar uma experiência |

</details>

<details>
<summary><strong>Painel de gestão</strong> (proprietária e admin)</summary>

| Método | Rota | Descrição |
|---|---|---|
| GET | `/owner/overview` 🔒 | Resumo: pedidos, ocupação, faturação e chegadas |
| GET / PATCH | `/owner/bookings[/:code]` 🔒 | Listar e mudar o estado das reservas |
| GET / PATCH | `/owner/properties[/:id]` 🔒 | Preços, limpeza, estadia mínima e visibilidade |
| GET / POST / DELETE | `/owner/blocks[/:id]` 🔒 | Bloquear datas |
| GET / PATCH | `/owner/messages[/:id]` 🔒 | Mensagens do formulário de contacto |

</details>

<details>
<summary><strong>Contacto e newsletter</strong></summary>

| Método | Rota | Descrição |
|---|---|---|
| POST | `/contact` | Enviar mensagem |
| POST | `/newsletter` | Subscrever a newsletter |

</details>

### 🔐 Como funciona o login

- O **access token** dura 15 minutos e vai em cada pedido protegido.
- O **refresh token** dura 7 dias e fica num cookie `httpOnly`, fora do alcance do JavaScript da página.
- Quando o access token expira, o site pede um novo sozinho e repete o pedido sem o utilizador dar por nada.
- Cada refresh gera um token novo e invalida o anterior. Se um token já usado aparecer outra vez, todas as sessões dessa conta são terminadas.

## 📋 Antes de ir para produção

- [ ] Segredos JWT longos, `NODE_ENV=production` e `SITE_URL` com o domínio real
- [ ] HTTPS
- [ ] Pagamentos (Stripe, Easypay ou MB Way) em `src/services/booking.service.js`
- [ ] Emails de confirmação
- [ ] Fotografias das casas reais e número de registo de Alojamento Local

## 🙏 Créditos

Fotografias do [Unsplash](https://unsplash.com/license), de uso gratuito. Fontes Instrument Serif e Inter com licença [SIL Open Font License](https://openfontlicense.org).
