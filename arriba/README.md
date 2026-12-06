<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# Arriba

**Hotel de 14 quartos em Sagres (fictício), com ar de revista de viagens e um quadro de chaves em 3D na receção.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-d63aff?style=flat-square&logo=jsonwebtokens&logoColor=white)
![express-validator](https://img.shields.io/badge/Validação-express--validator-000000?style=flat-square&logo=express&logoColor=white)
![three.js](https://img.shields.io/badge/3D-three.js-000000?style=flat-square&logo=threedotjs&logoColor=white)
![Lighthouse](https://img.shields.io/badge/Lighthouse-95–100%20·%20100%20·%20100%20·%20100-0cce6b?style=flat-square&logo=lighthouse&logoColor=white)

[Funcionalidades](#-funcionalidades) · [Design](#-o-design) · [Capturas](#-capturas) · [Tecnologias](#-tecnologias) · [Lighthouse](#-seo-e-desempenho) · [Correr](#-como-pôr-a-correr) · [API](#-api)

</div>

<br>

![Página inicial: “Catorze quartos sobre o Atlântico.” e a barra das datas sobre a fotografia da costa](docs/capa.jpg)

## 🔑 Sobre o projeto

Uma casa de pescadores à beira da falésia, com quatro tipos de quarto, restaurante e piscina de água salgada. Pessoas, reservas, preços e contactos são fictícios. As fotografias são do [Unsplash](https://unsplash.com/license) e pertencem aos seus autores.

## ✨ Funcionalidades

**Quem visita**
- Escolhe as datas e o quadro de chaves mostra os quartos livres. Tirar uma chave mostra o quarto e o preço total.
- Página de cada quarto com galeria e um calendário de noites livres.
- Páginas da casa, de Sagres, de como chegar e do restaurante com a ementa do dia.
- Reserva em três passos: datas, chave e dados.

**Hóspede**
- Vê as estadias como porta-chaves.
- Muda a hora de chegada, deixa notas e faz pedidos (bicicletas, massagem, mesa para jantar).
- Cancela sem custos até 7 dias antes.

**Receção**
- Vê as chegadas, as saídas, quem está em casa e os pedidos por tratar.
- Dá entrada e fecha a conta.
- Escreve a ementa do dia e muda os preços.

## 🎨 O design

Um hotel pequeno contado como uma revista de viagens.

- **Fotografia:** poucas e grandes, todas com o mesmo tratamento de cor, feito ao descarregar (`npm run fotos`).
- **Letra:** Instrument Serif nos títulos e Inter no texto, com muito espaço em branco.
- **Cores:** papel (`#f3efe7`), tinta (`#1b1b19`), noite (`#141513`) e areia (`#c9b48f`).
- **Quadro de chaves:** chaves de latão em three.js, penduradas numa tábua de nogueira. Se a chave está pendurada, o quarto está livre. Balançam com o rato e a escolhida vem para a frente.
- **Leve:** o 3D só carrega quando a secção se aproxima ou com um toque, e até lá mostra uma imagem.
- Respeita `prefers-reduced-motion`.

## 📸 Capturas

![A receção: o quadro de chaves em 3D e a lista de chaves livres](docs/rececao.jpg)

| Computador | Telemóvel |
| --- | --- |
| ![Página inicial inteira](docs/inicio-inteira.jpg) | ![Início no telemóvel](docs/inicio-telemovel.jpg) |
| ![Página da Suite Farol](docs/quarto.jpg) | ![Quarto Falésia no telemóvel](docs/quarto-telemovel.jpg) |
| ![Reservar: calendário e chaves livres](docs/reservar.jpg) | ![Reservar no telemóvel, com a barra do total](docs/reservar-telemovel.jpg) |
| ![A casa](docs/casa.jpg) | ![Quartos](docs/quartos.jpg) |
| ![Sagres à volta](docs/sagres.jpg) | ![Restaurante](docs/restaurante.jpg) |
| ![Como chegar](docs/como-chegar.jpg) | ![Entrar](docs/entrar.jpg) |

## 🛠️ Tecnologias

- Node.js 22+ e Express 5 em ES Modules, páginas geradas no servidor.
- JWT de 15 minutos e refresh token `httpOnly` com rotação; perfis `hospede` e `rececao`.
- express-validator, helmet com CSP, express-rate-limit, bcryptjs.
- three.js só com as peças usadas (`npm run vendor`, 147 kB com gzip).
- Dados em memória com repositórios; o próximo fim de semana tem sempre 8 chaves livres.
- Imagens webp com `srcset`, fontes locais com `font-display: optional`.
- Testes com `node:test` (`npm test`).

## 🚀 SEO e desempenho

Título, descrição, canonical, Open Graph, JSON-LD (`Hotel`, `HotelRoom`, `Restaurant`, `BreadcrumbList`), `robots.txt` e `sitemap.xml`. As páginas privadas levam `noindex`.

Lighthouse 12 (desempenho · acessibilidade · boas práticas · SEO), em modo de produção. No telemóvel, 4G lenta simulada.

| Página | Telemóvel | Computador |
| --- | :-: | :-: |
| Início | 95 · 100 · 100 · 100 | 99 · 100 · 100 · 100 |
| Quartos | 98 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Um quarto | 98 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| A casa | 98 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Sagres | 98 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Como chegar | 98 · 100 · 100 · 100 | 99 · 100 · 100 · 100 |
| Restaurante | 96 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |

## ▶️ Como pôr a correr

```bash
cd arriba
npm install
npm run dev        # http://localhost:3012
npm test           # testes dos fluxos principais
```

Em produção, copiar `.env.example` para `.env` e definir `SITE_URL` e os segredos JWT.

| Perfil | Email | Palavra-passe |
| --- | --- | --- |
| Hóspede (uma reserva futura e uma passada) | `hospede@arriba.exemplo` | `arriba-hospede-2026` |
| Receção | `rececao@arriba.exemplo` | `arriba-rececao-2026` |

## 🔌 API

| Método | Rota | Quem | O que faz |
| --- | --- | --- | --- |
| `POST` | `/api/auth/registar` | Público | Criar conta de hóspede e entrar |
| `POST` | `/api/auth/login` | Todos | Entrar; devolve o token e põe o refresh token na cookie |
| `POST` | `/api/auth/refresh` | Com cookie | Renova a sessão e roda o refresh token |
| `POST` | `/api/auth/logout` | Com cookie | Termina a sessão |
| `GET` | `/api/auth/me` | Com sessão | Dados da conta |
| `PATCH` | `/api/auth/me/password` | Com sessão | Mudar a palavra-passe (termina as outras sessões) |
| `GET` | `/api/disponibilidade?chegada=&saida=&hospedes=` | Público | Chaves livres, preço por noite e total de cada quarto |
| `GET` | `/api/calendario?desde=&dias=&hospedes=&tipo=` | Público | Noite a noite: quantas chaves estão livres e o preço mais baixo |
| `GET` | `/api/ementa` | Público | Ementa do dia |
| `GET` | `/api/hospede/reservas` | Hóspede | As suas reservas, com pedidos e prazo de cancelamento |
| `POST` | `/api/hospede/reservas` | Hóspede | Reservar uma chave (409 se já saiu do quadro) |
| `PATCH` | `/api/hospede/reservas/:id` | Hóspede | Mudar a hora de chegada e a nota |
| `POST` | `/api/hospede/reservas/:id/cancelar` | Hóspede | Cancelar (só até 7 dias antes) |
| `POST` | `/api/hospede/reservas/:id/pedidos` | Hóspede | Fazer um pedido para um dia da estadia |
| `GET` | `/api/rececao/hoje` | Receção | Quadro desta noite, chegadas, saídas, em casa e pedidos por tratar |
| `GET` | `/api/rececao/reservas?estado=` | Receção | Todas as reservas, filtráveis por estado |
| `PATCH` | `/api/rececao/reservas/:id/estado` | Receção | Dar entrada, fechar conta ou cancelar |
| `GET` | `/api/rececao/pedidos` | Receção | Todos os pedidos |
| `PATCH` | `/api/rececao/pedidos/:id` | Receção | Marcar como feito ou reabrir |
| `GET` `PUT` | `/api/rececao/ementa` | Receção | Ler e publicar a ementa de hoje |
| `GET` | `/api/rececao/precos` | Receção | Preço por noite de cada tipo |
| `PATCH` | `/api/rececao/precos/:slug` | Receção | Mudar o preço por noite |

<br>

<sub>Hotel fictício, criado para demonstração. Fotografias do Unsplash, dos seus autores. Fontes Instrument Serif e Inter com licença SIL Open Font License.</sub>
