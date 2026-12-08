<div align="center">

<img src="public/img/lanterna.svg" alt="" width="72">

# Lanternas

**Site pessoal para aprender chinês em português de Portugal, da primária à universidade.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-0.160-000000?style=flat-square&logo=threedotjs&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-offline-5A0FC8?style=flat-square&logo=pwa&logoColor=white)
![Uso pessoal](https://img.shields.io/badge/uso-pessoal-ff6a3d?style=flat-square)

[Funcionalidades](#-funcionalidades) · [Design](#-o-design) · [Capturas](#-capturas) · [Tecnologias](#-tecnologias) · [Lighthouse](#-lighthouse) · [Correr](#-como-pôr-a-correr) · [Telemóvel](#-no-telemóvel) · [API](#-api) · [Dados](#-dados-e-serviços)

</div>

<br>

![Página inicial: "Acende uma lanterna de cada vez." e as cinco lanternas em 3D, uma por nível](docs/capa.jpg)

## 🏮 Sobre o projeto

Um site feito para uma só pessoa estudar mandarim todos os dias. Os conteúdos seguem os anos da escola portuguesa: a primária ensina os sons, os tons e os primeiros caracteres, e depois cada ciclo segue o vocabulário do novo HSK 3.0.

São 943 lições de 12 palavras, distribuídas por cinco níveis. Não há contas nem login: o servidor só aceita ligações do próprio computador e o progresso fica num ficheiro local.

## ✨ Funcionalidades

**Estudar todos os dias**
- **Aula de hoje:** revê a matéria do dia anterior e depois junta revisão, uma lição nova, escrita à mão e um teste curto.
- Meta diária (Leve, Normal, Intenso ou Pessoal), frase e provérbio do dia e um calendário das últimas 12 semanas.
- **Revisão espaçada** em caixas de 1, 2, 4, 8… dias, com a previsão dos próximos 7 dias.

**Lições e níveis**
- Primária (4 anos), 2.º ciclo (HSK 1–2), 3.º ciclo (HSK 3–5), Secundário (HSK 6 e 7-9) e Universidade.
- Cada lição tem seis passos: aprender, ouvir, traçar, falar, ler frases reais e teste. Com 60% ou mais fica feita.
- No passo traçar há três quadros: vês a ordem, copias por cima e escreves de memória, com o modelo tapado.
- Os traços podem ser feitos por qualquer ordem e em qualquer direção, e vale juntar vários traços sem levantar o dedo. O botão "Ver a ordem dos traços" continua a mostrar a ordem tradicional.
- No passo falar o site compara o que disseste pelo pinyin: diz se acertaste, se os sons estão certos mas os tons não, ou o que devia ser. Há um botão para testar o microfone (nível do som e qual está a ser usado) e, se o reconhecimento falhar, podes gravar-te e ouvir-te logo a seguir ao modelo.

**Ferramentas**
- **Pinyin e tons:** tabela com som, ditado de tons e um espelho de voz que desenha a curva da tua voz.
- **Escrever:** ordem dos traços de qualquer carácter, com correção traço a traço.
- **Sala de estudo:** uma folha de caderno com a mesma palavra em linhas. Primeiro o modelo, depois quadros para copiar e o resto de memória.
- **Dicionário:** 125 mil entradas do CC-CEDICT, em chinês, pinyin, português ou inglês, com frases do Tatoeba.
- Frases, gramática, sotaques e radicais.
- **Testes:** teste rápido, treino de ouvido, teste de nível, simulados do HSK 1 a 6 e testes de cada ano.

**No telemóvel**
- Uma app instalável que funciona sem o computador e passa o progresso nos dois sentidos (ver [No telemóvel](#-no-telemóvel)).

## 🎨 O design

A ideia é "acende uma lanterna de cada vez": cada nível é uma lanterna de papel que se acende à medida que se avança.

- Céu de noite (`#070b1c`), papel creme (`#f6ead2`) no texto e laranja de lanterna (`#ff6a3d`) nas ações.
- Na página inicial, cinco lanternas em three.js balançam no céu. Só carregam depois da página.
- DM Serif Display nos títulos, Figtree no texto e LXGW WenKai, uma letra chinesa de pincel, nos caracteres.
- O pinyin tem uma cor por tom, igual em todo o site.
- A grelha de escrita imita o papel quadriculado das escolas chinesas.
- No telemóvel há uma barra em baixo (Hoje, Níveis, Rever, Testes, Mais).

## 📸 Capturas

| Computador | Telemóvel |
| --- | --- |
| ![Aula de hoje: meta diária e o plano do dia](docs/hoje.jpg) | ![Aula de hoje no telemóvel](docs/telemovel-hoje.jpg) |
| ![Uma lição: a família, com caracteres, pinyin, peças e som](docs/licao.jpg) | ![Página inicial no telemóvel](docs/telemovel.jpg) |
| ![Escrever: ordem dos traços do carácter 永](docs/escrever.jpg) | ![Escrever 学 no telemóvel](docs/telemovel-escrever.jpg) |
| ![Dicionário: 学习 com significados, traços e frases do Tatoeba](docs/dicionario.jpg) | ![Pinyin: tabela das sílabas com os tons](docs/pinyin.jpg) |
| ![Testes: rápido, ouvido, nível e simulados do HSK](docs/testes.jpg) | ![Níveis: os cinco ciclos e as lições](docs/niveis.jpg) |

## 🛠️ Tecnologias

- Node.js 22+ e Express 5 em ES Modules, páginas geradas no servidor e um módulo JS por página.
- helmet com CSP sem scripts inline, express-validator em todas as entradas, compression e express-rate-limit nas traduções.
- Sem login nem JWT: o servidor só ouve em `127.0.0.1`.
- Progresso num ficheiro JSON (`dados/pessoal/progresso.json`), fora do git.
- Hanzi Writer para a animação e a correção dos traços; three.js para as lanternas.
- Service worker gerado por `scripts/gerar-app.mjs` com as mesmas rotas do servidor, para a app funcionar sem computador.
- Web Speech API para a voz e o microfone, com a voz do Google Tradutor como reserva.

## 🚦 Lighthouse

Lighthouse 12 (desempenho · acessibilidade · boas práticas · SEO), medido a 6 dez 2026 com o servidor local. No telemóvel, 4G lenta simulada.

| Página | Telemóvel | Computador |
| --- | :-: | :-: |
| Início (lanternas 3D) | 58 · 100 · 100 · 50 | 74 · 100 · 100 · 50 |
| Aula de hoje | 77 · 100 · 100 · 50 | 80 · 100 · 100 · 50 |
| Níveis | 85 · 100 · 100 · 50 | 100 · 100 · 100 · 50 |
| Uma lição | 59 · 100 · 100 · 50 | 76 · 100 · 100 · 50 |
| Pinyin e tons | 67 · 100 · 100 · 50 | 93 · 100 · 100 · 50 |
| Escrever | 73 · 98 · 100 · 50 | 98 · 98 · 100 · 50 |
| Dicionário | 69 · 98 · 100 · 50 | 100 · 98 · 100 · 50 |
| Testes | 92 · 100 · 100 · 50 | 100 · 100 · 100 · 50 |
| Revisão | 96 · 100 · 100 · 50 | 95 · 100 · 100 · 50 |

Os valores ficam abaixo dos outros sites do repositório:
- **SEO 50 de propósito:** é um site pessoal e todas as páginas levam `noindex`. Não tem canonical, Open Graph, JSON-LD nem sitemap.
- **Desempenho:** o que mais pesa é o CSS da letra chinesa, que bloqueia a página, os ficheiros servidos sem cache e, na página inicial, o three.js.
- **Acessibilidade 98** em Escrever e Dicionário: há títulos que saltam um nível.

## ▶️ Como pôr a correr

```powershell
npm install
npm run dev     # http://localhost:3020
```

Os dados já vêm prontos em `dados/gerados`. Para os gerar de novo (`npm run dados`), é preciso pôr primeiro os ficheiros originais em `dados/brutos`, que não estão no repositório.

O progresso fica em `dados/pessoal/progresso.json`. Para recomeçar do zero, apaga esse ficheiro.

**Contas de teste:** não há. O site é para uma pessoa só e não tem login.

## 📱 No telemóvel

Para Android, por cabo:

1. No telemóvel, em Definições > Acerca do telefone, toca 7 vezes em "Número de compilação".
2. Em Opções de programador, liga a "Depuração USB".
3. Com o `npm run dev` a correr, liga o cabo, aceita o pedido e corre `npm run telemovel`.
4. No Chrome do telemóvel abre-se a página `/app`. Toca em **Preparar a app**: guarda uns 35 MB de lições, dicionário, traços e letra.
5. Instala pelo menu do Chrome e desliga o cabo.

Sem internet funciona quase tudo. Só não dá para traduzir palavras novas, buscar frases novas do Tatoeba, usar a voz de reserva e o microfone. Com o cabo ligado, a mesma página passa o progresso do telemóvel para o computador ou ao contrário.

## 🔌 API

Tudo responde só em `127.0.0.1`, sem sessão.

| Método | Rota | O que faz |
| --- | --- | --- |
| `GET` | `/api/hoje` | O plano e a meta de hoje |
| `POST` | `/api/meta` | Mudar a meta diária |
| `GET` | `/api/licao/:id` | Uma lição, com palavras e frases |
| `GET` | `/api/caractere/:c` | Um carácter: peças, origem e palavras |
| `GET` | `/api/dicionario?q=` | Procurar no CC-CEDICT |
| `GET` | `/api/frases?q=` | Frases reais do Tatoeba |
| `POST` | `/api/traduzir` | Traduzir significados para pt-PT (MyMemory, com cache) |
| `GET` | `/api/voz?t=&l=` | Voz de reserva (Google Tradutor, com cache) |
| `GET` | `/api/pinyin?t=` | Pinyin de um texto |
| `GET` | `/api/palavras?hsk=&n=` | Palavras de um nível HSK |
| `GET` | `/api/silabas` | Tabela das sílabas do pinyin |
| `GET` | `/api/montar?p=` | Caracteres que levam as peças escolhidas |
| `GET` | `/api/progresso` | Resumo do progresso |
| `POST` | `/api/progresso/licao` | Registar uma lição feita |
| `GET` `POST` | `/api/revisao` | Palavras para rever e registar a resposta |
| `GET` | `/api/revisao/previsao` | Revisões dos próximos 7 dias |
| `POST` | `/api/escrita` | Registar um carácter escrito |
| `GET` `POST` | `/api/teste` | Gerar um teste e guardar a nota |
| `GET` | `/api/testes` | Histórico de notas e testes de cada ano |
| `GET` `PUT` | `/api/progresso/tudo` | Passar o progresso entre o computador e o telemóvel |
| `GET` | `/api/app/ficheiros` | Lista do que a app do telemóvel tem de guardar |

## 📚 Dados e serviços

| Fonte | Para quê | Licença |
| --- | --- | --- |
| complete-hsk-vocabulary | Vocabulário do novo HSK 3.0 | MIT |
| CC-CEDICT | Dicionário chinês-inglês | CC BY-SA 4.0 |
| Make Me a Hanzi / hanzi-writer-data | Traços, peças e origem dos caracteres | LGPL / Arphic |
| Hanzi Writer | Animação e correção dos traços | MIT |
| LXGW WenKai | Letra chinesa | OFL |
| Tatoeba (API) | Frases reais com tradução portuguesa | CC BY 2.0 FR |
| MyMemory (API) | Tradução dos significados para pt-PT | uso gratuito |
| Google Tradutor (voz) | Voz de reserva quando o browser não tem vozes chinesas | uso pessoal |

As respostas das APIs ficam em `dados/cache/`, fora do git, para não pedir duas vezes.

**Notas:**
- A voz e o microfone funcionam melhor no Edge ou no Chrome. O reconhecimento de voz precisa de internet e usa o microfone que estiver por defeito no sistema. Noutros browsers fica só o gravar e comparar.
- Algumas frases do Tatoeba estão em português do Brasil.
- O HSK 1 (506 palavras) e a primária foram revistos à mão: leitura e significado em português. O pinyin de cada palavra é confirmado no CC-CEDICT com `npm run verificar`.
- Do HSK 2 para cima os significados ainda vêm de tradução automática e podem ter erros. Nesses cartões aparece o aviso «Tradução automática» e o inglês do dicionário ao lado.
