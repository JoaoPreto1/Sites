<div align="center">

<img src="public/favicon.svg" alt="Planta" width="72">

# Planta

**Site de uma arquiteta com a página inicial em forma de planta: cada divisão é um projeto.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-d63aff?style=flat-square&logo=jsonwebtokens&logoColor=white)
![express-validator](https://img.shields.io/badge/Validação-express--validator-000000?style=flat-square&logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-f7df1e?style=flat-square&logo=javascript&logoColor=black)
![Lighthouse](https://img.shields.io/badge/Lighthouse-96%2B%20·%20100%20·%20100%20·%20100-0cce6b?style=flat-square&logo=lighthouse&logoColor=white)

[Funcionalidades](#-funcionalidades) · [Design](#-o-design) · [Capturas](#-capturas) · [Tecnologias](#-tecnologias) · [Lighthouse](#-seo-e-desempenho) · [Correr](#-como-pôr-a-correr) · [API](#-api)

</div>

<br>

![Página inicial: a planta do atelier com a fotografia do projeto escolhido](docs/capa.jpg)

## 📐 Sobre o projeto

Redesign do site de um atelier de arquitetura, feito como exercício. A arquiteta, Leonor Castelo, é fictícia, tal como as moradas, os contactos e o percurso. Os cinco projetos e as fotografias são de um atelier real do Grande Porto e estão aqui só para mostrar o design.

Os dados ficam em memória, com datas calculadas a partir de hoje.

## ✨ Funcionalidades

**Quem visita**
- Planta interativa: passar por cima de uma divisão mostra a casa construída.
- Índice e catálogo de projetos com filtros.
- Página de cada projeto com a planta verdadeira e pinos que mostram cada sítio. Teclas N e P para mudar de projeto.
- Pedido de reunião com folha de "recebido".

**Cliente**
- As cinco fases do projeto como folhas de um caderno.
- Reuniões, desenhos entregues e mensagens com a arquiteta.

**Arquiteta**
- Pedidos com filtros, notas e estado.
- Obras: mudar de fase, marcar reuniões e responder.
- Portefólio: esconder projetos e mudar a ordem (que é a ordem das divisões na planta).

## 🧭 O design

O site é uma folha de desenho técnico.

- Papel quadriculado, cotas, rosa dos ventos e um carimbo no canto de cada página com o número do desenho e a escala.
- A planta é o menu, desenhada em SVG com paredes, portas e mobiliário. A fotografia só troca depois de carregar, para não piscar.
- Newsreader nos títulos e IBM Plex Mono no resto, como legendas de uma planta.
- As fases aparecem como folhas ligeiramente tortas, numeradas de A-100 a A-500.
- A porta do "próximo projeto" abre ao passar o rato.
- Respeita `prefers-reduced-motion`.

## 📸 Capturas

<table>
  <tr>
    <td width="50%"><img src="docs/indice.jpg" alt="Índice de projetos"><br><sub><b>Índice</b> · a fotografia aparece na linha ao passar o rato</sub></td>
    <td width="50%"><img src="docs/folhas.jpg" alt="As cinco fases como folhas"><br><sub><b>Cinco folhas</b> · as fases de um projeto</sub></td>
  </tr>
  <tr>
    <td><img src="docs/projeto.jpg" alt="Página de um projeto"><br><sub><b>Projeto</b> · ficha técnica e fotografia</sub></td>
    <td><img src="docs/planta.jpg" alt="Planta com pinos"><br><sub><b>Ler a casa pela planta</b> · cada pino mostra um sítio</sub></td>
  </tr>
  <tr>
    <td><img src="docs/projetos.jpg" alt="Catálogo de projetos"><br><sub><b>Projetos</b> · filtros por tipo</sub></td>
    <td><img src="docs/sobre.jpg" alt="Sobre a arquiteta"><br><sub><b>Sobre</b> · o percurso da arquiteta</sub></td>
  </tr>
  <tr>
    <td><img src="docs/contactos.jpg" alt="Pedido de reunião recebido"><br><sub><b>Contactos</b> · o pedido recebe um carimbo</sub></td>
    <td><img src="docs/obra.jpg" alt="Área de cliente"><br><sub><b>A minha obra</b> · fases, reuniões e mensagens</sub></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/painel.jpg" alt="Painel da arquiteta"><br><sub><b>Mesa de trabalho</b> · pedidos, obras e portefólio</sub></td>
  </tr>
</table>

<p align="center"><img src="docs/telemovel.jpg" alt="O site no telemóvel" width="820"></p>

## 🛠️ Tecnologias

- Node.js 22+ e Express 5, páginas geradas no servidor.
- JWT com refresh token `httpOnly` com rotação.
- express-validator, helmet com CSP, express-rate-limit, compression.
- JavaScript em módulos ES por página, sem bibliotecas.
- Dados em memória com repositórios.

## 🚀 SEO e desempenho

| Página | Desempenho | Acessibilidade | Boas práticas | SEO |
| --- | :-: | :-: | :-: | :-: |
| Início (telemóvel) | 97 | 100 | 100 | 100 |
| Início (computador) | 100 | 100 | 100 | 100 |
| Projetos (telemóvel) | 96 | 100 | 100 | 100 |
| Casa em Silvalde (telemóvel) | 96 | 100 | 100 | 100 |
| Sobre (telemóvel) | 98 | 100 | 100 | 100 |
| Contactos (telemóvel) | 98 | 100 | 100 | 100 |

- Título, descrição, canonical, Open Graph, `robots.txt` e `sitemap.xml`.
- JSON-LD: `ProfessionalService`, `CreativeWork`, `Person`, `ItemList` e `BreadcrumbList`.
- Fotografias em webp com `srcset` e preload da principal; fontes com `font-display: optional`.
- Área de cliente e painel não são indexados.

## ▶️ Como pôr a correr

```bash
npm install
cp .env.example .env
npm run dev
```

Abre em `http://localhost:3007`.

| Perfil | Email | Palavra-passe |
| --- | --- | --- |
| Arquiteta | `leonor@leonorcastelo.pt` | `planta2026` |
| Cliente com obra | `ana@exemplo.pt` | `cliente2026` |
| Cliente no início | `tiago@exemplo.pt` | `cliente2026` |

## 🔌 API

| Método | Rota | Quem | O que faz |
| --- | --- | --- | --- |
| `GET` | `/api/projetos` | todos | Projetos publicados |
| `POST` | `/api/pedidos` | todos | Pedido de reunião |
| `POST` | `/api/auth/register` · `login` · `refresh` · `logout` | todos | Sessão |
| `GET` `PATCH` | `/api/auth/me` | sessão | Dados da conta |
| `GET` | `/api/conta/obra` | cliente | A obra, com fases, reuniões, desenhos e mensagens |
| `POST` | `/api/conta/obra/mensagens` | cliente | Escrever à arquiteta |
| `POST` | `/api/conta/obra/reunioes/:id/confirmar` | cliente | Confirmar presença |
| `GET` | `/api/admin/resumo` | arquiteta | Contagens e próximas reuniões |
| `GET` `PATCH` | `/api/admin/pedidos` · `/:id` | arquiteta | Pedidos, estado e notas |
| `GET` | `/api/admin/obras` | arquiteta | Todas as obras |
| `POST` | `/api/admin/obras/:id/fase` · `reunioes` · `mensagens` · `lida` | arquiteta | Gerir uma obra |
| `GET` `PATCH` | `/api/admin/projetos` · `/:id` | arquiteta | Portefólio e publicação |
| `POST` | `/api/admin/projetos/:id/mover` | arquiteta | Mudar a ordem |

---

<sub>A arquiteta, as moradas e os contactos são fictícios. As fotografias e os desenhos dos projetos pertencem ao atelier que os fez e estão aqui só como exemplo de conteúdo.</sub>
