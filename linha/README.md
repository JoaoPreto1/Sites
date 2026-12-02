<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# Linha

**Alfaiataria por medida (fictícia), no Chiado. O site abre com um tecido de risca de giz em 3D que cai em pregas e cede onde passa o rato, atravessado por uma fita métrica. "Feito à tua medida."**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-r187-000000?style=flat-square&logo=threedotjs&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-d63aff?style=flat-square&logo=jsonwebtokens&logoColor=white)
![Lighthouse](https://img.shields.io/badge/Lighthouse-99–100%20·%20100%20·%20100%20·%20100-0cce6b?style=flat-square&logo=lighthouse&logoColor=white)

[Funcionalidades](#-funcionalidades) · [O design](#-o-design) · [Capturas](#-capturas) · [Tecnologias](#-tecnologias) · [Lighthouse](#-seo-e-desempenho) · [Como pôr a correr](#-como-pôr-a-correr) · [API](#-api)

</div>

<br>

![Página inicial: o pano de risca de giz em 3D, a fita métrica e o título "Feito à tua medida"](docs/capa.jpg)

## 🧵 Sobre o projeto

A Linha é um atelier inventado, na Rua Garrett, em Lisboa, que faz fatos, casacos, sobretudos e calças por medida. O atelier, os alfaiates, os clientes, as fábricas, os tecidos e os preços são fictícios. As fotografias são do [Unsplash](https://unsplash.com/license) e pertencem aos seus autores. O pano 3D, as amostras de tecido e o casaco do desenhador são desenhados pelo próprio site.

## ✨ Funcionalidades

**Quem visita**
- **Pano 3D na página inicial.** Um tecido que cai em pregas, cede onde passa o rato (ou o dedo) e é atravessado por uma fita métrica em ouro. Quatro amostras por baixo trocam o tecido: risca de giz, tweed, príncipe de Gales e linho.
- **Tecidos:** nove tecidos com filtro por padrão e por estação, e os metros que ainda há de cada um ("Últimos 3,1 m").
- **Ficha de cada tecido:**
  - uma lupa que mostra a trama três vezes maior (também com as setas do teclado);
  - composição, peso, origem, fábrica e estação;
  - o preço de cada peça nesse tecido, ou "Sem metros" quando já não chega.
- **Desenhar uma peça:**
  - escolher a peça (fato, três peças, casaco, sobretudo, calças), o tecido, a lapela, o fecho, o forro e os bolsos;
  - o desenho em SVG muda com cada escolha: lapela em bico ou xaile, trespassado com seis botões, forro estampado à vista, lenço no bolso de peito;
  - a peça inclina-se para o lado do rato, como num espelho de provador;
  - a conta atualiza-se na hora, com o sinal de 40 % e os metros de tecido;
  - a escolha fica no endereço, por isso volta igual depois de entrar na conta.
- **Marcar:** primeira consulta, prova ou levantamento. Escolhe-se o dia, a hora livre e o alfaiate, e uma etiqueta de cartão ao lado vai-se preenchendo.
- **Como funciona:** as três visitas, as seis fases, a tabela de preços por nível de tecido e as perguntas frequentes.

**Cliente (com conta)**
- Encomenda a peça desenhada. Os metros saem do armazém e, se não chegarem, a encomenda é recusada.
- Vê cada encomenda com a amostra do tecido e as seis fases sobre uma fita: medidas, corte, 1.ª prova, 2.ª prova, acabamento e pronto. Cada fase mostra o dia em que aconteceu.
- O botão muda com a fase: marcar consulta, marcar prova ou marcar levantamento.
- Vê as marcações e desmarca até 24 horas antes.
- Edita as medidas. Ao escrever uma, a linha correspondente acende numa figura.

**Atelier**
- **Agenda do dia**, com uma coluna por alfaiate e cada marcação no sítio da sua hora. Pode cancelar marcações.
- **Quadro das encomendas** por fase, para mudar a fase e o pagamento (por pagar, sinal, pago).
- **Tecidos em armazém:** corrigir os metros, com um aviso quando um tecido já não chega para todas as peças.

**Regras**
- Uma hora só se marca se houver um alfaiate livre. Se o escolhido estiver ocupado, fica com o outro.
- Não se marca com menos de duas horas de antecedência.
- Provas e levantamentos precisam de uma encomenda. O levantamento só se marca com a peça em acabamento ou pronta.
- As calças não têm lapela, fecho, forro nem bolsos à escolha, e o orçamento ignora-os.

## 🎨 O design

**Conceito: o pano antes do fato.**
- **O tecido é a imagem.** Não há fotografia no topo. Há um pano em three.js:
  - uma malha de 220 × 160 com pregas feitas de senos;
  - um empurrão gaussiano no ponto do rato;
  - um material com `sheen`, que dá à lã o brilho baixo e aveludado.
- **As texturas são desenhadas pelo site.** A trama, a risca de giz em traços de giz, o quadriculado do príncipe de Gales, a espinha e as pintas do tweed são feitas num canvas. Servem o 3D, a lupa e o casaco do desenhador.
- **A fita métrica** atravessa o pano e volta como régua por baixo dos títulos, como linha do tempo no "Como se faz" e como fita das fases na conta.
- **Tipografia de alfaiate:** Bodoni Moda nos títulos, com a segunda linha em itálico, e Inter no resto. O título da página inicial usa `mix-blend-mode: difference` por cima do pano.
- **Cores:** noite (`#0d0d10`), creme de papel de molde (`#f1ede6`) e ouro de fita métrica (`#e7c16e`). Sobre creme, o ouro passa a `#7a5c17` para manter o contraste.
- **Objetos do atelier:**
  - as peças aparecem como linhas de um livro de encomendas;
  - a marcação é uma etiqueta de cartão com furo e fio;
  - as amostras dobram a ponta quando se passa por cima.
- **Movimento:**
  - O 3D só arranca no primeiro gesto (mover o rato, tocar, rolar). Até lá aparece uma imagem do pano gerada a partir da mesma cena (`npm run arte`).
  - O 3D para quando sai do ecrã.
  - Com `prefers-reduced-motion`, o pano fica parado e só mexe com o rato.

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

| | |
| --- | --- |
| **Servidor** | Node.js 22+ e Express 5 em ES Modules, com as páginas geradas no servidor |
| **Sessão** | JWT de 15 minutos e refresh token numa cookie `httpOnly` `SameSite=Strict`, rodado a cada uso |
| **Perfis** | `cliente` e `atelier`; o cliente só vê as suas encomendas e marcações |
| **Validação** | express-validator em todas as entradas: peça, tecido, opções, dia, hora, alfaiate, medidas (com mínimo e máximo de cada uma), fases, pagamentos e metros |
| **Segurança** | helmet (CSP sem scripts inline, HSTS em produção), express-rate-limit, bcryptjs, campo-armadilha e tempo mínimo no registo |
| **3D** | three.js r187, só com as peças usadas, num ficheiro gerado com esbuild (`npm run vendor`) e carregado só depois do primeiro gesto |
| **Imagens** | Fotografias do Unsplash em webp de 480, 800, 1200 e 1920 px (`npm run fotos`), com `srcset`, medidas reservadas e preload. A imagem do pano e os ícones são feitos no Chrome sem janela (`npm run arte`) |
| **Fontes** | Bodoni Moda (normal e itálico) e Inter locais, com `font-display: optional` e fontes de recurso com medidas parecidas |
| **Browser** | JavaScript em módulos ES, um por página, sem frameworks |
| **Dados** | Repositórios em memória (`findAll`, `findById`, `create`, `update`, `remove`), com as encomendas e marcações calculadas a partir de hoje |
| **Testes** | `node:test` com os fluxos principais (`npm test`, 7 testes) |

## 🚀 SEO e desempenho

- Cada página tem título, descrição, canonical, Open Graph e Twitter Card.
- JSON-LD:
  - `ClothingStore` com a morada, o horário, os alfaiates e o catálogo de peças com preço;
  - um `Product` por tecido, com o preço de um fato nesse tecido e a disponibilidade;
  - `ItemList` dos tecidos, `FAQPage` no "Como funciona" e `BreadcrumbList`.
- `robots.txt` e `sitemap.xml` deixam de fora as páginas privadas, que também levam `noindex`.

Resultados do Lighthouse 12, em desempenho · acessibilidade · boas práticas · SEO. No telemóvel, a rede é 4G lenta simulada. Medido com o servidor em modo de produção.

| Página | Telemóvel | Computador |
| --- | :-: | :-: |
| Início (pano 3D) | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Tecidos | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Um tecido | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Desenhar | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Marcar | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Como funciona | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |

As páginas de entrar e criar conta têm 66 em SEO de propósito, porque levam `noindex`.

## ▶️ Como pôr a correr

```bash
cd linha
npm install
npm run dev        # http://localhost:3016
npm test           # testes dos fluxos principais
```

Para produção, copiar `.env.example` para `.env` e definir `SITE_URL` (com https) e os dois segredos JWT.

Contas de teste:

| Perfil | Email | Palavra-passe |
| --- | --- | --- |
| Cliente (um fato na 1.ª prova e um sobretudo pronto a levantar) | `cliente@linha.exemplo` | `linha-cliente-2026` |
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
