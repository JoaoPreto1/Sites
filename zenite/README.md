<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# Zénite

**Planetário e observatório em Coimbra (fictício), em estilo suíço, com a Lua desta noite em 3D.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-d63aff?style=flat-square&logo=jsonwebtokens&logoColor=white)
![express-validator](https://img.shields.io/badge/Validação-express--validator-000000?style=flat-square&logo=express&logoColor=white)
![three.js](https://img.shields.io/badge/3D-three.js-000000?style=flat-square&logo=threedotjs&logoColor=white)
![Lighthouse](https://img.shields.io/badge/Lighthouse-99–100%20·%20100%20·%20100%20·%20100-0cce6b?style=flat-square&logo=lighthouse&logoColor=white)

[Funcionalidades](#-funcionalidades) · [Design](#-o-design) · [Capturas](#-capturas) · [Tecnologias](#-tecnologias) · [Lighthouse](#-seo-e-desempenho) · [Correr](#-como-pôr-a-correr) · [API](#-api)

</div>

<br>

![Página inicial: “A Lua esta noite” com a percentagem iluminada e a Lua em 3D na fase do dia](docs/capa.jpg)

## 🔭 Sobre o projeto

Um planetário inventado com uma cúpula de 18 metros, 130 cadeiras e um telescópio no telhado. Espetáculos, sessões, pessoas, preços e contactos são fictícios.

Não há fotografias: as imagens do espaço são desenhadas pelo próprio site em WebGL e canvas (`npm run arte`).

## ✨ Funcionalidades

**Quem visita**
- A Lua desta noite em 3D, com a sombra do lado certo, a percentagem iluminada e as próximas luas cheia e nova.
- Sessões do dia com a ocupação da sala e as próximas oito noites com a fase da Lua.
- Programa da semana com filtro por público e página de cada espetáculo.
- O céu hoje: calendário das fases do mês e um diagrama de porque é que a Lua muda.
- Observatório com o estado do céu no telhado, escolas e visitar.
- Reserva em três passos: bilhetes, lugares num mapa da sala com cinco anéis de cadeiras (ou "Escolher por mim") e confirmação.

**Visitante**
- Bilhetes com o código para a entrada.
- Cancelar até 2 horas antes.
- Ver porque é que o planetário cancelou uma sessão.

**Equipa**
- Sessões do dia com vendas e entradas.
- Dar entrada pelo código do bilhete (só uma vez e só no dia).
- Criar e cancelar sessões, com motivo.
- Aprovar visitas de escolas e publicar o estado do céu.

## 🎨 O design

Um cartaz suíço sobre o céu.

- A grelha de 12 colunas está desenhada no fundo de todas as páginas e tudo se alinha a ela.
- Inter muito pesada nos títulos (até 170 px) e JetBrains Mono nos números e rótulos.
- Três cores: papel (`#f1efe9`), tinta (`#111`) e vermelho (`#e63312`) só no que importa.
- A Lua é three.js com crateras e mares feitos num shader, sem texturas para descarregar. Pode ser arrastada.
- A planta da sala na página inicial é o mesmo mapa onde se escolhem os lugares.
- As fases da Lua são desenhadas em SVG para cada dia.
- O 3D só carrega 2,5 segundos depois de a página abrir e, até lá, mostra uma imagem da fase certa. Com `prefers-reduced-motion` a Lua não roda sozinha.

## 📸 Capturas

![Reservar: os bilhetes, o mapa da sala com os lugares escolhidos e o resumo](docs/reservar.jpg)

| Computador | Telemóvel |
| --- | --- |
| ![Página inicial inteira](docs/inicio-inteira.jpg) | ![Início no telemóvel](docs/inicio-telemovel.jpg) |
| ![Programa da semana](docs/sessoes.jpg) | ![Programa no telemóvel](docs/sessoes-telemovel.jpg) |
| ![Página de um espetáculo](docs/espetaculo.jpg) | ![Reservar no telemóvel](docs/reservar-telemovel.jpg) |
| ![O céu hoje: a fase da Lua e o calendário do mês](docs/ceu.jpg) | ![O céu hoje no telemóvel](docs/ceu-telemovel.jpg) |
| ![Observatório](docs/observatorio.jpg) | ![Os meus bilhetes](docs/conta-telemovel.jpg) |
| ![Escolas](docs/escolas.jpg) | ![Visitar](docs/visitar.jpg) |
| ![Os meus bilhetes](docs/conta.jpg) | ![Painel da equipa](docs/equipa.jpg) |

## 🛠️ Tecnologias

- Node.js 22+ e Express 5 em ES Modules, páginas geradas no servidor.
- JWT de 15 minutos e refresh token `httpOnly` com rotação; perfis `visitante` e `equipa`.
- express-validator, helmet com CSP, express-rate-limit, bcryptjs.
- Fase da Lua pelo ciclo médio de 29,53 dias. Pode desviar-se umas horas das efemérides oficiais, e o site diz isso.
- three.js só com as peças usadas (`npm run vendor`, 130 kB com gzip).
- Imagens geradas com `npm run arte`, em webp com `srcset`.
- Inter e JetBrains Mono locais com `font-display: optional`.
- Dados em memória com três semanas de sessões a partir de hoje.
- Testes com `node:test` (`npm test`).

## 🚀 SEO e desempenho

Título, descrição, canonical, Open Graph, JSON-LD (`TouristAttraction`, `LocalBusiness`, `Event` por sessão, `ItemList`, `BreadcrumbList`), `robots.txt` e `sitemap.xml`. As páginas privadas levam `noindex`.

Lighthouse 12 (desempenho · acessibilidade · boas práticas · SEO), em modo de produção. No telemóvel, 4G lenta simulada.

| Página | Telemóvel | Computador |
| --- | :-: | :-: |
| Início | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Sessões | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Um espetáculo | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| O céu hoje | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Observatório | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Escolas | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Visitar | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |

## ▶️ Como pôr a correr

```bash
cd zenite
npm install
npm run dev        # http://localhost:3013
npm test           # testes dos fluxos principais
```

Em produção, copiar `.env.example` para `.env` e definir `SITE_URL` e os segredos JWT.

| Perfil | Email | Palavra-passe |
| --- | --- | --- |
| Visitante (dois bilhetes futuros e uma sessão já usada) | `visitante@zenite.exemplo` | `zenite-visita-2026` |
| Equipa | `equipa@zenite.exemplo` | `zenite-equipa-2026` |

## 🔌 API

| Método | Rota | Quem | O que faz |
| --- | --- | --- | --- |
| `POST` | `/api/auth/registar` | Público | Criar conta de visitante e entrar |
| `POST` | `/api/auth/login` | Todos | Entrar; devolve o token e põe o refresh token na cookie |
| `POST` | `/api/auth/refresh` | Com cookie | Renova a sessão e roda o refresh token |
| `POST` | `/api/auth/logout` | Com cookie | Termina a sessão |
| `GET` | `/api/auth/me` | Com sessão | O perfil de quem está a usar |
| `PATCH` | `/api/auth/me/password` | Com sessão | Mudar a palavra-passe (termina as outras sessões) |
| `GET` | `/api/sessoes?dia=` | Público | Sessões de um dia, com lugares livres |
| `GET` | `/api/sessoes/:id` | Público | Uma sessão e os lugares ocupados |
| `GET` | `/api/espetaculos` | Público | Os espetáculos em cena |
| `GET` | `/api/ceu` | Público | A Lua hoje, as próximas fases, as oito noites e o céu no telhado |
| `POST` | `/api/escolas` | Público | Pedido de visita de uma escola |
| `POST` | `/api/reservas` | Visitante | Reservar bilhetes e lugares |
| `GET` | `/api/reservas/minhas` | Visitante | Os seus bilhetes |
| `POST` | `/api/reservas/:id/cancelar` | Visitante | Cancelar até 2 horas antes |
| `GET` | `/api/equipa/dia?dia=` | Equipa | Sessões do dia com vendas e entradas |
| `GET` | `/api/equipa/programa?dia=` | Equipa | As sessões dos próximos 14 dias |
| `POST` | `/api/equipa/sessoes` | Equipa | Criar uma sessão |
| `POST` | `/api/equipa/sessoes/:id/cancelar` | Equipa | Cancelar uma sessão e as reservas dela, com motivo |
| `POST` | `/api/equipa/entrada` | Equipa | Dar entrada a um bilhete pelo código |
| `GET` | `/api/equipa/escolas` | Equipa | Pedidos de visita |
| `PATCH` | `/api/equipa/escolas/:id` | Equipa | Aprovar ou recusar, com resposta |
| `PUT` | `/api/equipa/ceu` | Equipa | Publicar o estado do céu no telhado |
