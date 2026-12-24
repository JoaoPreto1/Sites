<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# Cadeira Vazia

**Quando alguém desmarca, a hora é oferecida a quem está à espera e cabe nela. Uma pessoa de cada vez, até alguém dizer que sim.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-0.188-c5371d?style=flat-square&logo=threedotjs&logoColor=white)
![Testes](https://img.shields.io/badge/testes-12_a_passar-1f8a4c?style=flat-square)

</div>

![Sete cadeiras de barbeiro em fila, com a das 11:30 vazia](docs/capa.jpg)

> Projeto fictício. O produto, os negócios, as pessoas e os preços são inventados. Não é enviado nenhum SMS: as mensagens aparecem no ecrã.

## O conceito

O dia de uma barbearia é uma fila de cadeiras, com uma pessoa em cada hora. Quando falta alguém, vê-se logo. Na página inicial carrega-se numa pessoa para lhe desmarcar a hora: ela levanta-se e sai, a lista de espera responde e outra pessoa entra e senta-se.

![Uma pessoa a caminho da cadeira que ficou livre](docs/entra.jpg)

Mais abaixo, os mesmos seis minutos contam-se de três lados: quem desmarca, a barbearia e quem fica com a hora.

![A conversa vista de três lados](docs/conversa.jpg)

## A vaga em cadeia

Quem aceita vir mais cedo deixa livre a hora que tinha. Essa hora também é oferecida, e a seguinte também. O buraco vai andando para a frente, até haver tempo de sobra para o preencher.

![A cadeia de horas na página inicial](docs/cadeia.jpg)

## Funcionalidades

**Quem visita o site**
- Desmarcar qualquer pessoa da fila e ver quem vem no lugar dela, com o rato, o dedo ou o teclado.
- Escolher uma hora livre e ver quem é avisado, por que ordem, e porque é que os outros não são. As respostas vêm das mesmas regras do sistema.

**Quem tem o negócio**
- **Agenda** do dia com uma coluna por cadeira. Desmarcar uma hora oferece-a logo.
- **A oferecer agora:** a mensagem enviada, o tempo que falta e os botões para responder por quem telefonou.
- **À espera:** a lista, com o serviço, os dias, a hora do dia e a antecedência de que cada pessoa precisa.
- **Cadeias:** quem saiu, quem entrou e até onde foi cada desmarcação.
- **Definições:** horário, minutos para responder, serviços e cadeiras.

**O cliente**
- Entra na lista de espera do negócio numa página própria, sem criar conta.
- Recebe um endereço só dele, com o tempo a contar e dois botões: aceitar ou ficar como está.

| Agenda | Cadeias |
| --- | --- |
| ![Agenda com três cadeiras e uma hora a ser oferecida](docs/agenda.jpg) | ![Histórico das cadeias](docs/cadeias.jpg) |

![Quatro ecrãs no telemóvel](docs/telemovel.jpg)

## Quem cabe numa hora

1. O serviço tem de caber no tempo livre, sem empurrar a pessoa seguinte.
2. A pessoa tem de poder naquele dia e naquela parte do dia.
3. Tem de ser avisada com a antecedência que pediu.
4. Se já tem hora marcada, só é avisada quando a vaga é mais cedo.
5. Entre quem cabe, vai primeiro quem espera há mais tempo.

Se um serviço mais curto ocupar só parte da hora, o que sobra também é oferecido quando ainda dá para alguém.

## Como é feito

- Node.js com Express 5 em ES Modules. As páginas saem do servidor e cada uma tem o seu módulo de JavaScript.
- As cadeiras e as pessoas são modeladas em código com three.js, sem modelos descarregados. As imagens paradas são feitas com os mesmos modelos, em `scripts/estudio.mjs`.
- Sessão com token curto e refresh token em cookie `httpOnly`, com rotação.
- `express-validator` em todas as entradas, `helmet` com CSP sem scripts na página, `express-rate-limit` e `compression`.
- Dados em memória, com datas calculadas a partir de hoje. Ao reiniciar o servidor, tudo volta ao início.
- Com movimento reduzido, as pessoas trocam de lugar sem animação. Sem WebGL, a história continua nas horas e na lista.
- Letra: Schibsted Grotesk.

## Lighthouse

Desempenho, acessibilidade, boas práticas e SEO. Lighthouse 13, medido a 24 dez 2026 com o servidor local. Primeiro aparece uma imagem das cadeiras e o 3D só arranca quando alguém mexe na página, por isso estes valores medem a abertura e não a animação.

| Página | Telemóvel | Computador |
| --- | :-: | :-: |
| Início | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Lista de espera | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Experimentar | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |

## Como pôr a correr

```bash
cd cadeira-vazia
npm install
npm start
```

Abre em <http://localhost:3024>. Os testes correm com `npm test`.

## Contas de teste

| Negócio | Email | Palavra-passe |
| --- | --- | --- |
| Barbearia do Duarte | `duarte@cadeira.exemplo` | `cadeira-demo-2026` |
| Clínica da Praça | `ines@cadeira.exemplo` | `cadeira-demo-2026` |

Em `/entrar` há botões que entram diretamente em cada uma.

## API

| Método | Endereço | O que faz |
| --- | --- | --- |
| POST | `/api/auth/registar` · `/login` · `/refresh` · `/logout` | Conta e sessão |
| GET | `/api/auth/me` | Quem tem a sessão aberta |
| POST | `/api/publico/lista/:slug` | Entrar na lista de espera de um negócio |
| POST | `/api/publico/vaga/:token` | O cliente aceita ou recusa a hora |
| GET, PATCH | `/api/negocio` | Horário, dias e tempo para responder |
| POST, DELETE | `/api/servicos` | Juntar e retirar serviços |
| POST | `/api/profissionais` | Juntar uma cadeira |
| GET | `/api/agenda?dia=` | O dia de cada cadeira e as horas a ser oferecidas |
| POST | `/api/marcacoes` | Marcar uma hora |
| POST | `/api/marcacoes/:id/desmarcar` | Desmarcar e oferecer a hora |
| POST | `/api/marcacoes/:id/antecipar` | A pessoa quer vir mais cedo |
| GET, POST, DELETE | `/api/espera` | A lista de espera |
| GET | `/api/cadeias` | O histórico das cadeias |
| POST | `/api/ofertas/:id/responder` | Registar a resposta de quem telefonou |

## O que ainda não faz

- Enviar SMS a sério.
- Ligar-se à agenda de outros programas.
- Guardar os dados numa base de dados.
