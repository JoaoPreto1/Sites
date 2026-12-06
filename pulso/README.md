<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# Pulso

**Planos de treino em casa, feitos à medida, que se instalam no telemóvel e funcionam sem rede.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-r187-000000?style=flat-square&logo=threedotjs&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-offline-5A0FC8?style=flat-square&logo=pwa&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-d63aff?style=flat-square&logo=jsonwebtokens&logoColor=white)
![Lighthouse](https://img.shields.io/badge/Lighthouse-99–100%20·%20100%20·%20100%20·%20100-0cce6b?style=flat-square&logo=lighthouse&logoColor=white)

[Funcionalidades](#-funcionalidades) · [Treinar sem lesões](#-treinar-sem-lesões) · [Design](#-o-design) · [Capturas](#-capturas) · [Tecnologias](#-tecnologias) · [Lighthouse](#-seo-e-desempenho) · [Correr](#-como-pôr-a-correr) · [API](#-api)

</div>

<br>

![Página inicial: o telemóvel e o relógio em 3D ligados por um fio de luz, e o título "O plano vai contigo, mesmo sem rede"](docs/capa.jpg)

## 💚 Sobre o projeto

Serviço inventado: as pessoas, os planos e os treinos são fictícios.

Os exercícios, imagens e vídeos vêm da [wger.de](https://wger.de), uma base de dados aberta. Cada exercício mostra o autor e a licença, e a página `/creditos` lista tudo. As imagens pertencem aos seus autores. Os nomes dos exercícios foram escritos em português de Portugal, porque as traduções da wger são quase todas do Brasil.

## ✨ Funcionalidades

**Quem visita**
- Página inicial com um telemóvel e um relógio em 3D. Só arranca depois do primeiro gesto e fica parado com `prefers-reduced-motion`.
- 550 exercícios para casa, com filtros por material, músculo e tipo.
- Criar plano sem conta: oito perguntas (idade, objetivo, saúde, forma, zonas de foco, limitações, material, dias e semanas) e um resumo ao lado. O plano vê-se todo antes de criar conta.
- 95 exercícios nos planos, cada um com uma dica, um cuidado e uma versão mais fácil.
- Instalar no telemóvel pelo QR, sem loja de apps.

**Quem treina**
- **Hoje:** o treino série a série, com descanso automático, cronómetro nos exercícios por tempo e, no fim, esforço de 1 a 10, dor e notas.
- **Plano:** mudar um treino de dia sem mexer nas semanas passadas, subir ou baixar séries, repetições e descanso, trocar exercícios pelo material que se tem.
- **Progresso:** treinos por semana, esforço médio e a melhor série de cada exercício.
- **Sem rede:** o que se regista fica numa fila e é enviado quando a ligação volta.
- Calendário, ficheiros e cinta cardíaca (ver mais abaixo).

**Equipa**
- Painel com pessoas, planos, treinos da semana, exercícios mais usados e estado dos dados da wger. Dá para desativar contas.
- Os exercícios da wger atualizam-se sozinhos uma vez por semana.

## 🩺 Treinar sem lesões

O plano segue recomendações publicadas. O site não substitui um médico e diz isso nas páginas do treino.

| Regra | Fonte |
| --- | --- |
| Perguntas de saúde antes do plano. Com um "sim" importante, o plano fica leve e aparece um aviso para o mostrar ao médico. | [PAR-Q+](https://www.healthlinkbc.ca/living-well/physical-activity/general-information-and-tools/tools-and-resources/par-q-and-eparmed-x) |
| Para ganhar massa: 8 a 12 repetições, 3 séries ou mais, cerca de 10 séries por semana por grupo. | [ACSM 2009](https://pubmed.ncbi.nlm.nih.gov/19204579/) e [Schoenfeld et al.](https://researchgate.net/profile/Brad-Schoenfeld/publication/305455324_Dose-response_relationship_between_weekly_resistance_training_volume_and_increases_in_muscle_mass_A_systematic_review_and_meta-analysis/links/59dc0269458515e9ab4527d6/Dose-response-relationship-between-weekly-resistance-training-volume-and-increases-in-muscle-mass-A-systematic-review-and-meta-analysis.pdf) |
| Parar a 1 a 3 repetições da falha. | [ACSM 2026](https://acsm.org/resistance-training-guidelines-update-2026/) |
| Proteína: cerca de 1,6 g por kg por dia. | [Morton et al. 2018](https://pubmed.ncbi.nlm.nih.gov/28698222/) |
| Semana 1 de adaptação, semana leve de 4 em 4, e as metas não sobem com esforço 9 ou dor numa articulação. | [ACSM 2009](https://pubmed.ncbi.nlm.nih.gov/19204579/). A semana leve e o limite 9 são regras nossas. |
| Aquecimento com movimento; alongamentos parados só no fim. | [FIFA 11+](https://pubmed.ncbi.nlm.nih.gov/28087568/) |
| 65 anos ou mais: equilíbrio em todos os treinos e sem saltos. | [OMS 2020](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7719906/) |
| Gravidez: sem saltos, nada deitado de costas ou de barriga, e os sinais para parar. | [ACOG, parecer 804](https://pubmed.ncbi.nlm.nih.gov/33481513/). A parte de estar deitado de costas não foi confirmada no texto completo. |

## 📱 Telemóvel e relógio

| | |
| --- | --- |
| ✅ App | PWA: instala-se pelo QR ou pelo link e abre sem rede. |
| ✅ Calendário | Link privado `.ics` com cada treino e aviso 10 minutos antes, que chega ao relógio pelo telemóvel. |
| ◐ Ficheiros | Exportar e importar em `.json`, exportar em `.csv`. |
| ◐ Cinta cardíaca | Experimental, por Web Bluetooth no Chrome. **Não foi testado com uma cinta real.** |
| ✕ Apple Saúde | Só apps nativas têm acesso. |
| ✕ Google Fit | A API está a ser descontinuada; o Health Connect só funciona em apps Android. |

## 🎨 O design

A ideia é "o plano vai contigo".

- **Cores:** azul-noite (`#070B1E`), lima (`#B8FF5C`) para o que está feito e violeta (`#7B6CFF`) para o que falta.
- **Letra:** Sora nos títulos e IBM Plex Mono nos números, como num ecrã de relógio.
- **3D:** telemóvel e relógio em three.js ligados por um tubo de luz. Pára quando sai do ecrã.
- **No telemóvel:** barra em baixo (Hoje, Plano, Progresso, Exercícios) e botões grandes para usar com o telemóvel no chão.

## 📸 Capturas

| Computador | Telemóvel |
| --- | --- |
| ![Hoje: o treino com as séries marcadas, o esforço e como correu](docs/hoje.jpg) | ![Hoje no telemóvel](docs/hoje-telemovel.jpg) |
| ![O plano: calendário das semanas e os treinos com os controlos de séries, repetições e descanso](docs/plano.jpg) | ![O plano no telemóvel](docs/plano-telemovel.jpg) |
| ![Progresso: frase-resumo, treinos por semana, esforço e melhor série](docs/progresso.jpg) | ![Progresso no telemóvel](docs/progresso-telemovel.jpg) |
| ![Criar plano: as perguntas com a explicação à esquerda e o resumo ao lado](docs/criar-formulario.jpg) | ![Criar plano no telemóvel](docs/criar-telemovel.jpg) |
| ![O plano gerado: notas e os três treinos](docs/criar.jpg) | ![Início no telemóvel](docs/inicio-telemovel.jpg) |
| ![Lista de exercícios da wger.de com filtros](docs/exercicios.jpg) | ![Um exercício no telemóvel](docs/exercicio-telemovel.jpg) |
| ![Um exercício: imagens, passos, músculos e créditos](docs/exercicio.jpg) | |
| ![Telemóvel e relógio: o que funciona, instalar, calendário, ficheiros e cinta](docs/sincronizar.jpg) | ![Painel da equipa](docs/painel.jpg) |

![Página inicial inteira](docs/inicio.jpg)

## 🛠️ Tecnologias

- Node.js 22+ e Express 5 em ES Modules, páginas geradas no servidor, um módulo JS por página.
- JWT com token de 15 minutos e refresh token em cookie `httpOnly` com rotação.
- helmet com CSP sem scripts inline, express-validator, express-rate-limit.
- Dados em memória com repositórios e datas calculadas a partir de hoje.
- Exercícios da wger juntos com `npm run wger`; imagens convertidas para webp no servidor.
- PWA com service worker; three.js r187 carregado só depois do primeiro gesto.
- Calendário `.ics`, QR em SVG e ícones gerados com sharp.

## 🚀 SEO e desempenho

Título, descrição, `canonical`, Open Graph, JSON-LD (`WebApplication`, `HowTo`, `ItemList`, `FAQPage`, `BreadcrumbList`), `robots.txt` e `sitemap.xml` com os 550 exercícios.

Lighthouse 12 (desempenho · acessibilidade · boas práticas · SEO), em modo de produção. No telemóvel, 4G lenta simulada.

| Página | Telemóvel | Computador |
| --- | :-: | :-: |
| Início (3D) | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Exercícios | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Um exercício | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Criar plano | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Telemóvel e relógio | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Créditos | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Hoje | 99 · 100 · 100 · 69 | 100 · 100 · 100 · 69 |
| Plano | 99 · 100 · 100 · 69 | 100 · 100 · 100 · 69 |
| Progresso | 100 · 100 · 100 · 66 | 100 · 100 · 100 · 66 |
| Conta | 100 · 100 · 100 · 66 | 100 · 100 · 100 · 66 |
| Painel | 100 · 100 · 100 · 66 | 100 · 100 · 100 · 66 |

As páginas privadas têm 66–69 em SEO de propósito, porque levam `noindex`.

## ▶️ Como pôr a correr

```bash
cd pulso
npm install
npm run dev        # http://localhost:3017
npm test           # testes dos fluxos principais
npm run wger       # voltar a juntar os exercícios da wger.de (opcional)
```

Em produção, copiar `.env.example` para `.env` e definir `SITE_URL` e os segredos JWT. A PWA precisa de https (ou `localhost`). O servidor usa `--use-system-ca` para a ligação à wger funcionar em redes que inspecionam o HTTPS.

| Perfil | Email | Palavra-passe |
| --- | --- | --- |
| Quem treina (joelho sensível, 3.ª semana) | `pessoa@pulso.exemplo` | `pulso-pessoa-2026` |
| Quem treina (perder peso) | `tiago@pulso.exemplo` | `pulso-tiago-2026` |
| Equipa | `equipa@pulso.exemplo` | `pulso-equipa-2026` |

## 🔌 API

| Método | Rota | Quem | O que faz |
| --- | --- | --- | --- |
| `POST` | `/api/auth/registar` | Público | Criar conta e entrar |
| `POST` | `/api/auth/login` | Todos | Entrar; devolve o token e põe o refresh token na cookie |
| `POST` | `/api/auth/refresh` | Com cookie | Renova a sessão e roda o refresh token |
| `POST` | `/api/auth/logout` | Com cookie | Termina a sessão |
| `GET` | `/api/auth/me` | Com sessão | O perfil de quem está a usar |
| `PATCH` | `/api/auth/me/password` | Com sessão | Mudar a palavra-passe (termina as outras sessões) |
| `GET` | `/api/exercicios?q=&material=&musculo=&categoria=&imagem=&pagina=` | Público | Procurar nos exercícios da wger |
| `GET` | `/api/catalogo` | Público | Os exercícios que os planos usam, por tipo e material |
| `GET` | `/api/exercicios/plano/:slug` | Público | Um exercício dos planos, com os dados da wger |
| `POST` | `/api/planos/gerar` | Público | Gerar um plano a partir do perfil (com idade, saúde e foco opcionais), sem guardar; devolve também o ritmo das semanas |
| `POST` | `/api/planos` | Pessoa | Gerar e guardar o plano (passa a ser o ativo) |
| `GET` | `/api/plano` | Pessoa | O plano ativo, com as sessões e os exercícios |
| `PATCH` | `/api/plano` | Pessoa | Mudar o nome ou a hora do lembrete |
| `PATCH` | `/api/plano/material` | Pessoa | Mudar o material (troca o que deixou de ser possível) |
| `PATCH` | `/api/plano/dias/:diaId` | Pessoa | Mudar um treino de dia da semana |
| `PATCH` | `/api/plano/dias/:diaId/itens/:itemId` | Pessoa | Séries, meta e descanso de um exercício |
| `POST` | `/api/plano/dias/:diaId/itens/:itemId/trocar` | Pessoa | Trocar por outro exercício do mesmo tipo |
| `POST` | `/api/plano/dias/:diaId/itens` | Pessoa | Juntar um exercício a um treino |
| `DELETE` | `/api/plano/dias/:diaId/itens/:itemId` | Pessoa | Tirar um exercício (fica sempre um mínimo de dois) |
| `GET` | `/api/plano/alternativas/:slug` | Pessoa | Exercícios para trocar, primeiro os possíveis com o material |
| `GET` | `/api/treino?data=` | Pessoa | O treino de um dia, com as metas dessa semana e o registo |
| `PUT` | `/api/registos/:data` | Pessoa | Registar ou corrigir o treino de um dia (com esforço, sensação, dor e notas) |
| `DELETE` | `/api/registos/:data` | Pessoa | Apagar o registo de um dia |
| `GET` | `/api/progresso` | Pessoa | Totais, semanas, esforço, melhor série e histórico |
| `GET` | `/api/exportar.json` | Pessoa | Plano e treinos num ficheiro |
| `POST` | `/api/importar` | Pessoa | Importar um ficheiro exportado (passa a ser o plano ativo) |
| `GET` | `/api/registos.csv` | Pessoa | Os treinos para folha de cálculo |
| `GET` | `/api/plano.ics` | Pessoa | O plano como ficheiro de calendário |
| `GET` | `/api/calendario` | Pessoa | O link privado de subscrição do calendário |
| `POST` | `/api/calendario/novo` | Pessoa | Trocar o link (o antigo deixa de funcionar) |
| `GET` | `/cal/:token.ics` | Com o link | O calendário subscrito |
| `GET` | `/api/equipa/resumo` | Equipa | Números, objetivos, exercícios mais usados, wger e pessoas |
| `POST` | `/api/equipa/wger/sync` | Equipa | Voltar a buscar os exercícios à wger.de |
| `PATCH` | `/api/equipa/pessoas/:id` | Equipa | Ativar ou desativar uma conta |
