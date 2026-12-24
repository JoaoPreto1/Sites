<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# Margem

**Os meus sites numa galeria no meio de um lago. Percorrem-se as salas a pé ou vê-se tudo de cima num avião de papel.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-0.188-a5461f?style=flat-square&logo=threedotjs&logoColor=white)
![Testes](https://img.shields.io/badge/testes-7_a_passar-1f8a4c?style=flat-square)

</div>

![Página inicial: a galeria sobre a água vista do avião de papel](docs/capa.jpg)

> O lago e os pavilhões não existem. Os sites são os deste repositório e quase todos os negócios deles são inventados. As mensagens do livro são fictícias, ficam em memória e voltam ao início quando o servidor reinicia.

## Funcionalidades

**Quem visita**

- Andar pelos passadiços e pelas salas, ou voar num avião de papel.
- Ver 23 sites em quatro salas: a galeria, a sala redonda, o cubo de vidro e os terraços ao ar livre.
- Tocar num quadro para o ver de perto e abrir o projeto.
- Fazer anoitecer, pôr um disco a tocar, atirar pedras à água e abanar a árvore do ilhéu.
- Escrever no livro de visitas. Cada mensagem aprovada é um barco de papel no lago.
- Ver tudo em páginas normais, sem abrir o 3D.

**Dono da galeria**

- Aprovar, tirar da água ou apagar mensagens.
- Mudar a ordem dos quadros em cada sala. A galeria em 3D muda também.

## Como te moves

| | Computador | Telemóvel |
| --- | --- | --- |
| Andar ou dirigir o voo | `W` `A` `S` `D` | Manípulo à esquerda |
| Olhar | Mexer o rato, depois de clicar uma vez (`Esc` solta-o), ou setas | Arrastar o dedo |
| Saltar, correr | `Espaço`, `Shift` | Botão à direita |
| Subir e descer a voar | `Espaço`, `C` | Botões à direita |
| Levantar voo e pousar | `F` | Botão no topo |
| Ver de perto | `E` ou clicar | Tocar |

A lista de sítios leva diretamente a cada um, sem ser preciso andar. Com "reduzir movimento" ligado no sistema, as animações são mais curtas.

## O design

- Uma casa baixa, betão claro e madeira, com a água a fazer de chão. As salas são calmas para os quadros darem a cor.
- O papel é o fio que liga tudo: o avião em que se voa e os barcos das mensagens.
- A planta do lago na página inicial é desenhada com as mesmas contas que fazem o lago em 3D, e serve de menu.

## Capturas

![O cais, onde se entra](docs/andar.jpg)

*O cais, onde se entra.*

![A galeria, com o chão a refletir os quadros](docs/ficha.jpg)

*A galeria, com o chão a refletir os quadros.*

![O livro de visitas e os barcos de papel](docs/ficha2.jpg)

*O livro de visitas e os barcos de papel.*

![A voar no avião de papel](docs/voar.jpg)

*A voar no avião de papel.*

![O atelier do dono](docs/painel.jpg)

*O atelier do dono.*

| Início | A andar | Ficha |
| --- | --- | --- |
| ![Página inicial no telemóvel](docs/tel1.jpg) | ![A andar no telemóvel, com o manípulo](docs/tel2.jpg) | ![Uma ficha aberta no telemóvel](docs/tel3.jpg) |

## Tecnologias

- Node.js 22+ e Express 5 em ES Modules, com páginas geradas no servidor.
- three.js, juntado num só ficheiro com esbuild. Só é descarregado quando se entra no 3D.
- Três níveis de imagem. No telemóvel começa no mais leve, e pode mudar-se no próprio ecrã.
- JWT de 15 minutos e refresh token em cookie `httpOnly`, com rotação.
- helmet com CSP sem scripts inline, express-validator, express-rate-limit e compression.
- Testes da API e das páginas com `node:test`.

As árvores, a cadeira, o vaso, o céu e as texturas vêm da [Poly Haven](https://polyhaven.com), com licença CC0. A lista completa está em `/creditos`.

## Lighthouse

Desempenho, acessibilidade, boas práticas e SEO. Lighthouse 13.9, medido a 24 dez 2026 com o servidor local em modo de produção.

| Página | Telemóvel | Computador |
| --- | :-: | :-: |
| Início | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Ficha da galeria | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |

A medição apanha as páginas, não o mundo em 3D, que só é descarregado quando se carrega em entrar. A fluidez do 3D foi vista num computador com placa gráfica. Num telemóvel verdadeiro ainda não foi medida.

## Como pôr a correr

```bash
cd margem
npm install
npm run dev        # http://localhost:3027
npm test
npm run mundo      # só depois de mexer no 3D
```

Em produção, copiar `.env.example` para `.env` e definir `SITE_URL` (https) e os dois segredos JWT.

**Contas de teste** (palavra-passe `margem-demo-2026`)

| Perfil | Email | O que tem para ver |
| --- | --- | --- |
| Dono | `dono@margem.exemplo` | Mensagens e ordem dos quadros |

## API

| Método | Rota | Quem | O que faz |
| --- | --- | --- | --- |
| `POST` | `/api/auth/login`, `/refresh`, `/logout` | Público | Sessão |
| `GET` | `/api/auth/me` | Dono | A própria conta |
| `GET` | `/api/paredes` | Público | Ordem dos quadros |
| `GET` | `/api/livro` | Público | Mensagens aprovadas |
| `POST` | `/api/livro` | Público | Deixar uma mensagem, que fica por aprovar |
| `GET` | `/api/atelier` | Dono | Mensagens e paredes |
| `PATCH` | `/api/atelier/paredes` | Dono | Mudar a ordem de uma sala |
| `PATCH` | `/api/atelier/mensagens/:id` | Dono | Aprovar ou tirar da água |
| `DELETE` | `/api/atelier/mensagens/:id` | Dono | Apagar |
