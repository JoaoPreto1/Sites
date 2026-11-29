<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# Duelos

**Votações "quem é melhor": um duelo por semana e um por dia. Cada lado tem um tubo de vidro que enche com os votos; os votos grátis enchem com cor, os super-votos pagos (1 € = 10 votos) entram às riscas por cima, e na hora dupla valem a dobrar.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-d63aff?style=flat-square&logo=jsonwebtokens&logoColor=white)
![express-validator](https://img.shields.io/badge/Validação-express--validator-000000?style=flat-square&logo=express&logoColor=white)
![Lighthouse](https://img.shields.io/badge/Lighthouse-100%20·%20100%20·%20100%20·%20100-0cce6b?style=flat-square&logo=lighthouse&logoColor=white)

[Funcionalidades](#-funcionalidades) · [O design](#-o-design) · [Capturas](#-capturas) · [Tecnologias](#-tecnologias) · [Lighthouse](#-seo-e-desempenho) · [Como pôr a correr](#-como-pôr-a-correr) · [API](#-api)

</div>

<br>

![Página inicial: Messi e Ronaldo de cada lado e os dois tubos a encher ao centro](docs/capa.jpg)

## 🥊 Sobre o projeto

O Duelos é uma ideia de negócio: discussões do tipo "quem é melhor" (Messi ou Ronaldo, francesinha ou bifana) em que toda a gente vota de graça e quem quiser dar mais força ao seu lado compra super-votos. O dinheiro dos super-votos é a receita do site.

Esta versão é uma **demonstração**:
- os votos, as contas e os pagamentos são fictícios;
- os duelos começam com votos de exemplo e, com o servidor ligado, chegam votos novos sozinhos de 3 em 3 segundos para se ver os tubos a mexer;
- uma faixa no topo de todas as páginas diz isto mesmo.

Com `DEMO=false` tudo começa a zero e não há votos automáticos: num site a sério não se mostram votos inventados a quem paga.

**Pessoas e fotografias.** As pessoas dos duelos são figuras públicas reais e os pratos são reais. O site diz em todas as páginas que não tem ligação a elas e que não recebem dinheiro. As fotografias são do [Wikimedia Commons](https://commons.wikimedia.org/), todas com licença livre (CC BY, CC BY-SA ou CC0), e pertencem aos seus autores; o crédito aparece por baixo de cada duelo. Usar a imagem de pessoas famosas num site que cobra dinheiro pode levantar questões de direito à imagem: antes de lançar a sério, isto deve ser visto por um jurista.

## ✨ Funcionalidades

**Quem visita (sem conta)**
- **O duelo da semana** na página inicial: as duas fotografias em ecrã inteiro, a pergunta, um relógio até fechar e os dois tubos.
- **Votar de graça:** um voto por pessoa em cada duelo (cookie anónima e limite por ligação). O tubo sobe na hora e o botão fica marcado.
- **Tubos em direto:** a página pergunta ao servidor de 5 em 5 segundos e os tubos sobem quando chegam votos. Pára quando o separador não está à vista.
- **Hora dupla:** todos os dias das 21h às 22h (hora de Lisboa), e nas horas especiais que a equipa marca, aparece um aviso a piscar e os super-votos valem 20 pontos.
- **Duelo do dia** (fecha à meia-noite) e **próximos duelos** com a data de abertura.
- **Todos os duelos** com filtro por categoria (futebol, ténis, comida, doces).
- **Arquivo** com o vencedor e a barra final de cada duelo.
- **Como funciona:** regras, perguntas frequentes e a secção "Gaste com calma".
- Partilhar o duelo (copiar ligação, WhatsApp).
- Termos, privacidade e cookies, com o aviso de cookies (só cookies necessárias).

**Quem tem conta (só maiores de 18)**
- Criar conta com a data de nascimento: menores de 18 não conseguem.
- **Comprar super-votos:** escolher o lado, o pacote (1, 5, 10 ou 20) e o método (MB WAY ou cartão).
  - Antes de pagar confirma que tem 18 anos e que percebeu que não é uma aposta nem dá prémio.
  - Vê quantos pontos vai somar (a dobrar na hora dupla) e quanto já gastou hoje.
  - O pagamento é **de teste**: é aceite logo e gera uma fatura com número.
- **A minha conta:**
  - o gasto de hoje com uma barra;
  - o histórico de super-votos com pontos, hora dupla e fatura;
  - mudar o limite diário (5, 10, 20 ou 50 €);
  - pôr a conta em pausa durante 30 dias;
  - mudar a palavra-passe.

**Equipa**
- Receita de hoje, número de compras, receita total e a próxima hora dupla.
- Todos os duelos com o estado, os pontos de cada lado e o dinheiro dos super-votos. Pode encerrar um duelo antes do tempo.
- **Criar duelos:** pergunta, categoria, diário ou semanal, início, os dois lados e as fotografias. O endereço é sugerido a partir dos nomes.
- **Marcar horas duplas especiais** de 1 a 6 horas, com uma nota (por exemplo, "Noite do clássico"), e apagá-las.

**Regras que o servidor garante**
- Um voto grátis vale 1 ponto; um super-voto custa 1 € e vale 10 pontos (20 na hora dupla).
- Só se vota (grátis ou pago) em duelos abertos.
- Ninguém gasta mais de 50 € por dia, nem mais do que o limite que escolheu. No máximo 50 super-votos por compra.
- Em pausa não se compra nem se sobe o limite (baixar pode sempre).
- A equipa não compra super-votos e os clientes não entram no painel.

## 🎨 O design

**Conceito: um combate com dois tubos de ensaio.**
- **Arena.** As duas fotografias ocupam os lados do ecrã e desvanecem para o preto ao centro, onde fica o combate: a pergunta, o relógio e os tubos.
- **Os tubos.** Cada tubo é de vidro, com reflexo e uma linha a tracejado a meio.
  - Os votos grátis enchem com a cor do lado (azul-celeste ou dourado), com uma onda que se mexe à superfície.
  - Os super-votos ficam por cima, às riscas brancas, para se ver logo quanto do tubo é pago.
  - O lado que vai à frente fica a 90 % e o outro em proporção. Quando chegam votos, o tubo dá um pequeno salto.
- **Tipografia de cartaz de boxe.** Anton, alta e estreita, nos nomes e nas perguntas, sempre em maiúsculas. Manrope no resto.
- **Cores:** preto azulado (`#07090d`), azul-celeste (`#6ec6ff`) para o lado A, dourado (`#f5c542`) para o lado B e para os super-votos, e um vermelho-rosa só para a hora dupla e o aviso 18+.
- **No telemóvel** as duas fotografias ficam lado a lado em cima e os tubos por baixo, com os botões de cada lado.
- **Movimento.** As ondas, o salto do tubo e o aviso da hora dupla param com `prefers-reduced-motion`.

## 📸 Capturas

| Computador | Telemóvel |
| --- | --- |
| ![Duelo do dia: pastel de nata contra bola de Berlim](docs/duelo-dia.jpg) | ![Início no telemóvel](docs/inicio-telemovel.jpg) |
| ![Comprar super-votos](docs/super-voto.jpg) | ![Os tubos no telemóvel](docs/tubos-telemovel.jpg) |
| ![Página inicial: outros duelos e como se ganha](docs/inicio-baixo.jpg) | ![Super-voto no telemóvel](docs/super-voto-telemovel.jpg) |
| ![Todos os duelos, com filtro por categoria](docs/duelos.jpg) | ![Arquivo de resultados](docs/arquivo.jpg) |
| ![A minha conta: gasto de hoje, limite, pausa e histórico](docs/conta.jpg) | ![Painel da equipa](docs/equipa.jpg) |

![Como funciona, com as perguntas frequentes](docs/como-funciona.jpg)

## 🛠️ Tecnologias

| | |
| --- | --- |
| **Servidor** | Node.js 22+ e Express 5 em ES Modules, páginas públicas geradas no servidor |
| **Sessão** | JWT de 15 minutos e refresh token numa cookie `httpOnly` `SameSite=Strict`, rodado a cada uso (um refresh repetido termina todas as sessões da conta) |
| **Perfis** | `cliente` e `equipa`, com o perfil relido em cada pedido. Votar de graça não precisa de conta: usa uma cookie anónima |
| **Validação** | express-validator em todas as entradas (lado, pacote, telemóvel MB WAY, confirmações, datas, duelos e horas duplas), com o erro junto a cada campo |
| **Segurança** | helmet (CSP sem scripts inline, HSTS em produção), express-rate-limit (votos, compras, logins), bcryptjs, campo-armadilha e tempo mínimo no registo |
| **Imagens** | Fotografias do Wikimedia Commons recortadas a 4:5 em webp de 320, 480, 800 e 1200 px (`npm run fotos`, precisa do ffmpeg), com `srcset`, medidas reservadas e preload da principal |
| **Fontes** | Anton e Manrope locais, com `font-display: optional` e fontes de recurso com medidas parecidas |
| **Browser** | JavaScript em módulos ES, um por página, sem frameworks |
| **Dados** | Repositórios em memória (`findAll`, `findById`, `create`, `update`, `remove`). As datas dos duelos são calculadas a partir de hoje, em hora de Lisboa |
| **Testes** | `node:test` com os fluxos principais (`npm test`) |

## 🚀 SEO e desempenho

- Cada página tem título, descrição, canonical, Open Graph e Twitter Card. Cada duelo usa a sua fotografia na partilha e a página inicial usa uma imagem com os dois lados.
- JSON-LD: `WebSite` e `Organization` na página inicial, `DiscussionForumPosting` com o número de votos em cada duelo, `FAQPage` em "Como funciona" e `BreadcrumbList`.
- `robots.txt` e `sitemap.xml` gerados pelo servidor (os duelos abertos mudam de hora a hora).
- As páginas da conta, do painel e da compra levam `noindex`.

Resultados do Lighthouse 12, em desempenho · acessibilidade · boas práticas · SEO. No telemóvel, a rede é 4G lenta simulada. Medido com o servidor em modo de produção.

| Página | Telemóvel | Computador |
| --- | :-: | :-: |
| Início (duelo da semana) | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Duelo (Messi vs Ronaldo) | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Duelo do dia (nata vs Berlim) | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Todos os duelos | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Arquivo | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Como funciona | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Super-voto | 99 · 100 · 100 · 66 | 100 · 100 · 100 · 66 |
| Entrar | 100 · 100 · 100 · 66 | 100 · 100 · 100 · 66 |

O SEO de 66 no super-voto e no entrar é de propósito: estas páginas levam `noindex` para não aparecerem no Google.

## ▶️ Como pôr a correr

```bash
cd duelos
npm install
cp .env.example .env   # opcional
npm start              # http://localhost:3015
npm test               # testes dos fluxos
```

As fotografias já estão em `public/img/fotos`. Para as descarregar de novo: `npm run fotos` (precisa do ffmpeg).

**Contas de teste**

| Perfil | Email | Palavra-passe |
| --- | --- | --- |
| Cliente | `cliente@duelos.exemplo` | `duelos-cliente-2026` |
| Equipa | `equipa@duelos.exemplo` | `duelos-equipa-2026` |

**Para cobrar a sério** faltaria:
- ligar um prestador de pagamentos com MB WAY e cartão, no sítio marcado em `comprarSuperVotos`;
- emitir faturas num programa certificado pela AT;
- abrir atividade nas Finanças;
- rever os termos com um jurista.

## 🔌 API

| Método | Endpoint | Quem | O que faz |
| --- | --- | --- | --- |
| GET | `/api/duelos?estado=&categoria=` | Todos | Lista os duelos com os pontos e o enchimento dos tubos |
| GET | `/api/duelos/:slug` | Todos | Um duelo, o voto grátis desta pessoa e a hora dupla |
| POST | `/api/duelos/:slug/votos` | Todos | Voto grátis (`lado`: `a` ou `b`), um por pessoa |
| GET | `/api/hora-dupla` | Todos | Se há hora dupla agora, até quando, e a próxima |
| GET | `/api/regras` | Todos | Preço, pontos, pacotes, limites e categorias |
| POST | `/api/auth/registar` | Todos | Criar conta (maiores de 18) |
| POST | `/api/auth/login` · `/refresh` · `/logout` | Todos | Sessão |
| GET | `/api/auth/me` | Conta | Perfil |
| PATCH | `/api/auth/me/password` | Conta | Mudar a palavra-passe |
| POST | `/api/super-votos` | Cliente | Comprar super-votos (pagamento de teste) |
| GET | `/api/conta/resumo` | Cliente | Perfil, gasto de hoje, limites e histórico |
| GET | `/api/conta/limites` | Cliente | Gasto de hoje, limite e hora dupla |
| PATCH | `/api/conta/limite` | Cliente | Mudar o limite diário |
| POST | `/api/conta/pausa` | Cliente | Pausa de 30 dias |
| GET | `/api/equipa/painel` | Equipa | Receita, duelos e horas duplas |
| POST | `/api/equipa/duelos` | Equipa | Criar um duelo |
| POST | `/api/equipa/duelos/:id/encerrar` | Equipa | Encerrar um duelo aberto |
| POST | `/api/equipa/horas-duplas` | Equipa | Marcar uma hora dupla especial |
| DELETE | `/api/equipa/horas-duplas/:id` | Equipa | Apagar uma hora dupla |

## 📷 Créditos das fotografias

Todas do Wikimedia Commons:
- Messi: Hossein Zohrevand (CC BY 4.0)
- Ronaldo: Mehrdad Esfahani (CC BY 4.0)
- Federer: Doha Stadium Plus Qatar (CC BY 2.0)
- Nadal: François Goglins (CC BY-SA 4.0)
- Francesinha: Jaherrero (CC BY-SA 4.0)
- Bifana: Siliconred (CC BY-SA 4.0)
- Pastel de nata: fw42 (CC BY 2.0)
- Bola de Berlim: mapa mundi (CC BY-SA 2.0)
- Sardinhas: Duarte Briz (CC BY-SA 4.0)
- Bacalhau com natas: Fpenteado (CC0)

As fotografias foram recortadas.
