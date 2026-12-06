<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# Linha

**Alfaiataria por medida no Chiado (fictícia), com um pano de risca de giz em 3D que cede ao rato.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-r187-000000?style=flat-square&logo=threedotjs&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-d63aff?style=flat-square&logo=jsonwebtokens&logoColor=white)
![Lighthouse](https://img.shields.io/badge/Lighthouse-99–100%20·%20100%20·%20100%20·%20100-0cce6b?style=flat-square&logo=lighthouse&logoColor=white)

[Funcionalidades](#-funcionalidades) · [Design](#-o-design) · [Capturas](#-capturas) · [Tecnologias](#-tecnologias) · [Lighthouse](#-seo-e-desempenho) · [Correr](#-como-pôr-a-correr) · [API](#-api)

</div>

<br>

![Página inicial: o pano de risca de giz em 3D, a fita métrica e o título "Feito à tua medida"](docs/capa.jpg)

## 🧵 Sobre o projeto

Um atelier inventado na Rua Garrett que faz fatos, casacos, sobretudos e calças por medida. O atelier, os alfaiates, os clientes, os tecidos e os preços são fictícios. As fotografias são do [Unsplash](https://unsplash.com/license) e pertencem aos seus autores. O pano 3D, as amostras e o casaco do desenhador são desenhados pelo próprio site.

## ✨ Funcionalidades

**Quem visita**
- Pano 3D na página inicial, com quatro amostras que trocam o tecido.
- Nove tecidos com filtros e os metros que ainda há de cada um.
- Ficha de cada tecido com uma lupa sobre a trama e o preço de cada peça.
- Desenhador de peças: escolhe-se a peça, o tecido, a lapela, o fecho, o forro e os bolsos, e o casaco em SVG muda com cada escolha. A conta atualiza na hora.
- Marcar consulta, prova ou levantamento por dia, hora e alfaiate.

**Cliente**
- Encomenda a peça desenhada (recusada se não houver metros de tecido).
- Vê as seis fases de cada encomenda sobre uma fita métrica.
- Vê e desmarca marcações até 24 horas antes.
- Edita as medidas numa figura que acende a linha certa.

**Atelier**
- Agenda do dia com uma coluna por alfaiate.
- Quadro das encomendas por fase e pagamento.
- Metros de tecido em armazém, com aviso quando não chega.

## 🎨 O design

O pano antes do fato.

- Não há fotografia no topo: há um pano em three.js com pregas e um brilho aveludado de lã.
- As texturas (risca de giz, príncipe de Gales, espinha, tweed) são desenhadas num canvas pelo site.
- A fita métrica volta como régua dos títulos e como linha das fases.
- Bodoni Moda nos títulos e Inter no resto.
- Cores: noite (`#0d0d10`), creme (`#f1ede6`) e ouro (`#e7c16e`).
- O 3D só arranca no primeiro gesto e pára fora do ecrã. Com `prefers-reduced-motion` o pano fica parado.

## 📸 Capturas

![Desenhar: fato de três peças trespassado em príncipe de Gales, com a conta ao lado](docs/desenhar.jpg)

| Computador | Telemóvel |
| --- | --- |
| ![Ficha do tweed tabaco, com a lupa sobre a trama](docs/tecido.jpg) | ![Início no telemóvel](docs/inicio-telemovel.jpg) |
| ![Os nove tecidos, com filtros](docs/tecidos.jpg) | ![Desenhar no telemóvel, casaco com forro estampado](docs/desenhar-telemovel.jpg) |
| ![Marcar uma prova, com a etiqueta](docs/marcar.jpg) | ![Ficha da risca de giz no telemóvel](docs/tecido-telemovel.jpg) |
| ![Como funciona](docs/como-funciona.jpg) | ![Painel do atelier: agenda por alfaiate](docs/atelier.jpg) |

![A minha conta: encomendas com as fases sobre a fita, marcações e medidas](docs/conta.jpg)

## 🛠️ Tecnologias

- Node.js 22+ e Express 5 em ES Modules, páginas geradas no servidor.
- JWT de 15 minutos e refresh token `httpOnly` com rotação; perfis `cliente` e `atelier`.
- express-validator, helmet com CSP, express-rate-limit, bcryptjs.
- three.js r187 só com as peças usadas (`npm run vendor`).
- Fotografias em webp com `srcset` (`npm run fotos`); imagem do pano gerada com `npm run arte`.
- Bodoni Moda e Inter locais com `font-display: optional`.
- Dados em memória, com datas calculadas a partir de hoje.
- 7 testes com `node:test` (`npm test`).

## 🚀 SEO e desempenho

Título, descrição, canonical, Open Graph, JSON-LD (`ClothingStore`, `Product`, `ItemList`, `FAQPage`, `BreadcrumbList`), `robots.txt` e `sitemap.xml`. As páginas privadas levam `noindex`.

Lighthouse 12 (desempenho · acessibilidade · boas práticas · SEO), em modo de produção. No telemóvel, 4G lenta simulada.

| Página | Telemóvel | Computador |
| --- | :-: | :-: |
| Início (pano 3D) | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Tecidos | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Um tecido | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Desenhar | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Marcar | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Como funciona | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |

Entrar e criar conta têm 66 em SEO de propósito, porque levam `noindex`.

## ▶️ Como pôr a correr

```bash
cd linha
npm install
npm run dev        # http://localhost:3016
npm test           # testes dos fluxos principais
```

Em produção, copiar `.env.example` para `.env` e definir `SITE_URL` e os segredos JWT.

| Perfil | Email | Palavra-passe |
| --- | --- | --- |
| Cliente (fato na 1.ª prova e sobretudo pronto) | `cliente@linha.exemplo` | `linha-cliente-2026` |
| Cliente (fato de linho para um casamento) | `marta@linha.exemplo` | `linha-marta-2026` |
| Atelier | `atelier@linha.exemplo` | `linha-atelier-2026` |

## 🔌 API

| Método | Rota | Quem | O que faz |
| --- | --- | --- | --- |
| `POST` | `/api/auth/registar` | Público | Criar conta de cliente e entrar |
| `POST` | `/api/auth/login` | Todos | Entrar; devolve o token e põe o refresh token na cookie |
| `POST` | `/api/auth/refresh` | Com cookie | Renova a sessão e roda o refresh token |
| `POST` | `/api/auth/logout` | Com cookie | Termina a sessão |
| `GET` | `/api/auth/me` | Com sessão | O perfil de quem está a usar |
| `PATCH` | `/api/auth/me/password` | Com sessão | Mudar a palavra-passe |
| `GET` | `/api/tecidos` | Público | Os tecidos, com os metros em armazém |
| `POST` | `/api/orcamento` | Público | O preço de uma peça com o tecido e as opções |
| `GET` | `/api/horas?data=&tipo=` | Público | As horas livres de um dia e os alfaiates livres em cada uma |
| `POST` | `/api/encomendas` | Cliente | Encomendar uma peça (gasta os metros de tecido) |
| `GET` | `/api/encomendas` | Cliente | As suas encomendas, com as fases |
| `POST` | `/api/marcacoes` | Cliente | Marcar consulta, prova ou levantamento |
| `GET` | `/api/marcacoes` | Cliente | As suas marcações |
| `POST` | `/api/marcacoes/:id/desmarcar` | Cliente | Desmarcar até 24 horas antes |
| `GET` | `/api/medidas` | Cliente | As suas medidas |
| `PUT` | `/api/medidas` | Cliente | Guardar as medidas |
| `GET` | `/api/atelier/resumo?data=` | Atelier | Agenda do dia, encomendas em curso e tecidos |
| `PATCH` | `/api/atelier/encomendas/:id/fase` | Atelier | Mudar a fase de uma encomenda |
| `PATCH` | `/api/atelier/encomendas/:id/pagamento` | Atelier | Marcar o pagamento (por pagar, sinal, pago) |
| `PATCH` | `/api/atelier/tecidos/:slug` | Atelier | Corrigir os metros de um tecido |
| `POST` | `/api/atelier/marcacoes/:id/desmarcar` | Atelier | Cancelar uma marcação |
