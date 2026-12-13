<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# Turno

**Escalas para restaurantes, sem papel: a semana feita em dez minutos, trocas aprovadas no telemóvel com as 11 horas de descanso confirmadas, e as horas prontas para o salário.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-d63aff?style=flat-square&logo=jsonwebtokens&logoColor=white)
![Testes](https://img.shields.io/badge/testes-16_a_passar-1f8a4c?style=flat-square)
![Lighthouse](https://img.shields.io/badge/Lighthouse-100%20·%20100%20·%20100%20·%20100-0cce6b?style=flat-square&logo=lighthouse&logoColor=white)

[Funcionalidades](#-funcionalidades) · [Regras](#-as-regras-que-o-turno-confirma) · [Design](#-o-design) · [Capturas](#-capturas) · [Tecnologias](#-tecnologias) · [Lighthouse](#-seo-e-desempenho) · [Correr](#-como-pôr-a-correr) · [API](#-api)

</div>

<br>

![Página inicial: o título "Escalas para restaurantes, sem papel" e a janela da app com a semana da Tasca do Largo e os pedidos de troca](docs/capa.jpg)

## 🍽️ Sobre o projeto

O Turno é uma app fictícia de escalas para restaurantes. A gerência faz a semana numa grelha, vê o custo antes de publicar e aprova as trocas que a equipa pede no telemóvel. Cada turno e cada troca passa pelas regras de descanso antes de entrar na escala. No fim do mês, as horas marcadas no ponto saem num CSV para o gabinete de contabilidade.

> Projeto fictício de demonstração. O Turno, a Tasca do Largo, a equipa e os contactos (`.exemplo`) são inventados. Os dados ficam em memória e voltam ao início quando o servidor reinicia.

## ✨ Funcionalidades

### Gerência

- **Escala da semana** numa grelha pessoa × dia: clicar num dia põe um turno, clicar num turno altera-o ou apaga-o.
- Os erros aparecem logo na grelha (contorno vermelho) e os avisos com um ponto amarelo; turnos por publicar ficam tracejados.
- **Custo da semana** por equipa (sala, cozinha, bar), com o custo por hora de cada pessoa, ainda em rascunho.
- **Publicar** avisa cada pessoa na app. Uma alteração volta a ficar por publicar.
- **Copiar a semana anterior** para uma semana vazia, saltando os turnos que já não cumprem as regras.
- **Trocas**: aprovar ou recusar as que o colega já aceitou. As regras são confirmadas outra vez no momento de aprovar.
- **Horas do mês**: escala do mês, escala até hoje, horas feitas, noturnas (22h às 7h), diferença e custo, com **CSV** separado por ponto e vírgula, que o Excel abre direto.
- **Equipa**: juntar pessoas com as equipas onde podem trabalhar, horas de contrato e custo por hora. Cada pessoa recebe uma palavra-passe provisória, mostrada uma única vez. Retirar alguém tira-lhe o acesso e os turnos futuros.

### Quem faz turnos

- **A minha semana**: os seus turnos, quem está de serviço no mesmo dia e os avisos (escala publicada, trocas aceites ou aprovadas).
- **Pedir troca**: escolher o turno e ver logo quais colegas podem ficar com ele, e porquê os outros não podem.
- **Responder** aos pedidos dos colegas, com o efeito no seu próprio descanso e horas.
- **Ponto**: marcar a entrada até uma hora antes do turno e a saída no fim. Uma entrada esquecida fecha sozinha 16 horas depois.

### Público

- Página inicial com a janela da app, as regras das trocas, a folha de horas, para quem é, preços e perguntas frequentes.
- Criar a conta do restaurante (30 dias de experiência) e entrar, com botões para as contas da demonstração.

## ⚖️ As regras que o Turno confirma

| Regra | Tipo |
| --- | --- |
| 11 horas de descanso entre o fim de um turno e o início do seguinte | Erro |
| Turnos sobrepostos | Erro |
| Um turno não passa de 12 horas | Erro |
| No máximo 6 dias seguidos de trabalho | Erro |
| Só trabalha na sala, na cozinha ou no bar quem está habilitado | Erro |
| Passar das horas semanais do contrato | Aviso |

O descanso diário de 11 horas segue o Código do Trabalho (artigo 214.º). Os limites de 12 horas por turno e 6 dias seguidos são regras simplificadas desta demonstração, não uma leitura jurídica completa (bancos de horas, regimes de adaptabilidade e convenções coletivas não estão contemplados).

## 🎨 O design

- **Conceito:** a folha de escala afixada na cozinha, passada a limpo. Papel cinzento, tinta quase preta e latão, como uma placa de serviço.
- **Paleta:** fundo `#e8e8e3`, tinta `#181715`, latão `#bfb21a`, e uma cor suave por equipa: sala `#e9e4b8`, cozinha `#d3e2dc`, bar `#ecd8cc`.
- **Letra:** Schibsted Grotesk para tudo, JetBrains Mono para as horas, que alinham na coluna.
- **Herói:** a própria app, em HTML, com a semana da Tasca do Largo, uma troca tracejada e o painel de pedidos ao lado. Os números batem certo com os dados da demonstração.
- **Página cheia:** trocas com dois telemóveis, a folha de horas, três tipos de casa, três passos para começar, preços e perguntas. Nada de faixas de números nem estrelas.
- **No telemóvel**, a app tem uma barra de separadores em baixo e a grelha da escala desliza na horizontal, com os nomes fixos.

## 📸 Capturas

| Computador | Telemóvel |
| --- | --- |
| ![Escala da gerência: grelha da semana, estado, custo por equipa e legenda](docs/escala-pc.png) | ![Escala no telemóvel com os nomes fixos](docs/escala-tel.png) |
| ![Trocas da gerência: por aprovar, à espera do colega e já decididas](docs/aprovar-pc.png) | ![A minha semana: os turnos de cada dia e quem está de serviço](docs/semana-tel.png) |
| ![Trocas de quem faz turnos: pedir uma troca e os pedidos recebidos e enviados](docs/trocas-pc.png) | ![Trocas no telemóvel](docs/trocas-tel.png) |
| ![Horas do mês por pessoa, com noturnas, diferença e custo](docs/horas-pc.png) | ![Ponto: a hora, o turno de hoje e o botão de marcar saída](docs/ponto-tel.png) |
| ![Equipa: fichas das pessoas e formulário para juntar alguém](docs/equipa-pc.png) | ![Página inicial no telemóvel](docs/inicio-ecra-tel.png) |
| ![Entrar, com as contas da demonstração](docs/entrar-pc.png) | |

<details>
<summary>Página inicial completa</summary>

![Página inicial completa no computador](docs/inicio-pc.png)

</details>

## 🛠️ Tecnologias

- Node.js 22+ e Express 5 em ES Modules, páginas geradas no servidor, um módulo JS por página, sem framework no browser.
- JWT com token de 15 minutos e refresh token em cookie `httpOnly` (`SameSite=Strict`) com rotação; um refresh token reutilizado termina todas as sessões da conta.
- helmet com CSP sem scripts inline, express-validator em todas as entradas, express-rate-limit (login, escrita e API), compression.
- Dados em memória com repositórios (`findAll`, `findById`, `create`, `update`, `remove`) e sete semanas de turnos calculadas a partir de hoje.
- Horas guardadas como hora local de Lisboa; as contas fazem-se em minutos, por isso turnos que passam da meia-noite e horas noturnas ficam certos.
- Fontes locais com `font-display: optional` e letra de recurso com medidas ajustadas.
- Testes com `node:test`: regras de descanso, horas noturnas, sessões, permissões, troca completa, validação e CSV.

## 🚀 SEO e desempenho

Título, descrição, `canonical`, Open Graph com imagem própria, JSON-LD (`SoftwareApplication` com os três planos, `WebSite`, `FAQPage`, `BreadcrumbList`), `robots.txt` e `sitemap.xml`. As páginas da app têm `noindex`.

Lighthouse 12 (desempenho · acessibilidade · boas práticas · SEO), medido a 13 dez 2026 com o servidor local. No telemóvel, 4G lenta simulada. As páginas da app foram medidas com sessão iniciada e não têm SEO por serem privadas.

| Página | Telemóvel | Computador |
| --- | :-: | :-: |
| Início | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Entrar | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Experimentar | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Privacidade | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Escala | 100 · 100 · 100 · — | 100 · 100 · 100 · — |
| Trocas (gerência) | 100 · 100 · 100 · — | 100 · 100 · 100 · — |
| Horas | 100 · 100 · 100 · — | 100 · 100 · 100 · — |
| Equipa | 100 · 100 · 100 · — | 100 · 100 · 100 · — |
| A minha semana | 100 · 100 · 100 · — | 100 · 100 · 100 · — |
| Trocas (equipa) | 100 · 100 · 100 · — | 100 · 100 · 100 · — |
| Ponto | 100 · 100 · 100 · — | 100 · 100 · 100 · — |

## ▶️ Como pôr a correr

```bash
cd turno
npm install
npm run dev        # http://localhost:3018
npm test           # testes das regras e da API
```

Em produção, copiar `.env.example` para `.env` e definir `SITE_URL` (https) e os dois segredos JWT.

### Contas de teste

Palavra-passe de todas: `turno-demo-2026`

| Perfil | Email | O que tem para ver |
| --- | --- | --- |
| Gerente (Sofia) | `gerente@turno.exemplo` | Escala, uma troca por aprovar, horas e equipa |
| Sala (Marta) | `marta@turno.exemplo` | Um pedido de troca da Inês por responder |
| Sala e bar (Tiago) | `tiago@turno.exemplo` | Aceitou ficar com a sexta da Marta |
| Sala (Carla) | `carla@turno.exemplo` | Costuma ter um turno a decorrer à tarde, para marcar a saída no ponto |

Também existem `ines`, `joao`, `ana`, `pedro`, `rui` e `beatriz` `@turno.exemplo`.

## 🔌 API

| Método | Rota | Quem | O que faz |
| --- | --- | --- | --- |
| `POST` | `/api/auth/registar` | Público | Criar o restaurante e a conta da gerência |
| `POST` | `/api/auth/login` | Público | Entrar |
| `POST` | `/api/auth/refresh` | Cookie | Renovar a sessão (roda o refresh token) |
| `POST` | `/api/auth/logout` | Cookie | Sair |
| `GET` | `/api/auth/me` | Conta | A conta e o restaurante |
| `PATCH` | `/api/auth/me/password` | Conta | Mudar a palavra-passe |
| `GET` | `/api/escala?semana=` | Gerência | A semana com regras, horas e custo |
| `POST` | `/api/escala/publicar` | Gerência | Publicar a semana e avisar a equipa |
| `POST` | `/api/escala/copiar` | Gerência | Copiar a semana anterior |
| `POST` | `/api/turnos` | Gerência | Novo turno |
| `PATCH` | `/api/turnos/:id` | Gerência | Alterar um turno |
| `DELETE` | `/api/turnos/:id` | Gerência | Apagar um turno |
| `GET` | `/api/horas?mes=` | Gerência | Horas do mês por pessoa |
| `GET` | `/api/horas.csv?mes=` | Gerência | As mesmas horas em CSV |
| `GET` | `/api/equipa` | Gerência | Pessoas da equipa |
| `POST` | `/api/equipa` | Gerência | Juntar uma pessoa (devolve a palavra-passe provisória) |
| `PATCH` | `/api/equipa/:id` | Gerência | Alterar ou retirar uma pessoa |
| `GET` | `/api/trocas` | Conta | Trocas (todas para a gerência, as suas para a equipa) |
| `POST` | `/api/trocas/:id/decidir` | Gerência | Aprovar ou recusar |
| `GET` | `/api/turnos/:id/candidatos` | Equipa | Colegas que podem ficar com o turno |
| `POST` | `/api/trocas` | Equipa | Pedir uma troca |
| `POST` | `/api/trocas/:id/responder` | Equipa | Aceitar ou recusar um pedido |
| `POST` | `/api/trocas/:id/cancelar` | Equipa | Cancelar o seu pedido |
| `GET` | `/api/eu/semana?semana=` | Equipa | A sua semana publicada |
| `GET` | `/api/ponto` | Equipa | Estado do ponto e últimas marcações |
| `POST` | `/api/ponto/entrada` | Equipa | Marcar entrada |
| `POST` | `/api/ponto/saida` | Equipa | Marcar saída |
| `GET` | `/api/avisos` | Conta | Avisos da conta |
| `POST` | `/api/avisos/lidos` | Conta | Marcar os avisos como lidos |
