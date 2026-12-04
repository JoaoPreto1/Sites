<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# Pulso

**Planos de treino em casa, à medida, que se instalam no telemóvel e funcionam sem rede. O site abre com um telemóvel e um relógio em 3D ligados por um fio de luz: o plano passa de um para o outro.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-r187-000000?style=flat-square&logo=threedotjs&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-offline-5A0FC8?style=flat-square&logo=pwa&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-d63aff?style=flat-square&logo=jsonwebtokens&logoColor=white)
![Lighthouse](https://img.shields.io/badge/Lighthouse-99–100%20·%20100%20·%20100%20·%20100-0cce6b?style=flat-square&logo=lighthouse&logoColor=white)

[Funcionalidades](#-funcionalidades) · [Treinar sem lesões](#-treinar-sem-lesões) · [Telemóvel e relógio](#-telemóvel-e-relógio-o-que-dá-e-o-que-não-dá) · [O design](#-o-design) · [Capturas](#-capturas) · [Tecnologias](#-tecnologias) · [Lighthouse](#-seo-e-desempenho) · [Como pôr a correr](#-como-pôr-a-correr) · [API](#-api)

</div>

<br>

![Página inicial: o telemóvel e o relógio em 3D ligados por um fio de luz, e o título "O plano vai contigo, mesmo sem rede"](docs/capa.jpg)

## 💚 Sobre o projeto

O Pulso é um serviço inventado de treino em casa. As pessoas, os planos e os treinos registados são fictícios.

Os exercícios, as imagens e os vídeos vêm da [wger.de](https://wger.de), uma base de dados aberta de exercícios feita por voluntários. Cada exercício mostra o autor e a licença que a wger indica (CC BY-SA 3.0, CC BY-SA 4.0, CC BY 4.0 ou CC0), e a página `/creditos` lista todas as imagens e vídeos usados, com autor e licença. As imagens pertencem aos seus autores. O nome dos exercícios dos planos foi escrito em português de Portugal pelo site, porque as traduções da wger em português são quase todas do Brasil (e algumas estão erradas); a página de cada exercício diz em que língua estão os passos.

## ✨ Funcionalidades

**Quem visita**
- **Telemóvel e relógio em 3D** na página inicial, com o treino de hoje no ecrã do telemóvel e a contagem de repetições no relógio. Só arranca depois do primeiro gesto (a página abre logo com um telemóvel desenhado em CSS) e fica parado com `prefers-reduced-motion`.
- **550 exercícios para casa** da wger.de (só os que se fazem com o corpo, tapete, banco, halteres, elástico, kettlebell, bola ou barra), com filtros por material, músculo e tipo, e só com imagem. Cada exercício tem passos, músculos, imagens, vídeo (quando há) e créditos.
- **Criar plano sem conta.** Oito perguntas, cada uma com a explicação de para que serve, e um resumo ao lado que se atualiza enquanto se responde: idade, peso e altura; objetivo (ganhar massa muscular, ganhar peso, força, perder peso, fôlego, postura, mobilidade, equilíbrio e autonomia, manter a forma); perguntas de saúde inspiradas no PAR-Q+; como está de forma e que esforço quer; até 3 zonas a que quer dar mais atenção (pernas, glúteos, peito e braços, costas, barriga); limitações (joelho, ombro, costas, punho, sem saltos); o material que tem em casa; dias, minutos por treino (15 a 45) e semanas (4, 6 ou 8). Vê o plano inteiro antes de criar conta; ao criar conta, o plano fica guardado sem repetir as respostas.
- **95 exercícios nos planos**, com 15 variantes de flexões e fundos (parede, inclinadas, joelhos, normais, lentas, com pausa, abertas, fechadas, pés na cadeira, com rotação, de lado a lado, pike, fundos no chão, na cadeira e entre duas cadeiras), core, costas e postura, cardio sem saltos, aquecimento com movimento e alongamentos. Cada um tem uma dica, um cuidado e a versão mais fácil.
- **As regras do plano** (ver [Treinar sem lesões](#-treinar-sem-lesões)): só entram exercícios com o material que a pessoa tem; com uma limitação, os exercícios que carregam essa articulação ficam no nível mais fácil; "sem saltos", 65 anos ou mais, gravidez, artrose ou uma operação recente tiram tudo o que tem impacto; as zonas de foco abrem todos os treinos.
- **Instalar no telemóvel** pelo código QR ou pelo link, sem loja de apps.

**Quem treina**
- **Hoje.** O treino do dia, série a série: ajusta as repetições com − e +, marca cada série com ✓ e começa sozinho o descanso. Nos exercícios por tempo (prancha, cadeira na parede) o ✓ é um cronómetro. Cada exercício tem "Técnica e segurança" com a dica, o cuidado e a versão mais fácil. Um aviso diz quando é semana de adaptação, semana leve ou quando as metas não sobem. No fim: esforço sentido de 1 a 10, como correu o dia, se houve dor (nenhuma, muscular ou numa articulação, com o que fazer), notas e minutos; e sempre à vista os sinais para parar logo. Dá para abrir e registar qualquer dia da semana.
- **Plano personalizável.** Mudar um treino de dia (só vale daí para a frente: as semanas que passaram ficam como estavam), subir ou baixar séries, repetições e descanso, trocar um exercício por outro do mesmo tipo (primeiro os que dá para fazer com o material que tem), juntar e tirar exercícios, mudar o material (os exercícios que deixaram de ser possíveis são trocados sozinhos) e a hora do lembrete. Calendário das semanas com feitos, falhados e por fazer.
- **Progresso.** Treinos feitos e seguidos, repetições e minutos, gráfico de treinos por semana, esforço médio por semana, a melhor série de cada exercício ao longo do tempo, os últimos treinos e uma tabela semana a semana.
- **Sem rede.** O plano, o treino e o progresso ficam guardados no telemóvel. O que se regista sem rede fica numa fila e é enviado quando a ligação volta.
- **Calendário, ficheiros e cinta cardíaca** (ver a secção seguinte).

**Equipa**
- **Painel.** Pessoas, planos ativos, treinos da semana, objetivos mais escolhidos, exercícios mais usados nos planos, estado dos dados da wger (com botão para atualizar) e lista de contas, com a opção de desativar uma conta.
- Os exercícios da wger atualizam-se sozinhos uma vez por semana. Os planos já guardados não mudam.

## 🩺 Treinar sem lesões

O plano segue recomendações publicadas. O site não é um médico nem um fisioterapeuta e diz isso em todas as páginas do treino.

| Regra no Pulso | De onde vem |
| --- | --- |
| Perguntas de saúde antes do plano. Com um "sim" a coração ou tensão com medicação, dor no peito, tonturas ou "o médico disse com supervisão", o plano fica leve (2 séries, nível mais fácil, sem saltos) e aparece um aviso para mostrar o plano ao médico. | Questionário [PAR-Q+](https://www.healthlinkbc.ca/living-well/physical-activity/general-information-and-tools/tools-and-resources/par-q-and-eparmed-x): com um "sim", falar com um profissional antes de começar. |
| Para ganhar massa ou peso: 8 a 12 repetições, pelo menos 3 séries, descanso de 90 s, e o plano mostra quantas séries por semana faz cada grupo (o alvo é cerca de 10). | [ACSM 2009](https://pubmed.ncbi.nlm.nih.gov/19204579/) (8 a 12 repetições para iniciados) e [Schoenfeld, Ogborn e Krieger](https://researchgate.net/profile/Brad-Schoenfeld/publication/305455324_Dose-response_relationship_between_weekly_resistance_training_volume_and_increases_in_muscle_mass_A_systematic_review_and_meta-analysis/links/59dc0269458515e9ab4527d6/Dose-response-relationship-between-weekly-resistance-training-volume-and-increases-in-muscle-mass-A-systematic-review-and-meta-analysis.pdf) (mais séries por semana, mais músculo; cerca de 10 por grupo). |
| Parar cada série a 1 a 3 repetições de não conseguir mais; nunca é preciso ir à falha. | [Atualização da ACSM de 2026](https://acsm.org/resistance-training-guidelines-update-2026/): ir à falha e a periodização complicada não mudam os resultados do adulto comum; o que conta é treinar com regularidade. |
| Proteína: cerca de 1,6 g por kg por dia, com a conta feita para o peso da pessoa. | [Morton et al., BJSM 2018](https://pubmed.ncbi.nlm.nih.gov/28698222/): acima de ~1,6 g/kg/dia não houve mais ganho de massa magra. |
| Semana 1 de adaptação (uma série a menos); de 4 em 4 semanas, se o plano continuar, uma semana leve. As metas sobem um pouco por semana, mas não sobem se o esforço médio da semana anterior foi 9 ou mais, ou se houve dor numa articulação. | Sobrecarga progressiva e variação do [ACSM 2009](https://pubmed.ncbi.nlm.nih.gov/19204579/). A semana leve e o limite de esforço 9 são regras nossas, prudentes, não números de um estudo. |
| Aquecimento de 3 a 4 minutos com movimento (marcha, balanço de pernas, gato e vaca, rotações); alongamentos parados só no fim. | Aquecimentos estruturados com movimento reduzem lesões, como o [FIFA 11+](https://pubmed.ncbi.nlm.nih.gov/28087568/) (cerca de −39% no futebol). |
| Com 65 anos ou mais: equilíbrio em todos os treinos, sem saltos e esforço no máximo moderado. | [OMS 2020](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7719906/): atividade com equilíbrio e força 3 ou mais dias por semana para prevenir quedas. |
| Gravidez ou pós-parto: sem saltos, nada deitado de costas ou de barriga para baixo, e os sinais para parar (sangramento, contrações, perda de líquido, dor no peito, tonturas). | [ACOG, parecer n.º 804](https://pubmed.ncbi.nlm.nih.gov/33481513/): o exercício é seguro e recomendado sem complicações. **Não confirmámos no texto completo** a indicação sobre estar deitado de costas, que vem de resumos; por prudência tirámos esses exercícios. |
| Dor muscular no dia seguinte é normal; dor aguda, numa articulação, que piora a mexer ou que incha, não. No registo, a dor numa articulação explica o que fazer e trava a subida das metas. | Regra de prudência comum, não um número de um estudo. |



Um site não chega a todo o lado. O Pulso faz o que é possível e diz o que não é:

| | Como funciona |
| --- | --- |
| ✅ **App no telemóvel** | É uma PWA: instala-se pelo QR ou pelo link ("Instalar" no Android, "Adicionar ao ecrã principal" no iPhone) e abre sem rede. |
| ✅ **Calendário e relógio** | Um link privado de calendário (`.ics`) para subscrever no Google Calendar ou no Calendário do iPhone. Cada treino aparece à hora escolhida, com os exercícios, e com um aviso 10 minutos antes. O aviso chega ao relógio através do telemóvel. O link pode ser trocado por um novo se for partilhado sem querer. |
| ◐ **Ficheiros** | Exportar o plano e os treinos em `.json` (e importá-los noutro aparelho ou conta) e os treinos em `.csv` para uma folha de cálculo. |
| ◐ **Cinta cardíaca** | Experimental: no Chrome (Android ou computador) liga-se a uma cinta Bluetooth que use o serviço padrão de ritmo cardíaco e mostra os batimentos no ecrã do treino. **Não foi testado com uma cinta real.** O Safari e o Firefox não têm Web Bluetooth. |
| ✕ **Apple Saúde** | Não tem acesso a partir de sites; só apps nativas do iPhone. |
| ✕ **Google Fit** | A Google está a descontinuar a API do Google Fit (anunciou o fim para 2026); a alternativa, o Health Connect, só funciona dentro de apps Android. |

## 🎨 O design

- **Conceito:** "o plano vai contigo". Azul-noite quase preto (`#070B1E`), lima elétrico (`#B8FF5C`) para o que está feito e para as ações, violeta (`#7B6CFF`) para o que está por fazer e para o relógio. A linha do pulso do logótipo repete-se no fio de luz do 3D, nos ícones e na imagem de partilha.
- **Letra:** Sora (títulos finos e grandes, com a palavra importante a negrito e a lima) e IBM Plex Mono para números, dias e etiquetas, como num ecrã de relógio.
- **3D:** three.js, com o telemóvel e o relógio feitos de caixas arredondadas, ecrãs desenhados num canvas, luzes lima e violeta, um tubo com brilho entre os dois e pontos que correm por ele. Inclina-se ligeiramente com o rato e pára quando sai do ecrã.
- **No telemóvel** as páginas da app têm uma barra em baixo (Hoje, Plano, Progresso, Exercícios), botões grandes para usar com o telemóvel no chão, e o descanso aparece num cartão fixo por cima da barra.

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

- **Node.js 22+ e Express 5** em ES Modules. Páginas geradas no servidor, sem framework no browser; um módulo de JavaScript por página.
- **Autenticação JWT:** token curto (15 minutos) e refresh token numa cookie `httpOnly` com rotação a cada uso. O browser renova a sessão antes de o token expirar.
- **Segurança:** helmet com CSP sem scripts inline, express-validator em todas as entradas, express-rate-limit (entrar, criar plano, atualizar a wger e escritas), campo-armadilha e tempo mínimo no registo, importação de ficheiros validada campo a campo.
- **Dados em memória** com repositórios (`findAll`, `findById`, `create`, `update`, `remove`) e datas calculadas a partir de hoje.
- **wger.de:** um script (`npm run wger`) junta os exercícios para casa num ficheiro; o servidor atualiza-o sozinho uma vez por semana. As imagens passam pelo servidor, que as converte em webp 4:3 (320 e 640 px, com `srcset`) e as guarda em cache; os vídeos vêm diretamente da wger.
- **PWA:** manifesto com ícones (normal e maskable), service worker com a página sem rede, as páginas da app, os pedidos do plano e as imagens dos exercícios do plano.
- **three.js r187**, num ficheiro só com as partes usadas (`npm run vendor`), carregado depois do primeiro gesto.
- **Calendário** `.ics` com fuso de Lisboa e alarmes; QR em SVG gerado no servidor; ícones gerados com sharp (`node scripts/icones.mjs`).
- Fontes locais com `font-display: optional` e letra de recurso com as mesmas medidas, imagens com largura e altura reservadas e `preload` da imagem principal.
- Acessível: navegação por teclado, contraste, leitores de ecrã (gráficos com descrição, temporizador anunciado), `prefers-reduced-motion`.

## 🚀 SEO e desempenho

- Título, descrição, `canonical` e Open Graph em todas as páginas, com imagem de partilha própria.
- JSON-LD:
  - `WebApplication` e `WebSite` (com pesquisa) na página inicial;
  - `HowTo` com os passos em cada exercício, `ItemList` na lista;
  - `FAQPage` na página do telemóvel e relógio e `BreadcrumbList`.
- `robots.txt` e `sitemap.xml` (com os 550 exercícios) deixam de fora as páginas privadas e o calendário, que também levam `noindex`.

Resultados do Lighthouse 12, em desempenho · acessibilidade · boas práticas · SEO. No telemóvel, a rede é 4G lenta simulada. Medido com o servidor em modo de produção; as páginas da app medidas com sessão iniciada.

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

As páginas privadas (e as de entrar e criar conta) têm 66–69 em SEO de propósito, porque levam `noindex`.

## ▶️ Como pôr a correr

```bash
cd pulso
npm install
npm run dev        # http://localhost:3017
npm test           # testes dos fluxos principais
npm run wger       # voltar a juntar os exercícios da wger.de (opcional)
```

Para produção, copiar `.env.example` para `.env` e definir `SITE_URL` (com https) e os dois segredos JWT. A PWA (instalar e funcionar sem rede) precisa de https, ou de `localhost`.

O servidor arranca com `--use-system-ca` para confiar nos certificados do sistema (há redes e antivírus que inspecionam o HTTPS e sem isto a ligação à wger falha).

Contas de teste:

| Perfil | Email | Palavra-passe |
| --- | --- | --- |
| Quem treina (plano de força com joelho sensível, na 3.ª semana, com um treino falhado) | `pessoa@pulso.exemplo` | `pulso-pessoa-2026` |
| Quem treina (plano para perder peso) | `tiago@pulso.exemplo` | `pulso-tiago-2026` |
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
