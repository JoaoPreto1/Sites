<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# Tampo

**Os meus projetos em cima de uma secretária, e quem visita é do tamanho de uma formiga. Cada objeto abre um site.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-0.188-a83a17?style=flat-square&logo=threedotjs&logoColor=white)
![Testes](https://img.shields.io/badge/testes-6_a_passar-1f8a4c?style=flat-square)

</div>

![Página inicial: o computador antigo, o pato de borracha e o candeeiro vistos do nível da mesa](docs/capa.jpg)

> Os projetos são os deste repositório e quase todos os negócios deles são inventados. Os bilhetes de exemplo são fictícios, ficam em memória e voltam ao início quando o servidor reinicia.

## Funcionalidades

**Quem visita**

- Andar pela mesa e trepar aos objetos como uma formiga, ou voar como uma joaninha.
- Abrir projetos pelos objetos: o computador é o Vaivém, o tabuleiro é o Roque, a máquina fotográfica é a Lente, o leitor de cassetes é a Rotação, o relógio é o Pulso e o candeeiro é o Fôlego. A enciclopédia tem todos os sites.
- Mexer nas coisas: jogar xadrez lance a lance, disparar a máquina e ver a fotografia, pôr a cassete a tocar, contar 30 segundos, respirar com a luz, fazer noite.
- Apanhar as 74 migalhas espalhadas pela mesa.
- Deixar um bilhete no bloco amarelo.
- Ver tudo em páginas normais, sem abrir o 3D.

**Dono da mesa**

- Escolher o site que aparece no ecrã do computador.
- Ler, marcar e apagar os bilhetes.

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

- A escala é a ideia: a mesa é uma paisagem e um lápis é um tronco caído.
- Fim de tarde: madeira escura, luz de janela e um candeeiro laranja. A focagem é curta, como numa fotografia de coisas pequenas.
- Na página inicial, a mesa vista de cima serve de menu.

## Capturas

![A mesa ao nível de uma formiga](docs/andar.jpg)

*A mesa ao nível de uma formiga.*

![O tabuleiro de xadrez, que abre o Roque](docs/ficha.jpg)

*O tabuleiro de xadrez, que abre o Roque.*

![O candeeiro, que respira com o Fôlego](docs/ficha2.jpg)

*O candeeiro, que respira com o Fôlego.*

![A voar como uma joaninha](docs/voar.jpg)

*A voar como uma joaninha.*

![A gaveta do dono, com o ecrã e os bilhetes](docs/painel.jpg)

*A gaveta do dono, com o ecrã e os bilhetes.*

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

Os objetos, a madeira e a luz do quarto vêm da [Poly Haven](https://polyhaven.com), com licença CC0. A lista completa está em `/creditos`.

## Lighthouse

Desempenho, acessibilidade, boas práticas e SEO. Lighthouse 13.9, medido a 24 dez 2026 com o servidor local em modo de produção.

| Página | Telemóvel | Computador |
| --- | :-: | :-: |
| Início | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Ficha do tabuleiro | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |

A medição apanha as páginas, não o mundo em 3D, que só é descarregado quando se carrega em entrar. A fluidez do 3D foi vista num computador com placa gráfica. Num telemóvel verdadeiro ainda não foi medida.

## Como pôr a correr

```bash
cd tampo
npm install
npm run dev        # http://localhost:3026
npm test
npm run mundo      # só depois de mexer no 3D
```

Em produção, copiar `.env.example` para `.env` e definir `SITE_URL` (https) e os dois segredos JWT.

**Contas de teste** (palavra-passe `tampo-demo-2026`)

| Perfil | Email | O que tem para ver |
| --- | --- | --- |
| Dono | `dono@tampo.exemplo` | Ecrã do computador e bilhetes |

## API

| Método | Rota | Quem | O que faz |
| --- | --- | --- | --- |
| `POST` | `/api/auth/login`, `/refresh`, `/logout` | Público | Sessão |
| `GET` | `/api/auth/me` | Dono | A própria conta |
| `GET` | `/api/ecra` | Público | Site que está no ecrã |
| `POST` | `/api/bilhetes` | Público | Deixar um bilhete |
| `GET` | `/api/gaveta` | Dono | Bilhetes e ecrã |
| `PATCH` | `/api/gaveta/ecra` | Dono | Mudar o ecrã |
| `PATCH` | `/api/gaveta/bilhetes/:id` | Dono | Marcar como lido ou novo |
| `DELETE` | `/api/gaveta/bilhetes/:id` | Dono | Apagar |
