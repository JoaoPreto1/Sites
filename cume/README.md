<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# Cume

**Expedições de montanha (fictício), do Pico ao Mont Blanc, com o dia do cume contado ao rolar.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-d63aff?style=flat-square&logo=jsonwebtokens&logoColor=white)
![express-validator](https://img.shields.io/badge/Validação-express--validator-000000?style=flat-square&logo=express&logoColor=white)
![Lighthouse](https://img.shields.io/badge/Lighthouse-95–100%20·%20100%20·%20100%20·%20100-0cce6b?style=flat-square&logo=lighthouse&logoColor=white)

[Funcionalidades](#-funcionalidades) · [Design](#-o-design) · [Capturas](#-capturas) · [Tecnologias](#-tecnologias) · [Lighthouse](#-seo-e-desempenho) · [Correr](#-como-pôr-a-correr) · [API](#-api)

</div>

<br>

![Página inicial: a palavra CUME atrás do pico nevado, com o céu recortado da fotografia](docs/capa.jpg)

## 🏔️ Sobre o projeto

Uma empresa inventada do Porto que leva grupos pequenos a cinco montanhas: Pico, Picos da Europa, Gran Paradiso, Grossglockner e Mont Blanc. A empresa, os guias, os clientes, as datas e os preços são fictícios; as montanhas, as vias e os refúgios são reais. As fotografias são do [Unsplash](https://unsplash.com/license) e pertencem aos seus autores.

## ✨ Funcionalidades

**Quem visita**
- O nome escondido atrás da montanha e, ao rolar, quatro momentos do dia do cume com um altímetro que sobe dos 2732 aos 4061 metros.
- As cinco montanhas desenhadas à escala.
- Página de cada expedição com o perfil de altitude dia a dia, o plano, o que levar e as datas livres.
- Calendário de saídas, guias e um plano de treino de oito semanas.
- Reserva para 1 a 4 pessoas, com os dados de cada participante e extras. O sinal (30%) é calculado na hora.
- A reserva confirma idades mínimas, experiência de glaciar para o Mont Blanc e lugares livres.

**Cliente**
- Vê as expedições, o pagamento e uma lista "antes de partir" (seguro, atestado, material).
- Cancela e vê antes quanto recebe de volta.
- Recebe avisos da equipa, como "a vigiar o tempo".

**Equipa**
- Saídas com ocupação, participantes e pagamentos.
- Publica as condições de cada saída.
- Cria saídas (sem guias em duas ao mesmo tempo) e cancela saídas com motivo.

## 🎨 O design

O scroll é a subida.

- "CUME" em Archivo muito larga, atrás de uma fotografia com o céu recortado (`npm run recorte`). O azul por trás das letras foi tirado do céu da foto.
- Na subida, as fotografias trocam por trás do texto com um fundido lento.
- Archivo estreita nos títulos, como placas de trilho, e JetBrains Mono nas altitudes.
- Cores: noite (`#0d1a2b`), neve (`#f5f7fa`) e laranja (`#ff6a2b`) só no que importa.
- Vidro fosco por cima das fotografias.
- Com `prefers-reduced-motion` nada se mexe; sem JavaScript, a subida mostra cada passo com a sua foto.

## 📸 Capturas

![A subida: a fotografia muda e a altitude conta ao rolar](docs/subida.jpg)

| Computador | Telemóvel |
| --- | --- |
| ![Página de uma expedição, com o perfil de altitude e as datas](docs/expedicao.jpg) | ![Início no telemóvel](docs/inicio-telemovel.jpg) |
| ![Expedições](docs/expedicoes.jpg) | ![Mont Blanc no telemóvel](docs/expedicao-telemovel.jpg) |
| ![Reservar](docs/reservar.jpg) | ![Reservar no telemóvel](docs/reservar-telemovel.jpg) |
| ![Calendário](docs/calendario.jpg) | ![Preparação](docs/preparacao.jpg) |
| ![As minhas expedições](docs/conta.jpg) | ![Painel da equipa](docs/equipa.jpg) |

## 🛠️ Tecnologias

- Node.js 22+ e Express 5 em ES Modules, páginas geradas no servidor.
- JWT de 15 minutos e refresh token `httpOnly` com rotação; perfis `cliente` e `equipa`.
- express-validator, helmet com CSP, express-rate-limit, bcryptjs.
- Fotografias em webp com `srcset` (`npm run fotos`).
- Archivo e JetBrains Mono locais. O nome da página inicial usa um ficheiro de 1 kB só com as letras C, U, M e E.
- Dados em memória com as saídas dos próximos 12 meses calculadas a partir de hoje.
- Testes com `node:test` (`npm test`).

## 🚀 SEO e desempenho

Título, descrição, canonical, Open Graph, JSON-LD (`TravelAgency`, `TouristTrip`, `Event`, `FAQPage`, `BreadcrumbList`), `robots.txt` e `sitemap.xml`. As páginas privadas levam `noindex`. As fotos da subida só se pedem ao primeiro scroll.

Lighthouse 12 (desempenho · acessibilidade · boas práticas · SEO), em modo de produção. No telemóvel, 4G lenta simulada.

| Página | Telemóvel | Computador |
| --- | :-: | :-: |
| Início | 98 · 100 · 100 · 100 | 99 · 100 · 100 · 100 |
| Expedições | 95 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Uma expedição | 97 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Calendário | 98 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Guias | 98 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Preparação | 98 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |

## ▶️ Como pôr a correr

```bash
cd cume
npm install
npm run dev        # http://localhost:3014
npm test           # testes dos fluxos principais
```

Em produção, copiar `.env.example` para `.env` e definir `SITE_URL` e os segredos JWT.

| Perfil | Email | Palavra-passe |
| --- | --- | --- |
| Cliente (Gran Paradiso com sinal pago e o Pico já feito) | `cliente@cume.exemplo` | `cume-cliente-2026` |
| Equipa | `equipa@cume.exemplo` | `cume-equipa-2026` |

## 🔌 API

| Método | Rota | Quem | O que faz |
| --- | --- | --- | --- |
| `POST` | `/api/auth/registar` | Público | Criar conta de cliente e entrar |
| `POST` | `/api/auth/login` | Todos | Entrar; devolve o token e põe o refresh token na cookie |
| `POST` | `/api/auth/refresh` | Com cookie | Renova a sessão e roda o refresh token |
| `POST` | `/api/auth/logout` | Com cookie | Termina a sessão |
| `GET` | `/api/auth/me` | Com sessão | O perfil de quem está a usar |
| `PATCH` | `/api/auth/me/password` | Com sessão | Mudar a palavra-passe |
| `GET` | `/api/expedicoes` | Público | As cinco expedições |
| `GET` | `/api/saidas?expedicao=` | Público | Saídas, com lugares livres e estado |
| `GET` | `/api/saidas/:id` | Público | Uma saída |
| `POST` | `/api/reservas` | Cliente | Reservar com participantes e extras |
| `GET` | `/api/reservas/minhas` | Cliente | As suas reservas, com a política de cancelamento |
| `PATCH` | `/api/reservas/:id/lista` | Cliente | Marcar seguro, atestado e material |
| `POST` | `/api/reservas/:id/cancelar` | Cliente | Cancelar segundo a política |
| `GET` | `/api/equipa/resumo` | Equipa | Saídas e reservas por pagar |
| `GET` | `/api/equipa/saidas/:id` | Equipa | Uma saída com as reservas e os participantes |
| `PUT` | `/api/equipa/saidas/:id/condicoes` | Equipa | Publicar as condições da saída |
| `POST` | `/api/equipa/saidas` | Equipa | Criar uma saída |
| `POST` | `/api/equipa/saidas/:id/cancelar` | Equipa | Cancelar uma saída e as reservas, com motivo |
| `PATCH` | `/api/equipa/reservas/:id/pagamento` | Equipa | Marcar o pagamento (por pagar, sinal, total) |
