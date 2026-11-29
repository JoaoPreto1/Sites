<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# Cume

**Expedições de montanha (fictício), do Pico ao Mont Blanc. O site abre com o nome escondido atrás de um pico nevado e conta, ao rolar, o dia do cume: as fotografias mudam e a altitude vai subindo até aos 4061 metros.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-d63aff?style=flat-square&logo=jsonwebtokens&logoColor=white)
![express-validator](https://img.shields.io/badge/Validação-express--validator-000000?style=flat-square&logo=express&logoColor=white)
![Lighthouse](https://img.shields.io/badge/Lighthouse-95–100%20·%20100%20·%20100%20·%20100-0cce6b?style=flat-square&logo=lighthouse&logoColor=white)

[Funcionalidades](#-funcionalidades) · [O design](#-o-design) · [Capturas](#-capturas) · [Tecnologias](#-tecnologias) · [Lighthouse](#-seo-e-desempenho) · [Como pôr a correr](#-como-pôr-a-correr) · [API](#-api)

</div>

<br>

![Página inicial: a palavra CUME atrás do pico nevado, com o céu recortado da fotografia](docs/capa.jpg)

## 🏔️ Sobre o projeto

A Cume é uma empresa inventada, do Porto, que leva grupos pequenos a cinco montanhas: Pico (Açores), Picos da Europa, Gran Paradiso, Grossglockner e Mont Blanc. A empresa, os guias, os clientes, as datas e os preços são fictícios. As montanhas, as altitudes, as vias e os refúgios são reais. As fotografias são do [Unsplash](https://unsplash.com/license) e pertencem aos seus autores.

## ✨ Funcionalidades

**Quem visita**
- Página inicial com o nome atrás da montanha: o céu da fotografia foi recortado (`npm run recorte`), por isso a neve passa à frente das letras. Ao rolar, o nome e a montanha afastam-se a ritmos diferentes.
- **A subida:** quatro momentos do dia do cume (04:00 no refúgio, 05:30 no glaciar, a aresta, o cume). Ao rolar, as fotografias trocam por trás do texto e um altímetro conta dos 2732 aos 4061 metros.
- As cinco montanhas desenhadas lado a lado, cada uma com a altura certa.
- Os quatro níveis como uma escada, as próximas saídas e os guias.
- **Expedições:** filtro por nível e uma página por montanha com:
  - os factos (nível, dias, grupo, guias por pessoa, preço);
  - o perfil de altitude dia a dia, desenhado em SVG;
  - o plano de cada dia, o que está incluído, o que não está e o que levar;
  - as datas com os lugares livres.
- **Calendário:** as saídas mês a mês, com filtro por montanha. Cada lugar é um quadrado; a partir de três pessoas a saída fica garantida.
- **Guias** e **Preparação:** plano de treino de oito semanas e perguntas frequentes.
- **Reservar:**
  1. Escolher de 1 a 4 pessoas.
  2. Preencher cada participante: nome, data de nascimento, experiência e contacto de emergência.
  3. Escolher os extras: aluguer de material e quarto individual.

  O total e o sinal (30%) são calculados na hora. A escolha fica guardada enquanto se entra na conta.
- **Regras na reserva:**
  - idade mínima de 18 anos nos glaciares e 14 anos nos trilhos;
  - o Mont Blanc só aceita quem já fez glaciar;
  - não há reservas a menos de 7 dias da partida;
  - não se reservam mais lugares do que os livres.

**Cliente (com conta)**
- Vê as expedições com o código, os participantes, o total e o estado do pagamento.
- Tem uma lista "antes de partir" (seguro, atestado, material) com barra de progresso.
- Cancela segundo a política, e vê antes quanto recebe de volta:
  - mais de 60 dias antes, devolvemos tudo menos 50 €;
  - entre 30 e 60 dias, fica o sinal;
  - menos de 30 dias, não há devolução.
- Vê os avisos da equipa, como "a vigiar o tempo" ou uma saída cancelada e porquê.

**Equipa**
- **Saídas:** a lista com a ocupação e o estado, e um aviso das reservas com sinal por pagar.
- **Em cada saída:**
  - os participantes, a experiência de cada um e a lista "antes de partir";
  - o pagamento de cada reserva (por pagar, sinal, total);
  - as condições publicadas para os clientes (tudo a postos, a vigiar o tempo, adiada).
- **Criar saídas.** Não deixa marcar a menos de 14 dias nem pôr um guia em duas saídas ao mesmo tempo.
- **Cancelar uma saída.** Todas as reservas passam a canceladas, com o valor a devolver.

## 🎨 O design

**Conceito: o scroll é a subida.**
- **O nome atrás da montanha.** "CUME" em Archivo muito larga e pesada, por trás de uma fotografia com o céu recortado. O fundo azul por trás das letras é um gradiente com as cores medidas no próprio céu da foto (`#0062ae` a `#1a8bd2`), para não se notar a costura.
- **Câmara de cinema.**
  - Na subida, as fotografias ficam presas atrás do texto e trocam com um fundido lento.
  - O texto passa por cima e o altímetro, em letra mono, conta os metros entre um passo e o seguinte.
- **Tipografia de montanha.**
  - Archivo variável: muito estreita e pesada nos títulos, como placas de trilho; muito larga no logótipo.
  - JetBrains Mono nas altitudes, horas e rótulos, como num altímetro.
- **Cores:** noite (`#0d1a2b`), neve (`#f5f7fa`) e laranja de equipamento (`#ff6a2b`), usado só no que importa: o nível, o cume no perfil, o botão de confirmar.
- **Vidro sobre as fotografias.** A próxima saída, os factos de cada montanha e os cartões levam vidro fosco (`backdrop-filter`) por cima das fotos.
- **Movimento.**
  - As secções sobem ao aparecer e o menu do telemóvel abre em ecrã inteiro.
  - Com `prefers-reduced-motion`, o nome e a montanha deixam de se mexer.
  - Sem JavaScript, a subida mostra cada passo com a sua fotografia.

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

| | |
| --- | --- |
| **Servidor** | Node.js 22+ e Express 5 em ES Modules, páginas públicas geradas no servidor |
| **Sessão** | JWT de 15 minutos e refresh token numa cookie `httpOnly` `SameSite=Strict`, rodado a cada uso (um refresh repetido termina todas as sessões da conta) |
| **Perfis** | `cliente` e `equipa`, com o perfil relido em cada pedido; o cliente só vê as suas reservas |
| **Validação** | express-validator em todas as entradas (participantes, datas de nascimento, contactos, extras, pagamentos, condições), com o erro junto a cada campo |
| **Segurança** | helmet (CSP sem scripts inline, HSTS em produção), express-rate-limit, bcryptjs, campo-armadilha e tempo mínimo no registo |
| **Imagens** | Fotografias do Unsplash em webp de 480, 800, 1200 e 1920 px (`npm run fotos`), com `srcset`, medidas reservadas e preload da principal; céu recortado no Chrome sem janela (`npm run recorte`) |
| **Fontes** | Archivo (variável em peso e largura) e JetBrains Mono locais, com `font-display: optional` e fontes de recurso com medidas parecidas. O nome da página inicial usa um ficheiro de 1 kB só com as letras C, U, M e E |
| **Browser** | JavaScript em módulos ES, um por página, sem frameworks |
| **Dados** | Repositórios em memória (`findAll`, `findById`, `create`, `update`, `remove`), com as saídas dos próximos 12 meses e a ocupação calculadas a partir de hoje |
| **Testes** | `node:test` com os fluxos principais (`npm test`) |

## 🚀 SEO e desempenho

- Cada página tem título, descrição, canonical, Open Graph e Twitter Card. As expedições usam a sua fotografia na partilha.
- JSON-LD:
  - `TravelAgency` com as ofertas;
  - um `TouristTrip` por montanha, com o itinerário dia a dia e as saídas como ofertas;
  - um `Event` por saída, com o estado (adiada, cancelada);
  - `FAQPage` na preparação e `BreadcrumbList`.
- `robots.txt` e `sitemap.xml` deixam de fora as páginas privadas. Essas páginas também levam `noindex`.
- Para o telemóvel:
  - as fotografias da subida só se pedem ao primeiro scroll;
  - as fotografias com muito detalhe de rocha e neve levam menos qualidade.

Resultados do Lighthouse 12, em desempenho · acessibilidade · boas práticas · SEO. No telemóvel, a rede é 4G lenta simulada. Medido com o servidor em modo de produção.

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

Para produção, copiar `.env.example` para `.env` e definir `SITE_URL` (com https) e os dois segredos JWT.

Contas de teste:

| Perfil | Email | Palavra-passe |
| --- | --- | --- |
| Cliente (Gran Paradiso no verão com sinal pago, e o Pico já feito) | `cliente@cume.exemplo` | `cume-cliente-2026` |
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
