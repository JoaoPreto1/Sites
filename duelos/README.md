<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# Duelos

**Votações "quem é melhor", com dois tubos de vidro que enchem com os votos.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-d63aff?style=flat-square&logo=jsonwebtokens&logoColor=white)
![express-validator](https://img.shields.io/badge/Validação-express--validator-000000?style=flat-square&logo=express&logoColor=white)
![Testes](https://img.shields.io/badge/testes-16%20a%20passar-3ddc84?style=flat-square)
![Lighthouse](https://img.shields.io/badge/Lighthouse-98–100%20·%20100%20·%20100%20·%20100-0cce6b?style=flat-square&logo=lighthouse&logoColor=white)

[Funcionalidades](#-funcionalidades) · [Design](#-o-design) · [Capturas](#-capturas) · [Tecnologias](#-tecnologias) · [Lighthouse](#-seo-e-desempenho) · [Correr](#-como-pôr-a-correr) · [API](#-api)

</div>

<br>

![Página inicial: Messi e Ronaldo de cada lado e os dois tubos a encher ao centro](docs/capa.jpg)

## 🥊 Sobre o projeto

Uma ideia de negócio: discussões como Messi ou Ronaldo, em que toda a gente vota de graça e quem quiser dar mais força ao seu lado compra super-votos (1 € = 10 votos). Há um duelo por semana e um por dia.

**É uma demonstração.** Votos, contas, argumentos e pagamentos são fictícios. Com o servidor ligado chegam votos de exemplo de 3 em 3 segundos, e uma faixa no topo avisa disso. Com `DEMO=false` tudo começa a zero.

**Temas.** Nove categorias e 22 duelos: futebol, outros desportos, streamers, música, videojogos, séries e anime, tecnologia, comida e cidades.

**Pessoas e fotografias.** As figuras públicas são reais e o site diz que não tem ligação a elas. As fotografias são do [Wikimedia Commons](https://commons.wikimedia.org/), com licença livre, e pertencem aos seus autores. Quem não tem fotografia livre leva um cartaz com as iniciais. Antes de lançar a sério, o uso da imagem de pessoas famosas deve ser visto por um jurista.

## ✨ Funcionalidades

**Quem visita**
- Voto grátis, um por pessoa em cada duelo. O tubo sobe na hora.
- Os tubos atualizam de 5 em 5 segundos e há uma lista dos últimos votos.
- Aviso da hora dupla (21h) em todas as páginas.
- Em cada duelo: gráfico da evolução, os números, argumentos de cada lado e uma imagem "Eu votei" para partilhar.
- Lista com filtro por categoria, arquivo dos duelos fechados e sugestões de duelos.
- "Como funciona" com uma calculadora, e uma página de contacto.

**Quem tem conta** (só maiores de 18)
- Comprar super-votos por MB WAY ou cartão (pagamento de teste). Antes de pagar vê quanto o tubo sobe.
- Escrever um argumento por duelo.
- Ver o que gastou, os votos dados e o histórico com faturas.
- Limite diário, pausa de 30 dias, descarregar os dados e apagar a conta.

**Criadores**
- Qualquer conta pode ativar o perfil de criador e criar duelos, revistos pela equipa.
- Recebe 60 % dos super-votos dos seus duelos (70 % se for certificado) e levanta a partir de 20 €.
- Página da Comunidade e perfil público de cada criador.
- Não são apostas: ninguém ganha prémios por votar.

**Equipa**
- Receita dos últimos 14 dias, com a parte do site e a dos criadores.
- Rever duelos, certificar criadores e marcar levantamentos como pagos.
- Criar, editar e encerrar duelos, usar sugestões, moderar argumentos e ler mensagens.
- Marcar horas duplas especiais.

**Regras que o servidor garante**
- Voto grátis vale 1 ponto, super-voto vale 10 (20 na hora dupla).
- Ninguém gasta mais de 50 € por dia nem mais do que o seu limite.
- Um argumento com 5 denúncias fica escondido até a equipa decidir.
- Ao apagar a conta, as faturas ficam mas sem ligação à pessoa.

## 🎨 O design

Um combate com dois tubos de ensaio.

- As duas fotografias ocupam os lados e desvanecem para o preto ao centro, onde ficam a pergunta, o relógio e os tubos.
- Os votos grátis enchem com a cor do lado, com uma onda à superfície. Os super-votos ficam por cima, às riscas.
- Os cartazes sem fotografia têm as iniciais em Anton gigante, só em contorno.
- Anton em maiúsculas nos títulos, como num cartaz de boxe, e Manrope no resto.
- Cores: preto azulado (`#07090d`), azul-celeste (`#6ec6ff`) e dourado (`#f5c542`).
- No telemóvel as fotografias ficam lado a lado em cima e os tubos por baixo.
- As animações param com `prefers-reduced-motion`.

## 📸 Capturas

| Computador | Telemóvel |
| --- | --- |
| ![Outros duelos e o "ao vivo"](docs/inicio-baixo.jpg) | ![Início no telemóvel](docs/inicio-telemovel.jpg) |
| ![Evolução do duelo e os números](docs/duelo-evolucao.jpg) | ![Os tubos no telemóvel](docs/tubos-telemovel.jpg) |
| ![Argumentos de cada lado](docs/duelo-argumentos.jpg) | ![Argumentos no telemóvel](docs/argumentos-telemovel.jpg) |
| ![Comprar super-votos com a pré-visualização do tubo](docs/super-voto.jpg) | ![Super-voto no telemóvel](docs/super-voto-telemovel.jpg) |

| | |
| --- | --- |
| ![Duelo de streamers com cartazes: StableRonaldo contra JasonTheWeen](docs/duelo-streamers.jpg) | ![Wuant contra Numeiro no telemóvel](docs/streamers-telemovel.jpg) |

| | |
| --- | --- |
| ![Comunidade: criadores em destaque e duelos da comunidade](docs/comunidade.jpg) | ![Comunidade no telemóvel](docs/comunidade-telemovel.jpg) |

| | |
| --- | --- |
| ![Painel do criador: ganhos, novo duelo e levantamentos](docs/painel-criador.jpg) | ![Perfil público de um criador certificado](docs/perfil-criador.jpg) |
| ![Painel da equipa: criadores e pedidos de certificação](docs/equipa-criadores.jpg) | ![Real Madrid contra Barcelona, com cartazes](docs/duelo-classico.jpg) |
| ![Porto contra Lisboa](docs/duelo-cidades.jpg) | ![Duelo do dia: pastel de nata contra bola de Berlim](docs/duelo-dia.jpg) |
| ![Duelo fechado: o vencedor com a faixa e o outro a cinzento](docs/duelo-fechado.jpg) | ![Categorias e próximos duelos](docs/inicio-categorias.jpg) |
| ![Todos os duelos, com filtro por categoria](docs/duelos.jpg) | ![Arquivo de resultados](docs/arquivo.jpg) |
| ![Sugerir um duelo](docs/sugerir.jpg) | ![Contacto](docs/contacto.jpg) |
| ![Como funciona: a calculadora](docs/como-funciona.jpg) | ![Painel da equipa: sugestões dos visitantes](docs/equipa-sugestoes.jpg) |
| ![A minha conta](docs/conta.jpg) | ![Painel da equipa: receita dos últimos 14 dias](docs/equipa.jpg) |

## 🛠️ Tecnologias

- Node.js 22+ e Express 5 em ES Modules, páginas geradas no servidor (o gráfico da evolução é SVG).
- JWT de 15 minutos e refresh token `httpOnly` com rotação; perfis `cliente` e `equipa`. Votar sem conta usa uma cookie anónima.
- express-validator, helmet com CSP, express-rate-limit, bcryptjs.
- Fotografias recortadas a 4:5 em webp com `srcset` (`npm run fotos`, precisa do ffmpeg). A imagem "Eu votei" é feita num `canvas`.
- Anton e Manrope locais com `font-display: optional`.
- Dados em memória, com as datas em hora de Lisboa.
- 16 testes com `node:test` (`npm test`).

## 🚀 SEO e desempenho

Título, descrição, canonical, Open Graph, JSON-LD (`WebSite`, `Organization`, `DiscussionForumPosting`, `FAQPage`, `ContactPage`, `BreadcrumbList`), `robots.txt` e `sitemap.xml`. Conta, painel e compra levam `noindex`.

Lighthouse 12 (desempenho · acessibilidade · boas práticas · SEO), em modo de produção. No telemóvel, 4G lenta simulada.

| Página | Telemóvel | Computador |
| --- | :-: | :-: |
| Início (duelo da semana) | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Duelo aberto (Messi vs Ronaldo) | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Duelo com cartazes (StableRonaldo vs JasonTheWeen) | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Duelo de cidades (Porto vs Lisboa) | 98 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Duelo fechado (francesinha vs bifana) | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Todos os duelos | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Arquivo | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Como funciona | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Sugerir | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Contacto | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Comunidade | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Perfil de criador | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Duelo da comunidade | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Entrar | 100 · 100 · 100 · 66 | 100 · 100 · 100 · 66 |

O 66 no entrar é de propósito: a página leva `noindex`.

## ▶️ Como pôr a correr

```bash
cd duelos
npm install
cp .env.example .env   # opcional
npm start              # http://localhost:3015
npm test               # testes dos fluxos
```

| Perfil | Email | Palavra-passe |
| --- | --- | --- |
| Cliente (pode ativar a conta de criador) | `cliente@duelos.exemplo` | `duelos-cliente-2026` |
| Criadora certificada | `criador@duelos.exemplo` | `duelos-criador-2026` |
| Equipa | `equipa@duelos.exemplo` | `duelos-equipa-2026` |

Os dados ficam em memória e voltam ao início quando o servidor reinicia.

**Para cobrar a sério faltava:** um prestador de pagamentos com contas para criadores (como o Stripe Connect), MB WAY e cartão reais em `comprarSuperVotos`, faturas num programa certificado pela AT, uma base de dados, atividade aberta nas Finanças e os termos revistos por um jurista.

## 🔌 API

| Método | Endpoint | Quem | O que faz |
| --- | --- | --- | --- |
| GET | `/api/duelos?estado=&categoria=` | Todos | Lista os duelos com os pontos e o enchimento dos tubos |
| GET | `/api/duelos/:slug` | Todos | Um duelo, o voto desta pessoa, a hora dupla e os últimos votos |
| GET | `/api/duelos/:slug/historico` | Todos | Os pontos de cada lado ao longo do tempo |
| POST | `/api/duelos/:slug/votos` | Todos | Voto grátis (`lado`: `a` ou `b`), um por pessoa (e por conta, com sessão) |
| GET | `/api/atividade?limite=` | Todos | Os últimos votos de todos os duelos (ao vivo) |
| GET | `/api/hora-dupla` | Todos | Se há hora dupla agora, até quando, e a próxima |
| GET | `/api/regras` | Todos | Preço, pontos, pacotes, limites e categorias |
| GET | `/api/duelos/:slug/argumentos` | Todos | Argumentos de cada lado, por apoios |
| POST | `/api/duelos/:slug/argumentos` | Cliente | Publicar um argumento (um por duelo) |
| DELETE | `/api/argumentos/:id` | Conta | Apagar o próprio argumento |
| POST | `/api/argumentos/:id/apoiar` | Todos | Apoiar ou tirar o apoio |
| POST | `/api/argumentos/:id/denunciar` | Todos | Denunciar (uma vez por pessoa) |
| GET | `/api/sugestoes` | Todos | Sugestões abertas, por pedidos |
| POST | `/api/sugestoes` | Todos | Sugerir um duelo |
| POST | `/api/sugestoes/:id/votos` | Todos | Pedir uma sugestão (uma vez por pessoa) |
| POST | `/api/contacto` | Todos | Enviar uma mensagem à equipa |
| POST | `/api/auth/registar` | Todos | Criar conta (maiores de 18) |
| POST | `/api/auth/login` · `/refresh` · `/logout` | Todos | Sessão |
| GET | `/api/auth/me` | Conta | Perfil |
| PATCH | `/api/auth/me/password` | Conta | Mudar a palavra-passe |
| POST | `/api/super-votos` | Cliente | Comprar super-votos (pagamento de teste) |
| GET | `/api/conta/resumo` | Cliente | Perfil, gasto de hoje, limites e histórico |
| GET | `/api/conta/limites` | Cliente | Gasto de hoje, limite e hora dupla |
| GET | `/api/conta/votos` | Conta | Os votos grátis dados com sessão |
| PATCH | `/api/conta/limite` | Cliente | Mudar o limite diário |
| POST | `/api/conta/pausa` | Cliente | Pausa de 30 dias |
| PATCH | `/api/conta/perfil` | Conta | Mudar o nome |
| GET | `/api/conta/dados` | Conta | Descarregar todos os dados (JSON) |
| DELETE | `/api/conta` | Cliente | Apagar a conta (pede a palavra-passe) |
| GET | `/api/equipa/painel` | Equipa | Receita (também dos últimos 14 dias), duelos e horas duplas |
| POST | `/api/equipa/duelos` | Equipa | Criar um duelo |
| PATCH | `/api/equipa/duelos/:id` | Equipa | Mudar a pergunta ou a hora de fecho |
| POST | `/api/equipa/duelos/:id/encerrar` | Equipa | Encerrar um duelo aberto |
| POST | `/api/equipa/horas-duplas` | Equipa | Marcar uma hora dupla especial |
| DELETE | `/api/equipa/horas-duplas/:id` | Equipa | Apagar uma hora dupla |
| GET · PATCH | `/api/equipa/argumentos` · `/:id` | Equipa | Ver e esconder ou mostrar argumentos |
| GET · PATCH | `/api/equipa/sugestoes` · `/:id` | Equipa | Ver e aceitar, recusar ou reabrir sugestões |
| GET · PATCH | `/api/equipa/mensagens` · `/:id` | Equipa | Ver as mensagens e marcar como lidas |
| GET | `/api/criadores/destaques` · `/api/criadores/:handle` | Todos | Criadores em destaque e perfil público |
| GET · POST · PATCH | `/api/criador` | Cliente | Painel do criador (duelos, ganhos), ativar a conta e mudar o perfil |
| POST | `/api/criador/duelos` | Criador | Criar um duelo (com revisão, se não for certificado) |
| POST | `/api/criador/certificacao` | Criador | Pedir a certificação |
| POST | `/api/criador/levantamentos` | Criador | Pedir um levantamento (mínimo 20 €) |
| GET · POST | `/api/equipa/revisao` · `/:id` | Equipa | Duelos por rever; aprovar ou rejeitar |
| GET · PATCH | `/api/equipa/criadores` · `/:id` | Equipa | Criadores e certificação |
| GET · POST | `/api/equipa/levantamentos` · `/:id/pagar` | Equipa | Levantamentos; marcar como pago |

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
- Porto (Ribeira): Krzysztof Golik (CC BY-SA 4.0)
- Lisboa (elétrico 28): Nikolai Maksimovich (CC BY 3.0)
- Cão: Aciarium (CC BY 4.0)
- Gato: AdinaVoicu (CC0)

Os outros (jogadores, pilotos, músicos, streamers, clubes, jogos, séries e marcas) ainda não têm fotografia: usam o cartaz desenhado pelo site.

As fotografias foram recortadas.
