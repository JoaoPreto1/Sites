<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# Sinapse

**Um portefólio dentro de um cérebro 3D: carrega-se numa zona e entra-se por uma veia até ao projeto.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-0.188-c35f3a?style=flat-square&logo=threedotjs&logoColor=white)
![Testes](https://img.shields.io/badge/testes-11_a_passar-1f8a4c?style=flat-square)

</div>

![O cérebro a meio da troca: vidro à esquerda, fios de luz à direita](docs/capa.jpg)

> São 32 projetos em sete zonas, e uma oitava, o cerebelo, com a parte sobre mim. A forma do cérebro e o sítio de cada zona são aproximados, não servem para estudar anatomia.

## O conceito

O mesmo cérebro existe de duas maneiras, e um botão troca entre elas.

| Fios de luz | Vidro |
| --- | --- |
| ![Cérebro feito de fios coloridos](docs/fios.jpg) | ![Cérebro de vidro em fundo amarelo](docs/vidro.jpg) |
| A cor de cada fio diz para que lado corre: vermelho de um lado ao outro, verde da frente para trás, azul de cima para baixo. | O vidro dobra o que está atrás dele: as veias e o nome escrito em grande. |

Ao trocar, uma linha atravessa o ecrã e muda tudo por onde passa, incluindo a cor e a largura das letras. Também funciona dentro da veia.

Cada zona junta projetos do mesmo tema e tem as suas cores nos fios. Lá dentro há uma galeria: os projetos ficam em ecrãs curvos à volta de quem vê, e roda-se de um para o outro.

| Tema | Zona | O que faz a zona | Projetos |
| --- | --- | --- | :-: |
| Mapas e viagens | Hipocampo | Guarda os caminhos e os lugares | 7 |
| Jogos e estratégia | Córtex pré-frontal | Planeia, calcula e decide | 3 |
| Aprender e comunicar | Área da linguagem | Trata das palavras | 3 |
| Saúde e movimento | Córtex motor | Comanda o corpo | 2 |
| Imagem e design | Córtex visual | Trata do que se vê | 6 |
| Lojas e marcas | Córtex auditivo | Ouve quem está do outro lado | 5 |
| Gestão e serviços | Tronco cerebral | Mantém tudo a funcionar | 6 |
| Sobre mim | Cerebelo | | |

![A galeria a rodar do Vaivém para o Conhecer Portugal](docs/galeria.jpg)

| Aprender e comunicar, em fios | Lojas e marcas, em vidro |
| --- | --- |
| ![Lanternas ao centro da galeria](docs/zona-lanternas.jpg) | ![Rotação ao centro da galeria](docs/zona-lojas.jpg) |

## Funcionalidades

- **Rodar o cérebro** com o rato ou o dedo. Ao passar por uma zona, ela acende e o título fica marcado.
- **Entrar numa veia:** a câmara aproxima-se, a veia abre e segue-se até ao projeto, sem mudar de página nem esperar.
- **Dentro do projeto:** um ecrã 3D grande com várias imagens, o que é, com que foi feito e o código, ou a indicação de que é privado.
- **Passar de projeto em projeto:** na mesma zona a galeria roda, com as setas do teclado, a arrastar ou a carregar no ecrã do lado. Para outra zona, a câmara recua ao cérebro e entra pela outra veia.
- **Sobre mim** em `/sobre`: percurso, o que sei fazer e as ligações para me contactar.
- **Voltar atrás** com o botão do browser, a tecla Esc ou "Voltar ao cérebro". Cada projeto tem o seu endereço.
- **O visual escolhido fica guardado**, e a página seguinte já sai certa do servidor.
- **Lista simples** com todos os projetos em `/projetos`, arrumados por tema.
- **Sem 3D** a página continua a funcionar, com uma imagem do cérebro. Com movimento reduzido, a viagem passa a uma transição suave.

| A veia abre | Vidro por dentro | Fios por dentro |
| --- | --- | --- |
| ![A veia a abrir-se](docs/entrada.jpg) | ![O Roque dentro da veia de vidro](docs/veia-vidro.jpg) | ![O Vaivém dentro dos fios](docs/veia-fios.jpg) |

![Quatro ecrãs no telemóvel](docs/telemovel.jpg)

## Como é feito

- O cérebro é todo gerado por código em `scripts/modelo.mjs`: as dobras, as veias e 17 551 fios. As cores de cada tema estão em `public/js/cena/tons.js`. Não há modelos 3D descarregados.
- three.js só com as partes usadas, e shaders próprios para os fios, o vidro e a veia.
- Node.js com Express 5. As páginas saem completas do servidor e o JavaScript só acrescenta a cena.
- `helmet` com CSP sem scripts na página, `express-validator`, `express-rate-limit` e `compression`.
- No telemóvel, o cérebro tem menos pontos e menos fios. Se o aparelho não aguentar, a nitidez baixa sozinha.
- Letra: Archivo, a mesma nos dois visuais, larga nos fios e estreita no vidro.

## Lighthouse

Desempenho, acessibilidade, boas práticas e SEO. Lighthouse 13, medido a 23 dez 2026 com o servidor local. Primeiro aparece uma imagem do cérebro; o 3D arranca ao primeiro gesto ou 2,5 segundos depois de a página abrir.

| Página | Telemóvel | Computador |
| --- | :-: | :-: |
| Início | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Vaivém | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Roque | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Sobre mim | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Lista de projetos | 95 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |

## Como pôr a correr

```bash
cd sinapse
npm install
npm run dev
```

Abre em http://localhost:3023. Para usar outra porta ou endereço público, ver `.env.example`. Não há contas nem login.

| Comando | O que faz |
| --- | --- |
| `npm test` | Corre os testes do servidor |
| `npm run modelo` | Volta a gerar o cérebro |
| `npm run vendor` | Volta a empacotar o three.js |

O nome e os textos sobre mim mudam-se em `src/config/pessoa.js`, os projetos em `src/data/projetos.js` e as zonas em `src/data/zonas.js`. As imagens saem das capturas do portefólio com `node scripts/imagens.mjs <pasta do portefólio>`.

## Endereços

| Endereço | O que devolve |
| --- | --- |
| `GET /` | O cérebro |
| `GET /projetos` | A lista simples |
| `GET /projetos/:slug` | O projeto dentro da veia da sua zona |
| `GET /sobre` | Sobre mim e contactos |
| `GET /sitemap.xml`, `GET /robots.txt` | Para os motores de busca |
