<div align="center">

<img src="public/img/brasao-184.webp" alt="Brasão de Freixo de Espada à Cinta" width="80">

# Freixo de Espada à Cinta

**Proposta de redesign do site do Município, com as cores do brasão e um Balcão Online para os munícipes.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-d63aff?style=flat-square&logo=jsonwebtokens&logoColor=white)
![express-validator](https://img.shields.io/badge/Validação-express--validator-000000?style=flat-square&logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-f7df1e?style=flat-square&logo=javascript&logoColor=black)
![Lighthouse](https://img.shields.io/badge/Lighthouse-95%2B%20·%20100%20·%20100%20·%20100-0cce6b?style=flat-square&logo=lighthouse&logoColor=white)

[Funcionalidades](#-funcionalidades) · [Design](#-o-design) · [Épocas](#-versões-por-época) · [Capturas](#-capturas) · [Tecnologias](#-tecnologias) · [Lighthouse](#-seo-e-desempenho) · [Correr](#-como-pôr-a-correr) · [API](#-api)

</div>

<br>

![Página inicial: o brasão sobre o Douro visto do Penedo Durão, a pesquisa e os serviços](docs/capa.jpg)

## 🏛️ Sobre o projeto

Trabalho de portefólio. **Não é oficial nem tem ligação ao Município.**

Usa o brasão verdadeiro e tira dele as cores: púrpura e ouro. As fotografias são do concelho e os factos vêm da Wikipedia. A informação prática (contactos, executivo, juntas, apoios, equipamentos, festas) foi tirada do site atual e organizada para cada coisa ter uma página.

As notícias, os avisos e os pedidos são de exemplo, com datas calculadas a partir de hoje. Os dados ficam em memória.

## ✨ Funcionalidades

**Quem visita**
- Pesquisa "O que precisa de tratar?" logo à entrada (tecla <kbd>/</kbd>).
- Menu com submenus e "O que lhe está a acontecer?" (vou ter um bebé, vou fazer obras…).
- "Hoje no concelho": o aviso principal, se os Paços estão abertos e o próximo evento.
- 20 serviços com o que levar e quanto demora, apoios, equipamentos, juntas e executivo.
- Notícias, agenda, avisos e editais; guias para viver, visitar e investir.
- Mensagem ao Município, ocorrências na via pública e newsletter.

**Munícipe (Balcão Online)**
- Pedidos de serviço com o estado passo a passo.
- Faturas da água (pagamento de demonstração) e leitura do contador.
- Ocorrências que reportou.

**Câmara**
- Pedidos, ocorrências e mensagens, com mudança de estado.
- Publicar notícias, avisos e eventos.

## 🧭 O design

- Púrpura e ouro do brasão em todo o site, com branco e um lilás claro.
- O Douro visto do Penedo Durão em ecrã inteiro, com o brasão e a pesquisa ao centro.
- Uma barra com seis ícones desenhados para o site sobe por cima da fotografia.
- Fraunces nos títulos e Public Sans no texto.
- Páginas interiores com índice e caixas laterais com o passo seguinte.
- Animações discretas, que param com `prefers-reduced-motion`.

## 🎄 Versões por época

Há uma versão para o Natal, Halloween e Pão-por-Deus, Carnaval, Amendoeira em Flor, Páscoa e Verão. Quando a data se aproxima, aparece na barra de cima a opção de a ver. Muda as cores, a fotografia e acrescenta o que acontece no concelho nessa altura. Para pré-visualizar: `/?epoca=natal` (ou `halloween`, `carnaval`, `amendoeira`, `pascoa`, `verao`, `normal`).

![As versões de Natal, Halloween, Amendoeira em Flor e Verão](docs/epocas.jpg)

<table>
  <tr>
    <td width="50%"><img src="docs/natal-destaque.jpg" alt="Destaque de Natal na página inicial"><br><sub><b>Natal</b> · o destaque da época</sub></td>
    <td width="50%"><img src="docs/menu.jpg" alt="Menu com submenus"><br><sub><b>Menu</b> · cada secção com as suas páginas</sub></td>
  </tr>
</table>

## 📸 Capturas

<table>
  <tr>
    <td width="50%"><img src="docs/inicio.jpg" alt="Página inicial"><br><sub><b>Início</b> · serviços, hoje no concelho, ficha e notícias</sub></td>
    <td width="50%"><img src="docs/servicos.jpg" alt="Catálogo de serviços"><br><sub><b>Serviços</b> · pesquisa, categorias e cada serviço aberto</sub></td>
  </tr>
  <tr>
    <td><img src="docs/municipio.jpg" alt="O Município"><br><sub><b>Município</b> · Câmara, Assembleia, freguesias, história e brasão</sub></td>
    <td><img src="docs/visitar.jpg" alt="Visitar"><br><sub><b>Visitar</b> · a vila mais manuelina de Portugal</sub></td>
  </tr>
  <tr>
    <td><img src="docs/atualidade.jpg" alt="Atualidade"><br><sub><b>Atualidade</b> · notícias, agenda, avisos e editais</sub></td>
    <td><img src="docs/noticia.jpg" alt="Notícia"><br><sub><b>Notícia</b> · texto, resumo e outras notícias</sub></td>
  </tr>
  <tr>
    <td><img src="docs/contactos.jpg" alt="Contactos"><br><sub><b>Contactos</b> · telefones, email, emergência e juntas</sub></td>
    <td><img src="docs/balcao.jpg" alt="Balcão Online"><br><sub><b>Balcão Online</b> · pedidos, água e ocorrências do munícipe</sub></td>
  </tr>
  <tr>
    <td><img src="docs/equipamentos.jpg" alt="Equipamentos municipais"><br><sub><b>Equipamentos</b> · museus, piscinas, biblioteca e ecocentro</sub></td>
    <td><img src="docs/municipio.jpg" alt="Executivo"><br><sub><b>Câmara Municipal</b> · executivo e pelouros</sub></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/painel.jpg" alt="Painel da câmara"><br><sub><b>Painel da câmara</b> · pedidos, ocorrências, mensagens e conteúdos</sub></td>
  </tr>
</table>

<p align="center"><img src="docs/telemovel.jpg" alt="O site no telemóvel: início, menu e Balcão Online" width="820"></p>

## 🛠️ Tecnologias

- Node.js 22+ e Express 5, páginas geradas no servidor.
- JWT com refresh token `httpOnly` com rotação.
- express-validator, helmet com CSP (só o OpenStreetMap como iframe), express-rate-limit.
- JavaScript em módulos ES, um por página.
- Dados em memória com repositórios.

## 🚀 SEO e desempenho

| Página (telemóvel) | Desempenho | Acessibilidade | Boas práticas | SEO |
| --- | :-: | :-: | :-: | :-: |
| Início | 97 | 100 | 100 | 100 |
| Início · versão de Natal | 97 | 100 | 100 | 100 |
| Equipamentos | 98 | 100 | 100 | 100 |
| Início (computador) | 100 | 100 | 100 | 100 |
| Município | 96 | 100 | 100 | 100 |
| Serviços | 98 | 100 | 100 | 100 |
| Viver | 97 | 100 | 100 | 100 |
| Visitar | 95 | 100 | 100 | 100 |
| Investir | 98 | 100 | 100 | 100 |
| Atualidade | 96 | 100 | 100 | 100 |
| Notícia | 97 | 100 | 100 | 100 |
| Contactos | 97 | 100 | 100 | 100 |

- Título, descrição, canonical, Open Graph, `robots.txt` e `sitemap.xml`.
- JSON-LD: `GovernmentOrganization`, `WebSite`, `GovernmentService`, `NewsArticle`, `Event`, `TouristAttraction` e `BreadcrumbList`.
- Fotografias em webp com `srcset` e preload da principal; fontes com `font-display: optional`.
- O mapa só carrega com um clique.

## ▶️ Como pôr a correr

```bash
npm install
cp .env.example .env
npm run dev
```

Abre em `http://localhost:3008`.

| Perfil | Email | Palavra-passe |
| --- | --- | --- |
| Munícipe | `maria@exemplo.pt` | `freixo2026` |
| Funcionário da câmara | `camara@exemplo.pt` | `freixo2026` |

## 🔌 API

| Método | Rota | Quem | O que faz |
| --- | --- | --- | --- |
| `GET` | `/api/servicos` · `noticias` · `noticias/:slug` · `agenda` · `avisos` · `editais` | todos | Conteúdos públicos |
| `POST` | `/api/mensagens` · `ocorrencias` · `newsletter` | todos | Formulários públicos |
| `POST` | `/api/auth/register` · `login` · `refresh` · `logout` | todos | Sessão |
| `GET` `PATCH` | `/api/auth/me` · `/me/password` | sessão | Dados da conta |
| `GET` | `/api/balcao/resumo` | munícipe | Pedidos, ocorrências, faturas e leituras |
| `POST` | `/api/balcao/pedidos` | munícipe | Novo pedido de serviço |
| `POST` | `/api/balcao/faturas/:id/pagar` | munícipe | Pagamento de demonstração |
| `POST` | `/api/balcao/leituras` | munícipe | Leitura do contador |
| `GET` | `/api/admin/resumo` | câmara | Contagens |
| `GET` `PATCH` | `/api/admin/pedidos` · `/:id` | câmara | Pedidos e mudança de estado |
| `GET` `PATCH` | `/api/admin/ocorrencias` · `/:id` | câmara | Ocorrências |
| `GET` `POST` | `/api/admin/mensagens` · `/:id/lida` | câmara | Mensagens de contacto |
| `GET` `POST` `PATCH` `DELETE` | `/api/admin/noticias` | câmara | Notícias |
| `GET` `POST` `DELETE` | `/api/admin/avisos` · `/api/admin/agenda` | câmara | Avisos e eventos |

---

<sub>Proposta não oficial, sem ligação ao Município de Freixo de Espada à Cinta. O brasão pertence ao Município. Fotografias via Wikimedia Commons: Penedo Durão e rio Douro — VetK2O3, CC BY-SA 4.0 · Torre do Galo e praia da Congida — Vitor Oliveira, CC BY-SA 2.0 · Igreja Matriz — Maragato1976, CC BY-SA 3.0 · A vila vista do alto — Carlos Cunha, CC BY-SA 3.0 · Casulos de seda — Guy Moll, CC BY 2.0 · Amendoeiras em flor — ManuelBarreira, CC BY-SA 3.0.</sub>
