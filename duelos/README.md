<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# Duelos

**Votações "quem é melhor": um duelo por semana e um por dia. Cada lado tem um tubo de vidro que enche com os votos; os votos grátis enchem com cor, os super-votos pagos (1 € = 10 votos) entram às riscas por cima, e na hora dupla valem a dobrar. Com argumentos de cada lado, gráfico da evolução, votos ao vivo, sugestões de duelos e painel da equipa.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-d63aff?style=flat-square&logo=jsonwebtokens&logoColor=white)
![express-validator](https://img.shields.io/badge/Validação-express--validator-000000?style=flat-square&logo=express&logoColor=white)
![Testes](https://img.shields.io/badge/testes-16%20a%20passar-3ddc84?style=flat-square)
![Lighthouse](https://img.shields.io/badge/Lighthouse-98–100%20·%20100%20·%20100%20·%20100-0cce6b?style=flat-square&logo=lighthouse&logoColor=white)

[Funcionalidades](#-funcionalidades) · [O design](#-o-design) · [Capturas](#-capturas) · [Tecnologias](#-tecnologias) · [Lighthouse](#-seo-e-desempenho) · [Como pôr a correr](#-como-pôr-a-correr) · [API](#-api)

</div>

<br>

![Página inicial: Messi e Ronaldo de cada lado e os dois tubos a encher ao centro](docs/capa.jpg)

## 🥊 Sobre o projeto

O Duelos é uma ideia de negócio: discussões do tipo "quem é melhor" (Messi ou Ronaldo, francesinha ou bifana) em que toda a gente vota de graça e quem quiser dar mais força ao seu lado compra super-votos. O dinheiro dos super-votos é a receita do site.

Esta versão é uma **demonstração**:
- os votos, as contas, os argumentos, as sugestões e os pagamentos são fictícios;
- os duelos começam com votos de exemplo e, com o servidor ligado, chegam votos novos sozinhos de 3 em 3 segundos para se ver os tubos a mexer;
- uma faixa no topo de todas as páginas diz isto mesmo.

Com `DEMO=false` tudo começa a zero e não há votos automáticos: num site a sério não se mostram votos inventados a quem paga.

**Os temas, de todo o mundo.** Nove categorias e 22 duelos abertos ou marcados: futebol (Messi vs Ronaldo, Mbappé vs Haaland, Real Madrid vs Barcelona, Mourinho vs Guardiola), outros desportos (LeBron vs Jordan, Hamilton vs Verstappen), streamers e YouTubers (Kai Cenat vs IShowSpeed, MrBeast vs PewDiePie, StableRonaldo vs JasonTheWeen, Wuant vs Numeiro), música (Drake vs Kendrick Lamar, Bad Bunny vs The Weeknd, Taylor Swift vs Beyoncé), videojogos (GTA vs Red Dead, Fortnite vs Minecraft, PlayStation vs Xbox), séries, filmes e anime (Naruto vs One Piece, Breaking Bad vs Game of Thrones), tecnologia (iPhone vs Android), comida (ananás na pizza: sim ou não, pastel de nata vs bola de Berlim) e cidades (Porto vs Lisboa). No arquivo estão francesinha vs bifana, Federer vs Nadal, FIFA vs PES e Barbie vs Oppenheimer, e há sugestões à espera como Ninja vs xQc, Pelé vs Maradona e Eminem vs Tupac.

**Pessoas e fotografias.** As pessoas dos duelos são figuras públicas reais e os pratos são reais. O site diz em todas as páginas que não tem ligação a elas e que não recebem dinheiro. As fotografias são do [Wikimedia Commons](https://commons.wikimedia.org/), todas com licença livre (CC BY, CC BY-SA ou CC0), e pertencem aos seus autores; o crédito aparece por baixo de cada duelo. **Quem ainda não tem fotografia com licença livre no site** (a maioria dos duelos novos) leva um **cartaz desenhado pelo site**: as iniciais em grande, em contorno, na cor do lado. Não se usam fotografias tiradas da internet sem licença. Usar a imagem de pessoas famosas num site que cobra dinheiro pode levantar questões de direito à imagem: antes de lançar a sério, isto deve ser visto por um jurista.

## ✨ Funcionalidades

**Quem visita (sem conta)**
- **O duelo da semana** na página inicial: as duas fotografias em ecrã inteiro, a pergunta, um relógio até fechar e os dois tubos.
- **Votar de graça:** um voto por pessoa em cada duelo (cookie anónima e limite por ligação). O tubo sobe na hora, os números contam até ao valor novo e o botão fica marcado.
- **Tubos em direto:** a página pergunta ao servidor de 5 em 5 segundos e os tubos sobem quando chegam votos. Pára quando o separador não está à vista.
- **Ao vivo:** uma lista com os últimos votos e super-votos ("3 votos para Messi, há 6 s"), na página inicial e em cada duelo aberto.
- **Hora dupla em todas as páginas:** uma pastilha no cabeçalho diz quando é a próxima (21h) e, durante a hora dupla, quanto falta, a contar ao segundo. Muda sozinha quando começa ou acaba, sem recarregar a página.
- **Página de cada duelo:**
  - **evolução do duelo:** um gráfico de como a parte de cada lado mudou desde que abriu (desenhado no servidor, sem bibliotecas);
  - **os números:** pontos, votos grátis, super-votos e quanto dos pontos veio de super-votos, lado a lado;
  - **argumentos de cada lado**, em duas colunas, com apoios ▲ (sem conta, um por pessoa) e botão para denunciar;
  - **duelo fechado:** o vencedor fica com uma faixa "Venceu" e o outro a cinzento, com a diferença de pontos;
  - **imagem "Eu votei"** (1080 × 1350) criada no próprio browser, para descarregar ou partilhar nas redes;
  - copiar a ligação, WhatsApp e o botão de partilhar do telemóvel.
- **Todos os duelos** com filtro pelas nove categorias (futebol, outros desportos, streamers e YouTubers, música, videojogos, séries/filmes/anime, tecnologia, comida, cidades) e o número de duelos de cada uma; **categorias** em mosaico na página inicial (as que não têm fotografia levam o nome em contorno).
- **Cartaz desenhado** para os lados sem fotografia com licença livre, também nos cartões, no arquivo, no super-voto e na imagem "Eu votei".
- **Arquivo** com as fotografias dos dois lados, o vencedor, a barra final (com a parte paga às riscas) e filtro por categoria.
- **Sugerir um duelo:** pergunta, dois lados e categoria. Na mesma página, as sugestões dos outros com um ＋ para as pedir também; as mais pedidas aparecem na página inicial.
- **Como funciona:** regras, uma calculadora (quantos super-votos, se é hora dupla → quanto custa e quantos pontos dá), perguntas frequentes e "Gaste com calma".
- **Contacto** com assunto (pagamento, conta, sugestão, imprensa) e dicas para não ter de esperar por resposta.
- Termos, privacidade e cookies, com o aviso de cookies (só cookies necessárias), e uma página de erro própria.

**Quem tem conta (só maiores de 18)**
- Criar conta com a data de nascimento: menores de 18 não conseguem.
- **Comprar super-votos:**
  - escolher o lado, um pacote (1, 5, 10 ou 20) ou outro número de 1 a 50, e o método (MB WAY ou cartão);
  - antes de pagar vê o tubo do seu lado a subir ("49,45% → 49,53%, +200 pontos"), quanto já gastou hoje e se é hora dupla;
  - confirma que tem 18 anos e que percebeu que não é uma aposta nem dá prémio;
  - o pagamento é **de teste**: é aceite logo e gera uma fatura com número.
- **Argumentos:** um por duelo aberto (10 a 160 caracteres), que pode apagar.
- **A minha conta**, em separadores:
  - **Resumo:** gasto de hoje com barra, total desde sempre, os duelos abertos que está a apoiar e o histórico de super-votos com fatura;
  - **Os meus votos:** os votos grátis dados com sessão (contam em qualquer aparelho) e se o seu lado ganhou;
  - **Limites e pausa:** limite diário (5, 10, 20 ou 50 €) e pausa de 30 dias;
  - **Perfil e dados:** mudar o nome e a palavra-passe, descarregar tudo o que o site guarda (JSON) e apagar a conta.

**Criadores (comunidade)**
- Qualquer conta de cliente (só maiores de 18) pode **ativar a conta de criador** no painel do criador: nome de criador (fica em `/criadores/nome`), nome público, apresentação e as regras aceites.
- **Criar duelos**: pergunta, dois lados, categoria e duração (1 ou 7 dias). Os lados levam o cartaz com as iniciais.
- **Revisão:** os duelos de quem não está certificado ficam "à espera de revisão" (sem página, sem votos e fora das listas) até a equipa aprovar; ao aprovar, abrem nesse momento.
- **Comissão:** em cada super-voto dado a um duelo de criador, **60 %** vai para o criador e **40 %** para o site. Criadores **certificados** recebem **70 %**. Nos duelos oficiais fica tudo para o site. Cada compra guarda as duas partes.
- **Ganhos e levantamentos:** o painel mostra o que os duelos geraram, a parte do criador, o saldo e o histórico. Levantamentos a partir de 20 €, que a equipa marca como pagos.
- **Certificação:** pede-se no painel depois do primeiro duelo aprovado. Dá o selo ✓ azul, 70 % de comissão, até 10 duelos ativos (em vez de 3) e publicação sem revisão.
- **Comunidade:** página com os criadores em destaque (certificados primeiro) e os duelos da comunidade; cada criador tem um **perfil público** com os seus duelos. Os duelos e cartões mostram "Criado por @nome ✓" e a percentagem que vai para quem criou.
- Os duelos **não são apostas**: ninguém ganha prémios por votar. Os criadores ganham com os super-votos, como os streamers com as doações.

**Equipa**, em separadores:
- **Resumo:** receita de hoje, compras e pessoas de hoje, receita total, próxima hora dupla e um gráfico de barras com a receita dos últimos 14 dias.
- **Resumo** com a receita total, a parte do site e a parte dos criadores.
- **Revisão** dos duelos da comunidade (aprovar ou rejeitar), **Criadores** (pedidos de certificação, certificar, recusar ou tirar a certificação) e **Levantamentos** (marcar como pago).
- **Duelos:** todos, com o estado, os pontos e o dinheiro. Pode **editar** a pergunta e a hora de fecho, **encerrar** antes do tempo, **repetir** um duelo e **criar** novos (com as fotografias à vista, a opção "sem fotografia" para usar o cartaz e o endereço sugerido a partir dos nomes).
- **Sugestões:** as dos visitantes por número de pedidos; "Usar" preenche logo o formulário do novo duelo.
- **Argumentos:** os mais denunciados primeiro, com esconder e mostrar.
- **Mensagens** do contacto, com lidas e por ler.
- **Horas duplas especiais** de 1 a 6 horas, com nota.
- Os separadores mostram quantas coisas há por ver (sugestões novas, mensagens por ler).

**Regras que o servidor garante**
- Um voto grátis vale 1 ponto; um super-voto custa 1 € e vale 10 pontos (20 na hora dupla).
- Só se vota (grátis ou pago) e só se escrevem argumentos em duelos abertos.
- Com sessão, o voto grátis fica na conta: noutro aparelho já não se vota outra vez.
- Ninguém gasta mais de 50 € por dia, nem mais do que o limite que escolheu. No máximo 50 super-votos por compra.
- Em pausa não se compra nem se sobe o limite (baixar pode sempre).
- Um argumento por pessoa em cada duelo; com 5 denúncias de pessoas diferentes fica escondido até a equipa decidir.
- Ao apagar a conta, as faturas ficam (a lei obriga) mas sem ligação à pessoa.
- A equipa não compra super-votos e os clientes não entram no painel.

## 🎨 O design

**Conceito: um combate com dois tubos de ensaio.**
- **Arena.** As duas fotografias ocupam os lados do ecrã e desvanecem para o preto ao centro, onde fica o combate: a pergunta, o relógio e os tubos.
- **Os tubos.** Cada tubo é de vidro, com reflexo, uma escala de laboratório e uma linha a tracejado a meio.
  - Os votos grátis enchem com a cor do lado (azul-celeste ou dourado), com uma onda que se mexe à superfície.
  - Os super-votos ficam por cima, às riscas brancas, para se ver logo quanto do tubo é pago. As mesmas riscas aparecem nas barras dos cartões e do arquivo.
  - O lado que vai à frente fica a 90 % e o outro em proporção. Quando chegam votos, o tubo dá um pequeno salto.
- **Cartazes** para quem não tem fotografia livre: as iniciais em Anton gigante, só em contorno, sobre riscas diagonais e um brilho azul (lado A) ou dourado (lado B), para os duelos de streamers ficarem com a mesma força dos de fotografia.
- **Cartões dos duelos** com as duas fotografias cortadas na diagonal, o "VS" ao meio e o estado em cima ("Aberto · fecha em 2 h" com um ponto verde a pulsar, ou "🏆 Venceu Francesinha").
- **Tipografia de cartaz de boxe.** Anton, alta e estreita, nos nomes, nas perguntas e nos títulos, sempre em maiúsculas. Manrope no resto.
- **Cores:** preto azulado (`#07090d`), azul-celeste (`#6ec6ff`) para o lado A, dourado (`#f5c542`) para o lado B e para os super-votos, e um vermelho-laranja só para a hora dupla e o aviso 18+.
- **No telemóvel** as duas fotografias ficam lado a lado em cima e os tubos por baixo; o "ao vivo" passa para baixo da lista e os argumentos ficam numa coluna.
- **Movimento.** As ondas, o salto do tubo, a contagem dos números e o aviso da hora dupla param com `prefers-reduced-motion`.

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

| | |
| --- | --- |
| **Servidor** | Node.js 22+ e Express 5 em ES Modules, páginas públicas geradas no servidor (incluindo o gráfico da evolução, em SVG) |
| **Sessão** | JWT de 15 minutos e refresh token numa cookie `httpOnly` `SameSite=Strict`, rodado a cada uso (um refresh repetido termina todas as sessões da conta) |
| **Perfis** | `cliente` e `equipa`, com o perfil relido em cada pedido. Votar, apoiar argumentos e sugerir não precisa de conta: usa uma cookie anónima |
| **Validação** | express-validator em todas as entradas (lado, pacote, telemóvel MB WAY, confirmações, argumentos, sugestões, contacto, duelos e horas duplas), com o erro junto a cada campo |
| **Segurança** | helmet (CSP sem scripts inline, HSTS em produção), express-rate-limit (votos, compras, logins, escrita), bcryptjs, campo-armadilha e tempo mínimo no registo, nas sugestões e no contacto |
| **Imagens** | Fotografias do Wikimedia Commons recortadas a 4:5 em webp de 320, 480, 800 e 1200 px (`npm run fotos`, precisa do ffmpeg), com `srcset`, medidas reservadas e preload da principal. A imagem "Eu votei" é feita num `canvas` no browser |
| **Fontes** | Anton e Manrope locais, com `font-display: optional` e fontes de recurso com medidas parecidas |
| **Browser** | JavaScript em módulos ES, um por página, sem frameworks. Separadores acessíveis (setas, Home, End) e janela `<dialog>` para editar duelos |
| **Dados** | Repositórios em memória (`findAll`, `findById`, `create`, `update`, `remove`). As datas dos duelos são calculadas a partir de hoje, em hora de Lisboa; o servidor guarda um ponto do gráfico de cada duelo aberto de 15 em 15 minutos |
| **Testes** | `node:test` com os fluxos principais, em três ficheiros (`npm test`, 16 testes) |

## 🚀 SEO e desempenho

- Cada página tem título, descrição, canonical, Open Graph e Twitter Card. Cada duelo usa a sua fotografia na partilha e a página inicial usa uma imagem com os dois lados.
- JSON-LD: `WebSite` e `Organization` na página inicial, `DiscussionForumPosting` com o número de votos em cada duelo, `FAQPage` em "Como funciona", `ContactPage` no contacto e `BreadcrumbList`.
- `robots.txt` e `sitemap.xml` gerados pelo servidor (os duelos abertos mudam de hora a hora).
- As páginas da conta, do painel e da compra levam `noindex`.

Resultados do Lighthouse 12, em desempenho · acessibilidade · boas práticas · SEO. No telemóvel, a rede é 4G lenta simulada. Medido com o servidor em modo de produção.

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

O SEO de 66 no entrar é de propósito: a página leva `noindex` para não aparecer no Google (o mesmo vale para o super-voto, a conta e o painel).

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
| Cliente (pode ativar a conta de criador) | `cliente@duelos.exemplo` | `duelos-cliente-2026` |
| Criadora certificada (Debates da Inês) | `criador@duelos.exemplo` | `duelos-criador-2026` |
| Equipa | `equipa@duelos.exemplo` | `duelos-equipa-2026` |

Os dados ficam em memória: ao reiniciar o servidor, tudo volta ao início e as sessões abertas terminam.

**Para cobrar e pagar a sério** faltaria:
- um prestador de pagamentos com contas para vendedores (por exemplo, o Stripe Connect), que confirma a identidade dos criadores e lhes paga diretamente;
- os criadores passarem recibo ou fatura do que recebem (cada um declara os seus rendimentos);
- ligar um prestador de pagamentos com MB WAY e cartão, no sítio marcado em `comprarSuperVotos`;
- emitir faturas num programa certificado pela AT;
- guardar os dados numa base de dados;
- abrir atividade nas Finanças;
- rever os termos e o uso das fotografias com um jurista.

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
