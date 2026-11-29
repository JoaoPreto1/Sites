<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# Zénite

**Planetário e observatório em Coimbra (fictício). Um site em estilo suíço, com grelha à vista e tipografia grande, onde a página inicial abre com a Lua desta noite em 3D, na fase certa do dia. Os lugares da cúpula escolhem-se num mapa da sala.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-d63aff?style=flat-square&logo=jsonwebtokens&logoColor=white)
![express-validator](https://img.shields.io/badge/Validação-express--validator-000000?style=flat-square&logo=express&logoColor=white)
![three.js](https://img.shields.io/badge/3D-three.js-000000?style=flat-square&logo=threedotjs&logoColor=white)
![Lighthouse](https://img.shields.io/badge/Lighthouse-99–100%20·%20100%20·%20100%20·%20100-0cce6b?style=flat-square&logo=lighthouse&logoColor=white)

[Funcionalidades](#-funcionalidades) · [O design](#-o-design) · [Capturas](#-capturas) · [Tecnologias](#-tecnologias) · [Lighthouse](#-seo-e-desempenho) · [Como pôr a correr](#-como-pôr-a-correr) · [API](#-api)

</div>

<br>

![Página inicial: “A Lua esta noite” com a percentagem iluminada e a Lua em 3D na fase do dia](docs/capa.jpg)

## 🔭 Sobre o projeto

O Zénite é um planetário inventado, em Coimbra, com uma cúpula de 18 metros, 130 cadeiras e um telescópio no telhado. Os espetáculos, as sessões, as pessoas, os preços e os contactos são fictícios.

Não há fotografias. As imagens do espaço (Saturno, uma galáxia em espiral, as crateras da Lua, uma nebulosa, a constelação de Orionte, os rastos das estrelas e o interior da cúpula) são desenhadas pelo próprio site, com WebGL e canvas (`npm run arte`).

## ✨ Funcionalidades

**Quem visita**
- Página inicial com a Lua desta noite em 3D, que se pode rodar com o rato ou o dedo:
  - a luz vem do lado certo para a fase do dia;
  - ao lado estão a percentagem iluminada, a idade da Lua, a próxima lua cheia e a próxima lua nova, e o estado do céu no telhado.
- Sessões do dia (ou do dia seguinte, se as de hoje já acabaram), com uma barra que mostra quanto da sala já está ocupado. A próxima sessão aparece destacada a vermelho.
- As próximas oito noites com a fase da Lua de cada uma, e as noites de telhado marcadas.
- Programa dos próximos sete dias, com filtro por público (famílias, todos, pequenos, adultos). À segunda está fechado.
- Página de cada espetáculo com texto, o que se aprende, duração, idade, preços e as próximas sessões.
- **O céu hoje:**
  - a fase da Lua;
  - o calendário do mês, com a Lua desenhada em cada dia;
  - um diagrama que explica porque é que a Lua muda de forma;
  - as constelações a procurar na estação do ano.
- Observatório, com o estado do céu publicado pela equipa (limpo, algumas nuvens ou tapado) e as próximas noites no telhado.
- Escolas: os programas por ciclo e um formulário de pedido de visita.
- Visitar: horário, tabela de preços, como chegar e acessibilidade.
- Reservar:
  1. Escolher os bilhetes: adulto, criança ou sénior.
  2. Escolher os lugares num mapa da sala, com cinco anéis de cadeiras à volta do projetor, incluindo lugares para cadeira de rodas. Há também um botão "Escolher por mim", que procura lugares juntos na fila do meio.
  3. Confirmar.

  Se ainda não houver sessão iniciada, a escolha fica guardada enquanto se entra ou se cria conta.

**Visitante (com conta)**
- Vê os bilhetes próximos e os anteriores, com o código para mostrar à entrada.
- Cancela até 2 horas antes da sessão; os lugares voltam logo a ficar livres.
- Vê quando foi o planetário a cancelar uma sessão, e porquê.
- Muda a palavra-passe.

**Equipa**
- **Dia:** as sessões, com lugares vendidos, reservas e quantas pessoas já entraram. Pode escolher outro dia.
- **Entrada:** escreve o código do bilhete (com ou sem `ZN-`, em maiúsculas ou minúsculas) e o painel mostra se a pessoa pode entrar. Um bilhete só entra uma vez e só no dia da sessão.
- **Programa:** os próximos 14 dias. Pode criar sessões novas, sem sobrepor duas no mesmo sítio à mesma hora.
- **Cancelar uma sessão** (avaria, céu tapado no telhado) com um motivo: todas as reservas confirmadas passam a canceladas e o visitante vê o motivo.
- **Escolas:** aprova ou recusa os pedidos de visita, com uma resposta.
- **Céu:** publica o estado do céu no telhado, que aparece na página inicial e no observatório.

## 🎨 O design

**Conceito: um cartaz suíço sobre o céu.**
- **A grelha à vista.** As 12 colunas estão desenhadas no fundo de todas as páginas, em linhas finas, e tudo se alinha a elas: títulos, listas, tabelas e o mapa da sala.
- **Tipografia grande.** Títulos em Inter muito pesada e apertada (até 170 px na página inicial). Os rótulos, horas e números vão em JetBrains Mono pequena e em maiúsculas, como numa ficha técnica.
- **Três cores:** papel (`#f1efe9`), tinta (`#111`) e um vermelho (`#e63312`), usado só no que importa: a próxima sessão, o lugar escolhido, o dia de hoje.
- **A Lua desta noite.**
  - É 3D a sério (three.js), com crateras, mares e relevo desenhados num shader, sem texturas para descarregar.
  - A direção do Sol é calculada a partir da fase do dia, por isso a sombra fica sempre do lado certo.
  - Roda devagar e pode ser arrastada.
  - À volta, em SVG, as órbitas e um satélite vermelho a dar a volta.
- **Imagens do espaço como pranchas.** Cada espetáculo tem uma imagem escura gerada pelo site, para contrastar com o papel claro.
- **A sala vista de cima.** Na página inicial, uma planta técnica dos cinco anéis de cadeiras. Na reserva, a mesma planta passa a ser o mapa onde se escolhem os lugares.
- **Fases em todo o lado.** As fases da Lua são desenhadas em SVG para cada dia: no calendário do mês, nas oito noites e na página de entrar.
- **Movimento.**
  - Ao rolar, as secções sobem devagar.
  - A seta de cada sessão roda ao passar o rato.
  - O menu do telemóvel abre em ecrã inteiro.
  - Tudo respeita `prefers-reduced-motion`: a Lua deixa de rodar sozinha e o satélite desaparece.
- **3D leve.**
  - Até o 3D arrancar, vê-se uma imagem da Lua tirada do próprio 3D, uma para cada uma das oito fases.
  - O three.js só carrega 2,5 segundos depois de a página abrir (ou ao primeiro toque) e para de desenhar quando a Lua sai do ecrã.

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

| | |
| --- | --- |
| **Servidor** | Node.js 22+ e Express 5 em ES Modules, páginas públicas geradas no servidor |
| **Sessão** | JWT de 15 minutos e refresh token numa cookie `httpOnly` `SameSite=Strict`, rodado a cada uso (um refresh repetido termina todas as sessões da conta) |
| **Perfis** | `visitante` e `equipa`, com o perfil relido em cada pedido; o visitante só vê os seus bilhetes |
| **Validação** | express-validator em todas as entradas (lugares, bilhetes, datas, horas, códigos, pedidos de escola), com o erro junto a cada campo |
| **Segurança** | helmet (CSP sem scripts inline, HSTS em produção), express-rate-limit, bcryptjs, campo-armadilha e tempo mínimo nos formulários públicos |
| **Lua** | Fase calculada pelo ciclo médio de 29,53 dias a partir de uma lua nova conhecida. As datas podem desviar-se umas horas das efemérides oficiais, e o site diz isso |
| **3D** | three.js, só com as peças usadas (`npm run vendor` gera `public/vendor/three.min.js`, 130 kB com gzip), carregado depois da página |
| **Imagens** | Geradas pelo site com o Chrome sem janela (`npm run arte`), em webp de 480, 800 e 1200 px com `srcset`, medidas reservadas e preload da principal |
| **Browser** | JavaScript em módulos ES, um por página, sem frameworks |
| **Dados** | Repositórios em memória (`findAll`, `findById`, `create`, `update`, `remove`), com o programa e a ocupação calculados a partir de hoje: há sempre três semanas de sessões |
| **Fontes** | Inter e JetBrains Mono locais, com `font-display: optional` e fontes de recurso com medidas parecidas |
| **Testes** | `node:test` com os fluxos principais (`npm test`) |

## 🚀 SEO e desempenho

- Cada página tem título, descrição, canonical, Open Graph e Twitter Card. Os espetáculos usam a sua imagem na partilha.
- JSON-LD:
  - `TouristAttraction` e `LocalBusiness` com morada, horário e acessibilidade;
  - um `Event` para cada sessão, com hora de início no fuso de Lisboa, duração, idade, preço e disponibilidade (esgotada ou não);
  - `ItemList` e `BreadcrumbList`.
- `robots.txt` e `sitemap.xml` deixam de fora as páginas privadas (reservar, entrar, conta e painel). Essas páginas também levam `noindex`.

Resultados do Lighthouse 12, em desempenho · acessibilidade · boas práticas · SEO. No telemóvel, a rede é 4G lenta simulada. Medido com o servidor em modo de produção.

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

Para produção, copiar `.env.example` para `.env` e definir `SITE_URL` (com https) e os dois segredos JWT.

Contas de teste:

| Perfil | Email | Palavra-passe |
| --- | --- | --- |
| Visitante (dois bilhetes para os próximos dias, um no telhado, e uma sessão já usada) | `visitante@zenite.exemplo` | `zenite-visita-2026` |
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
