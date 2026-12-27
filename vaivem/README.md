<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# Vaivém

**O Porto em 3D visto de cima, com os autocarros da STCP em direto, e os da UNIR, o metro e os comboios pelo horário.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![MapLibre](https://img.shields.io/badge/MapLibre_GL-6-396cb2?style=flat-square)
![three.js](https://img.shields.io/badge/three.js-0.188-c35f3a?style=flat-square&logo=threedotjs&logoColor=white)
![Testes](https://img.shields.io/badge/testes-112_a_passar-1f8a4c?style=flat-square)

</div>

![O Porto visto de cima, com telhados de telha, o Douro e a Ponte Luiz I](docs/capa.jpg)

> As ruas, as pontes, os lugares e a planta dos edifícios são verdadeiros e vêm do OpenStreetMap. A posição dos autocarros e os horários são os da STCP, nos dados abertos do Porto. A UNIR, o metro e os comboios andam pelo horário oficial, por isso a posição é estimada. A cor das fachadas, as janelas e parte das árvores são inventadas pelo site, menos na Ribeira e em alguns prédios das Flores e de Santa Catarina, que seguem fotografias.

## Funcionalidades

**Autocarros**
- Vê-los no mapa em 3D, com o número da linha. Tocar num mostra o destino e as próximas paragens, e dá para ir atrás dele.
- Os da STCP têm a cor da linha e andam em direto. Os da UNIR são roxos, com número de quatro algarismos, e andam pelo horário. Cada rede tem o seu botão.
- Andam pela via certa, travam e param nas paragens. A ficha separa o que as leituras confirmam ("parou", "sem parar") do que é estimado.
- Ver as ruas com trânsito, a amarelo ou vermelho.
- Abrir uma linha: percurso, paragens e próximas partidas.

**Só transportes**
- Um mapa plano, sem casas, para quando só interessa o autocarro. Gasta menos bateria, e o browser lembra-se da escolha. "Estou neste" volta ao 3D.

**Metro**
- As linhas e os metros em 3D, por cima da Ponte Luiz I e por baixo da cidade. Tocar num mostra as próximas estações, e dá para ir atrás dele.
- Abrir uma estação mostra os próximos metros de cada linha.

**Comboios**
- São Bento, Campanhã e as linhas de Aveiro, Braga, Guimarães, Marco e Leixões, com os regionais, Intercidades e Alfa.
- Abrir uma estação mostra as próximas partidas. A posição é estimada.

**Estou neste**
- Num autocarro, metro ou comboio, o botão "Estou neste" passa a vista para a janela: esquerda, frente ou direita, com a próxima paragem.

**Rio e ruas**
- O Douro e o mar têm ondas e refletem as pontes e as margens. Rabelos no cais de Gaia e a navegar no Douro, o elétrico 1 na marginal e candeeiros acesos à noite. Há um botão para esconder tudo.
- Ao aproximar aparecem pessoas, carros, esplanadas e bancos. Há mais gente e mais carros às horas de ponta, menos à noite e com chuva, e fazem-se filas onde os autocarros vão lentos.
- Os barcos só navegam às horas dos cruzeiros, menos no inverno, e param com mau tempo.
- As árvores mudam com a estação do ano: plátanos, pinheiros e palmeiras na Foz. No Natal, os Aliados têm luzes.

**Avisos de chegada**
- Ao lado de "Guardar" há o botão "Avisar": o próximo, ou a partir de uma hora marcada, uma vez, nos dias úteis ou todos os dias.
- O aviso diz se a hora vem da posição do autocarro ou do horário.

**Linhas mais atrasadas**
- Por dia da semana e por hora, com o que o site for guardando enquanto está ligado.

**Paragens**
- Tocar numa paragem mostra os próximos autocarros. "Em direto" é calculado pela posição do autocarro; os outros são do horário.

**Ir de A a B**
- A pé e de autocarro, com vários caminhos à escolha, hora de saída e opção de evitar escadas.
- Cada caminho é um fio que sobe e desce com as ruas. Arrasta-se o ponto e o mapa acompanha.

**História**
- Vinte e sete monumentos com datas, fonte e fotografia, com o autor indicado. Puxando o ano para trás, desaparecem as pontes e os edifícios que ainda não existiam, e voltam a Ponte das Barcas, a Ponte Pênsil e o Palácio de Cristal.

**Dia a dia**
- Supermercados, shoppings, farmácias, casas de banho e bebedouros, desligados ao início. Os dois últimos são pontos pequenos.
- "Só o que está aberto agora" esconde o que está fechado ou não tem horário conhecido. Sem isso, os fechados ficam mais apagados. As casas de banho sem horário ficam sempre.
- A ficha diz se está aberto, a que horas fecha e o horário da semana.

**Estátuas, universidades, mercados e outros sítios**
- Doze grupos que se ligam e desligam, cada um com a sua cor: miradouros, metro e comboio, museus, jardins, igrejas, mercados, estátuas, fontes, universidades, teatros e cinemas, bibliotecas e praias. Começam desligados e o browser lembra-se dos que ficam ligados.
- As estátuas e as fontes aparecem em 3D. D. Pedro IV, Vímara Peres, o Infante, a Rotunda da Boavista, a Fonte dos Leões, a She Changes e mais uma dúzia têm forma própria. As outras são figuras simples no sítio certo.
- A ficha diz o autor e o ano, quando o OpenStreetMap os tem.

**Favoritos**
- Guardar sítios, paragens e linhas, e mostrar só esses no mapa. Ficam guardados no browser, sem conta.

**Mapa**
- A pesquisa sugere enquanto se escreve: 2269 ruas, mais de 12 mil lojas, restaurantes, escolas, igrejas e serviços do Porto, Gaia e Matosinhos, paragens e linhas. Aceita abreviaturas, siglas e erros ("av boavista", "fpceup").
- As fichas têm morada, horário, telefone e site, quando o OpenStreetMap os tem.
- "Onde estou" mostra a posição no mapa. Fica no aparelho, não é enviada.
- Procurar uma morada com o número da porta ("rua das flores 121"). Se esse número não estiver no mapa, o sítio é calculado entre os vizinhos e a ficha avisa.
- Passeio aéreo, vista 2D ou 3D.
- A luz é a da hora: o sol muda de sítio, os edifícios fazem sombra e as janelas acendem-se ao anoitecer. Também se pode escolher outra hora.
- Chuva e nevoeiro no mapa quando os há no aeroporto do Porto.

**No telemóvel**
- O mapa abre simples, com os autocarros em pontos, e as casas entram a seguir.
- O painel arrasta-se e tem três alturas: só a pesquisa, meio ecrã ou ecrã inteiro. Com o telemóvel deitado, encolhe para uma barra.
- Ao seguir um autocarro fica só um cartão com a linha, a próxima paragem e os minutos. O botão do olho esconde tudo e deixa só a cidade.
- Instala-se como app e guarda o Porto inteiro no aparelho, em Wi-Fi. Se o servidor estiver desligado, o mapa abre na mesma e os autocarros vêm diretamente dos dados abertos do Porto. As paragens, estações e linhas também abrem, com o horário de duas semanas guardado no aparelho. A pesquisa e os percursos precisam do servidor.
- Os horários das paragens favoritas também ficam guardados.
- Se o aparelho ficar lento, o mapa baixa a nitidez sozinho e lembra-se disso na vez seguinte.
- O modo leve, no botão do sol, tira as sombras, as pessoas, os carros e as ondas. Liga-se sozinho com menos de 20% de bateria ou se o mapa andar devagar, a não ser que já o tenhas desligado. Se o mapa andou devagar, abre logo leve durante uma semana.
- Quanto mais longe se vê a cidade, menos vezes o mapa se redesenha, para poupar bateria.

**Inglês**
- O site todo em inglês, incluindo a história, em `/en`.

### O que convém saber

- A posição dos autocarros chega com cerca de um minuto de atraso. O site calcula o que andaram entretanto, por isso é aproximada: as travagens e as paragens entre leituras são simuladas.
- O trânsito é medido pelo andamento dos autocarros face ao horário, nos últimos 15 minutos. Só há informação nas ruas por onde passaram.
- Se a STCP mudar de horário a meio da validade, os horários podem não bater certo. A página da paragem avisa.
- Dos 107 405 edifícios, 14 835 têm altura ou número de andares no OpenStreetMap. Nos outros a altura é calculada pelos vizinhos, pela área e pelo tipo, por isso é aproximada.
- O relevo público não distingue bem o rio, os cais e as pontes. Foi corrigido à volta deles, e algumas rampas curtas ficaram mais inclinadas do que são.
- As passadeiras, os semáforos, as setas e o número de faixas das ruas são do OpenStreetMap, tal como o jardim do Marquês. Onde o mapa não os regista, também aqui não aparecem. As árvores, os candeeiros, os carros parados, o desenho exato das marcas no chão e a largura das ruas que não a trazem no mapa são aproximados, e as medidas da igreja foram tiradas de fotografias.
- No Parque do Covelo, os caminhos, os muros, os bancos e a planta da casa em ruínas são do OpenStreetMap. A altura das paredes, o lado da fachada e a forma dos baloiços são aproximados.
- Na Ribeira, a cor e as varandas de cada casa vêm de fotografias de 2012 e 2025, por aproximação, e algumas já podem ter mudado. Nas Flores e em Santa Catarina só dez edifícios foram reconhecidos; os outros levam os tons que se veem na rua.
- As estátuas são aproximadas: nem todas têm a pose e a direção certas.
- Os shoppings, as torres e as lojas têm a planta verdadeira. As cores, os materiais e o sítio dos letreiros são aproximados, e só alguns foram feitos a partir de fotografias.
- Os monumentos são versões simplificadas, com alturas tiradas de fotografias, e o sítio exato da Ponte das Barcas é aproximado.
- O Metro do Porto não publica onde andam os veículos. Se um vier atrasado, o site não sabe. O horário usado vai até 31 de dezembro de 2026; enquanto não sair outro, usa-se o do mesmo dia da semana, com um aviso.
- Os avisos só tocam com o Vaivém aberto num separador.
- O atraso é o tempo a mais que os autocarros levam entre leituras, face ao horário, passado para uma viagem inteira. Não é a diferença para a hora marcada em cada paragem.
- O tempo é medido no aeroporto, a uns 11 km do centro, de meia em meia hora.
- A UNIR não tem posições em dados abertos: os autocarros andam pelo horário do Q.Horas, sem atrasos nem viagens que falhem. O horário foi recolhido uma vez, por isso é preciso voltar a correr o script quando mudar: é o único que não se atualiza sozinho. As paragens da UNIR ainda não aparecem no mapa.
- A CP também não tem posições em dados abertos. Os comboios andam pelo horário, sem atrasos, e o lado da via é o esquerdo.
- O elétrico segue os carris verdadeiros, mas a STCP não põe o horário nos dados abertos: as horas são aproximadas. Os candeeiros, os carros parados e as luzes de Natal são ilustrativos.
- Não há contagens públicas em direto de carros nem de pessoas: os contadores da Câmara nos dados abertos pararam. As filas vêm do atraso dos autocarros; o resto é uma estimativa pela hora, pelo dia e pela chuva. Os barcos também são estimados.
- Os horários das lojas e os números de porta são escritos por voluntários no OpenStreetMap: há 8520 números, em 827 das 2269 ruas.

## O design

- As cores são as da cidade: telha, granito, calçada, jardins e o azul do Douro.
- Cada casa é feita a partir da planta verdadeira, com o telhado calculado para essa forma, fachada, janelas e portas. Ao anoitecer, algumas janelas acendem.
- Numa encosta, cada fachada conta os andares a partir da rua que tem à frente, como nas casas do Porto.
- Algumas casas têm varanda de ferro e azulejo, e os muros das encostas são de granito. Quais têm o quê é inventado, menos nas ruas feitas a partir de fotografias.
- As 617 pontes e viadutos têm tabuleiro e pilares, e ligam às ruas e aos carris dos dois lados.
- As ruas têm passeio e asfalto, e as maiores têm o traço ao meio.
- A zona do Marquês está desenhada rua a rua: jardim com sebes, fonte e coreto, passeios com lancil, passadeiras, setas, semáforos, abrigos e a igreja com as duas torres e a escadaria. As outras ruas do Porto, de Matosinhos, da Senhora da Hora e de Gaia até Santo Ovídio têm a largura, o piso (asfalto ou paralelos), as faixas, os lugares de estacionamento e as passadeiras de cada uma.
- O Parque do Covelo tem a casa em ruínas, os muros de pedra, o parque infantil, o anfiteatro e o café.
- Os Clérigos, a Sé, a Serra do Pilar, São Bento, o Palácio da Bolsa, São Francisco, a Lello, a Câmara, Serralves, o Bolhão, o Carmo, o Coliseu, a Câmara de Gaia, o antigo Palácio de Cristal, o Castelo do Queijo, as pontes, a Casa da Música, o Dragão e o Pavilhão Rosa Mota foram desenhados à parte.
- Os shoppings e os edifícios grandes não são casas em ponto grande: o NorteShopping tem o estacionamento no telhado, o El Corte Inglés é de vidro verde, e o Mercado do Bom Sucesso tem a abóbada curva. O Silo Auto, o Planetário e o Terminal de Cruzeiros também têm forma própria.
- Escritórios, supermercados, parques de estacionamento, armazéns e prédios altos têm cada um a sua fachada. As lojas grandes têm letreiro e entrada de vidro.
- Cada linha tem a cor oficial da STCP, no número, no autocarro e no percurso.
- O azul forte só marca o que está escolhido.

## Capturas

| Seguir um autocarro | Ir de A a B |
| --- | --- |
| ![Autocarro da STCP em 3D com as próximas paragens](docs/autocarro.jpg) | ![Percurso do Dragão à Casa da Música, com o fio da viagem](docs/percurso.jpg) |

| Autocarros da UNIR em Gaia, numa terça às 8h30 |
| --- |
| ![Gaia vista de cima, com os autocarros da UNIR a roxo e o metro D](docs/unir.jpg) |

| Ribeira, com as cores das fotografias | Gaia, junto a Santo Ovídio |
| --- | --- |
| ![Casas da Ribeira com as cores verdadeiras e varandas](docs/fachadas.jpg) | ![Avenida, rotundas e metro em Gaia, com faixas e passadeiras](docs/gaia.jpg) |

| Praça do Marquês | Igreja do Marquês |
| --- | --- |
| ![Jardim e ruas da Praça do Marquês de Pombal](docs/marques.jpg) | ![A igreja com a torre dos sinos, a escadaria e o adro](docs/igreja-marques.jpg) |

| Rotunda da Boavista | Bolhão e Santa Catarina |
| --- | --- |
| ![Rotunda da Boavista com faixas, setas, passadeiras e o corredor BUS](docs/boavista.jpg) | ![Mercado do Bolhão e as ruas à volta, com carros estacionados](docs/bolhao.jpg) |

| Ruas à volta do Marquês |
| --- |
| ![Rua de Faria Guimarães e travessas, com faixas, setas, passadeira e carros estacionados](docs/ruas.jpg) |

| Parque do Covelo |
| --- |
| ![O parque com a casa em ruínas, o arvoredo e o parque infantil](docs/covelo.jpg) |

| Trânsito | Clérigos |
| --- | --- |
| ![Ruas lentas a amarelo junto à Rotunda da Boavista](docs/transito.jpg) | ![Igreja e Torre dos Clérigos com a história ao lado](docs/clerigos.jpg) |

| Dia a dia | Carros na rua |
| --- | --- |
| ![Supermercados, farmácias, casas de banho e bebedouros no mapa](docs/diaadia.jpg) | ![Carros a andar junto à Rotunda da Boavista](docs/carros.jpg) |

| Estátuas ligadas | Fonte dos Leões |
| --- | --- |
| ![Estátua de D. Pedro IV em 3D, com a ficha ao lado](docs/estatua.jpg) | ![A Fonte dos Leões em 3D, com a Igreja do Carmo ao fundo](docs/leoes.jpg) |

| 1825, com a Ponte das Barcas | Ribeira de perto |
| --- | --- |
| ![O Douro com a Ponte das Barcas](docs/barcas.jpg) | ![Pessoas e esplanadas junto ao rio](docs/ribeira.jpg) |

| Aliados no Natal | Mercado do Bolhão |
| --- | --- |
| ![Luzes de Natal na Avenida dos Aliados](docs/natal.jpg) | ![O mercado em 3D com a fotografia e a história](docs/bolhao.jpg) |

| Metro na Ponte Luiz I | Pôr do sol |
| --- | --- |
| ![Metro da linha D a atravessar a Ponte Luiz I](docs/metro.jpg) | ![O Douro com a luz do fim da tarde](docs/poente.jpg) |

| NorteShopping | El Corte Inglés |
| --- | --- |
| ![NorteShopping com carros no telhado e letreiro](docs/norteshopping.jpg) | ![El Corte Inglés de vidro verde, em Gaia](docs/corteingles.jpg) |

| Mercado do Bom Sucesso | Shopping no telemóvel |
| --- | --- |
| ![Abóbada de vidro do Mercado do Bom Sucesso](docs/bomsucesso.jpg) | ![NorteShopping no telemóvel](docs/shopping-tel.jpg) |

| Comboios em Campanhã | Estou neste |
| --- | --- |
| ![Estação de Campanhã com as próximas partidas](docs/comboios.jpg) | ![A cidade vista de dentro do metro](docs/janela.jpg) |

| Elétrico 1 |
| --- |
| ![Elétrico na marginal, junto à Ponte da Arrábida](docs/eletrico.jpg) |

| Painel em baixo | A seguir um autocarro | Em inglês | Número da porta |
| --- | --- | --- | --- |
| ![Só a pesquisa, com o mapa à vista](docs/painel-tel.jpg) | ![Cartão da viagem no telemóvel](docs/viagem-tel.jpg) | ![História em inglês no telemóvel](docs/ingles-tel.jpg) | ![Rua de Santa Catarina, 312, no telemóvel](docs/porta-tel.jpg) |

| Só transportes | Paragem | Aviso | De noite | História | Modo leve |
| --- | --- | --- | --- | --- | --- |
| ![Mapa plano com o metro e as ruas](docs/so-tel.jpg) | ![Próximos autocarros numa paragem, no telemóvel](docs/paragem-tel.jpg) | ![Escolher a hora do aviso, no telemóvel](docs/aviso-tel.jpg) | ![Autocarros à noite no telemóvel](docs/noite-tel.jpg) | ![Linha do tempo no telemóvel](docs/historia-tel.jpg) | ![Ribeira sem sombras, pessoas nem carros](docs/leve-tel.jpg) |

## Tecnologias

- Node.js 22+ e Express 5 em ES Modules, páginas geradas no servidor.
- MapLibre GL para o mapa e o relevo, three.js para as casas, as árvores e os monumentos.
- As casas são construídas num processo à parte (Web Worker), só para a zona que se está a ver, e ficam guardadas no aparelho para a vez seguinte.
- Os monumentos já vêm construídos do servidor, um ficheiro para cada um, e só se descarregam os que estão perto.
- As texturas das fachadas e dos telhados são calculadas na placa gráfica, sem imagens para descarregar. Só se desenha o pedaço da cidade que está à vista, o que cortou cerca de dois terços dos triângulos no telemóvel.
- O percurso a pé e de autocarro é calculado no servidor, com os horários da STCP e as ruas do OpenStreetMap, e conta com as subidas.
- helmet com CSP sem scripts inline, express-validator, express-rate-limit e compression.
- Edifícios, pontes e relevo corrigido são servidos pelo próprio site. As ruas vêm do OpenFreeMap e o relevo de base dos Terrain Tiles, por isso é preciso internet.

## Lighthouse

Desempenho, acessibilidade, boas práticas e SEO. Lighthouse 12, medido a 25 dez 2026 com o servidor local (a estátua é de dia 24 e o início e a linha 500 no telemóvel de dia 27). Primeiro aparece uma imagem da cidade; o 3D arranca ao primeiro gesto ou passados 3,5 segundos.

| Página | Telemóvel | Computador |
| --- | :-: | :-: |
| Início | 98 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Metro D | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Paragem | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Linha 500 | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Clérigos | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Comboios de Braga | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Estátua de D. Pedro IV | 99 · 100 · 100 · 100 | não medido |
| Supermercado | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |

## Como pôr a correr

```bash
cd vaivem
npm install
npm run dev        # http://localhost:3022
npm test
```

`npm run dados` volta a recolher as ruas e os lugares, `node scripts/esculturas.mjs` as estátuas e as fontes, `node scripts/sitios.mjs` as lojas e os serviços, `node scripts/diaadia.mjs` o dia a dia e os números de porta, e `node scripts/monumentos.mjs` os monumentos. Os horários da STCP, do metro e da CP entram sozinhos: o servidor procura-os de seis em seis horas e guarda-os em `guardado/horarios`. `npm run horarios` procura logo. O da UNIR recolhe-se com `node scripts/unir.mjs pasta`, devagar, e demora uns dez minutos. O percurso do elétrico recolhe-se com `node scripts/eletrico.mjs`. Os edifícios e as pontes refazem-se com `node scripts/edificios.mjs` e `node scripts/relevo.mjs`, a partir de uma recolha do OpenStreetMap. Quem mexer nos monumentos, em `scripts/monumentos/`, tem de correr `node scripts/monumentos.mjs` para os voltar a construir. As leituras dos atrasos ficam em `guardado/`, fora do Git. Não há contas nem palavras-passe.

## Num alojamento

O `Dockerfile` leva só o que o site usa. Num serviço que aceite Docker, escolhe-se a pasta `vaivem` e definem-se estas variáveis:

| Variável | Para quê |
| --- | --- |
| `SITE_URL` | O endereço público, com `https://` |
| `PORT` | A porta, se o serviço não a definir sozinho |
| `HORARIOS=nao` | Só com menos de 1 GB de memória: preparar o horário da STCP gasta até 700 MB. Assim os horários não se atualizam sozinhos |

O site a servir usa menos de 400 MB. Para as leituras dos atrasos e os horários novos sobreviverem a um reinício, `guardado/` tem de ficar num disco permanente.

## API

| Método | Caminho | O que devolve |
| --- | --- | --- |
| GET | `/api/pesquisa?q=flores` | Ruas, lugares, paragens e linhas que combinam com o texto |
| GET | `/api/autocarros` | Os autocarros que estão na rua |
| GET | `/api/autocarros/:id` | Um autocarro e as próximas paragens |
| GET | `/api/transito` | As ruas mais lentas do que é normal a esta hora |
| GET | `/api/paragens/:id/proximos` | Os próximos autocarros numa paragem |
| GET | `/api/metro` | Estações, linhas, traçados e partidas do metro |
| GET | `/api/estacoes/:id/proximos` | Os próximos metros numa estação |
| GET | `/api/unir` | Linhas, traçados e partidas da UNIR para hoje |
| GET | `/api/comboios` | Estações, linhas, traçados e partidas dos comboios |
| GET | `/api/gares/:id/proximos` | Os próximos comboios numa estação |
| GET | `/api/eletrico` | O percurso do elétrico 1 e as horas aproximadas |
| GET | `/api/atrasos?dia=hoje&hora=18` | As linhas mais atrasadas; `dia` de 0 (domingo) a 6 |
| GET | `/api/tempo` | Chuva, nevoeiro, nuvens e temperatura no aeroporto |
| GET | `/api/percurso?de=lng,lat&para=lng,lat&as=18:30` | Caminhos a pé e de autocarro |
| GET | `/api/rede` | Linhas, paragens e traçados |
| GET | `/api/horarios` | O horário de tudo para duas semanas, para abrir paragens sem o servidor |
| GET | `/api/instalar/mapa` | O que a app guarda para abrir sem o servidor |
| GET | `/mapa/ruas/:z/:x/:y` | As ruas ao pormenor, um quadrado de cada vez |
| GET | `/mapa/monumentos` e `/mapa/monumentos/:id` | A lista dos monumentos e cada um já construído em 3D |
| GET | `/api/historia` | Os monumentos e as datas |
| GET | `/api/perto?lng=-8.61&lat=41.14` | A rua mais próxima de um ponto |
| GET | `/api/grupos/:grupo` | Os lugares de um grupo, como os museus ou as estátuas |
| GET | `/mapa/casas/:x/:y`, `/mapa/pontes` e `/mapa/relevo/:z/:x/:y` | Edifícios, pontes e relevo para o mapa |
| GET | `/api/rua/:id`, `/api/lugar/:id` e `/api/porta/:id` | A ficha e o desenho no mapa |

Posições e horários: [STCP e dados abertos do Porto](https://dadosabertos.cm-porto.pt). Horário da UNIR: [Q.Horas](https://qhoras.unirmobilidade.pt/), da Área Metropolitana do Porto. Horário do metro: [Metro do Porto](https://www.metrodoporto.pt/pages/337). Horário dos comboios: [CP](https://publico.cp.pt/gtfs/gtfs.zip). Tempo: [Aviation Weather Center](https://aviationweather.gov/data/metar/). Cores das fachadas: fotografias de [Diego Delso](https://commons.wikimedia.org/wiki/File:Cais_da_Ribeira,_Oporto,_Portugal,_2012-05-09,_DD_10.JPG) (CC BY-SA 3.0), [Jakub Hałun](https://commons.wikimedia.org/wiki/File:View_of_Porto_old_town_from_Cais_de_Gaia_with_Porto_Cathedral,_20250605_1614_9873.jpg) (CC BY 4.0) e outras da Wikimedia Commons. Dados do mapa © [contribuidores do OpenStreetMap](https://www.openstreetmap.org/copyright), licença ODbL. Fotografias da história: Wikimedia Commons, com o autor e a licença em cada ficha e em [`src/data/fotos.js`](src/data/fotos.js).
