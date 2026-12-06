<div align="center">

<img src="public/favicon.svg" alt="Rotação" width="72">

# Rotação

**Loja de discos e salas de ensaio em Lisboa, com um gira-discos 3D onde se folheia o caixote e se ouve antes de levar.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-d63aff?style=flat-square&logo=jsonwebtokens&logoColor=white)
![express-validator](https://img.shields.io/badge/Validação-express--validator-000000?style=flat-square&logo=express&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-r187-000000?style=flat-square&logo=threedotjs&logoColor=white)
![Web Audio](https://img.shields.io/badge/Web_Audio-API-ff5a1f?style=flat-square)
![Lighthouse](https://img.shields.io/badge/Lighthouse-95%2B%20·%20100%20·%20100%20·%20100-0cce6b?style=flat-square&logo=lighthouse&logoColor=white)

[Funcionalidades](#-funcionalidades) · [Gira-discos 3D](#-o-gira-discos-3d) · [Capturas](#-capturas) · [Tecnologias](#-tecnologias) · [Lighthouse](#-seo-e-desempenho) · [Correr](#-como-pôr-a-correr) · [API](#-api)

</div>

<br>

![Página inicial da Rotação, com o Kind of Blue a tocar](docs/capa.jpg)

## 💿 Sobre o projeto

Uma loja inventada de vinil no Intendente, com três salas de ensaio no piso de baixo. O site faz o que se faz numa loja de discos: escavar caixotes, pôr um disco no prato e ouvir antes de levar.

Os discos são álbuns conhecidos (Miles Davis, Amália, Marvin Gaye, José Afonso e mais 24), com a capa e a pré-escuta oficial de 30 segundos do iTunes. Quem compra um disco fica com ele na sua discoteca.

Os dados ficam em memória: 28 discos, 3 salas, encomendas e contas de exemplo.

## 🎨 O design

- Capas com o vinil a espreitar e preços escritos à mão em autocolantes fluorescentes.
- Estado do disco em linguagem de loja ("VG — estala aqui e ali, faz parte").
- As salas marcam-se numa mesa de mistura: cada canal é uma sala e as horas acendem como LEDs.
- A lista de procura é uma parede de cortiça e o rodapé é a contracapa de um disco.
- Archivo, JetBrains Mono e Permanent Marker.

## ✨ Funcionalidades

**Quem visita**
- Gira-discos 3D com caixote para folhear e pré-escuta de cada faixa.
- Mini leitor que segue pela página.
- Caixotes com filtros, página de cada disco com os lados A a D.
- Salas com as horas livres, parede da procura e pedido de avaliação de coleções.

**Cliente**
- Saco com envio ou levantamento na loja.
- A minha discoteca, com os discos comprados.
- Marcar e cancelar salas até 24 horas antes.
- Pendurar discos na parede da procura.

**Loja**
- Resumo do dia: salas, encomendas e stock.
- Estado das encomendas, preços, stock e destaques.
- Marcações, discos encontrados (guardados 48 h) e avaliações.

## 🎛️ O gira-discos 3D

- Caixote, gira-discos e prateleira feitos só com geometria do three.js. As texturas (madeira, sulcos do vinil, separadores) são desenhadas num `<canvas>`.
- Ao escolher um disco, a capa vai para a prateleira, o vinil pousa no prato e o braço baixa. A agulha avança com a música.
- Um só leitor de Web Audio para a página toda. A luz do prato reage aos graves e o botão de 45 rotações acelera o som.
- Folheia-se com o rato, o dedo ou as setas; Enter toca e espaço pausa.
- three.js só com as peças usadas (138 KB com gzip). No computador carrega ao primeiro gesto, no telemóvel com um botão. Pára fora do ecrã e respeita `prefers-reduced-motion`.
- `/#tocar=kind-of-blue` abre a página com esse disco no prato.

> [!NOTE]
> As faixas completas não estão no repositório, porque têm direitos de autor. Cada faixa tem um campo `full` e a rota `/api/discos/:id/faixas/:n/completa` só o devolve a quem comprou o disco. Sem ficheiros, a discoteca toca as pré-escutas.

## 📸 Capturas

| Os caixotes | Vista em lista |
|---|---|
| ![Os caixotes](docs/discos.jpg) | ![Lista](docs/lista.jpg) |
| **Um disco** | **Salas de ensaio** |
| ![Disco](docs/disco.jpg) | ![Salas](docs/salas.jpg) |
| **Procura-se** | **Compramos discos** |
| ![Procura](docs/procura.jpg) | ![Compramos](docs/compramos.jpg) |
| **Saco** | **Entrar** |
| ![Saco](docs/saco.jpg) | ![Entrar](docs/entrar.jpg) |
| **A minha discoteca** | **Painel da loja** |
| ![Conta](docs/conta.jpg) | ![Painel](docs/painel.jpg) |

<details>
<summary><strong>Página inicial completa</strong></summary>

![Página inicial](docs/inicio.jpg)

</details>

### 📱 No telemóvel

Todas as páginas são responsivas (testadas de 360 px a 1920 px). No telemóvel o caixote fica à frente e o gira-discos atrás, em diagonal.

<p align="center">
  <img src="docs/telemovel.jpg" alt="Página inicial no telemóvel" width="240">
  &nbsp;
  <img src="docs/telemovel-3d.jpg" alt="Gira-discos 3D no telemóvel, com o Back to Black a tocar" width="240">
  &nbsp;
  <img src="docs/menu-telemovel.jpg" alt="Menu no telemóvel" width="240">
</p>

## 🧰 Tecnologias

- Node.js 22+ e Express 5, páginas geradas no servidor.
- JWT com refresh token e bcryptjs.
- helmet com CSP, express-rate-limit, cors, compression.
- express-validator com mensagens em português.
- three.js e Web Audio API.
- iTunes Search API para as capas e pré-escutas (`npm run catalogo`).
- HTML, CSS e JavaScript sem build.

## 📈 SEO e desempenho

Lighthouse 12 (telemóvel com 4G lenta simulada / computador):

| Página | Desempenho | Acessibilidade | Boas práticas | SEO |
|---|:---:|:---:|:---:|:---:|
| Início | 97 / 96 | 100 | 100 | 100 |
| Discos | 97 | 100 | 100 | 100 |
| Um disco | 95 | 100 | 100 | 100 |
| Salas | 98 | 100 | 100 | 100 |
| Procura | 98 | 100 | 100 | 100 |
| Compramos | 98 | 100 | 100 | 100 |

- Título, descrição, `canonical`, Open Graph e Twitter Card em cada página; cada disco partilha a capa.
- JSON-LD: `MusicStore`, `Product` com `MusicAlbum`, `Service`, `FAQPage` e `BreadcrumbList`.
- `sitemap.xml` a partir do catálogo e `robots.txt`.
- Até o 3D carregar, aparece um desenho do gira-discos em CSS.
- Os filtros funcionam também sem JavaScript.
- Contraste AA, teclado (também no gira-discos) e `prefers-reduced-motion`.

## 🚀 Como pôr a correr

```bash
cd rotacao
npm install
cp .env.example .env
npm run dev
```

Abrir <http://localhost:3000>. Em produção, `npm start`. `npm run catalogo` volta a buscar as capas ao iTunes e `npm run vendor` gera o three.js reduzido.

Todas as contas usam a palavra-passe `rotacao1`:

| Email | Perfil | Para ver |
|---|---|---|
| `cliente@rotacao.pt` | Cliente | Discoteca com quatro discos, encomendas e procura |
| `musico@rotacao.pt` | Cliente com banda | Marcações nas salas |
| `staff@rotacao.pt` | Loja | Painel |
| `admin@rotacao.pt` | Loja | Painel |

Os dados voltam ao início quando o servidor reinicia.

## 🔌 API

Todas as rotas começam por `/api`. As marcadas com 🔒 precisam do cabeçalho `Authorization: Bearer <accessToken>`.

<details>
<summary><strong>Autenticação</strong></summary>

| Método | Rota | Descrição |
|---|---|---|
| POST | `/auth/register` | Criar conta |
| POST | `/auth/login` | Entrar |
| POST | `/auth/refresh` | Novo access token a partir do cookie de refresh |
| POST | `/auth/logout` | Terminar sessão |
| GET / PATCH | `/auth/me` 🔒 | Ver e editar dados, banda e morada |
| PATCH | `/auth/me/password` 🔒 | Mudar a palavra-passe |

</details>

<details>
<summary><strong>Discos</strong></summary>

| Método | Rota | Descrição |
|---|---|---|
| GET | `/discos?caixote&estado&ate&q&ordem` | Lista de discos com filtros |
| GET | `/discos/catalogo` | Caixotes e estados, com contagens |
| GET | `/discos/:id` | Detalhe, lados e discos do mesmo caixote |
| GET | `/discoteca` 🔒 | Os discos que já comprei |
| GET | `/discos/:id/faixas/:n/completa` 🔒 | Endereço da faixa completa (só para quem tem o disco) |

</details>

<details>
<summary><strong>Encomendas</strong></summary>

| Método | Rota | Descrição |
|---|---|---|
| POST | `/encomendas/orcamento` | Calcular o saco (preços, stock e envio) |
| POST | `/encomendas` 🔒 | Encomendar (verifica stock e desconta-o) |
| GET | `/encomendas` 🔒 | As minhas encomendas |

</details>

<details>
<summary><strong>Salas, procura e compras</strong></summary>

| Método | Rota | Descrição |
|---|---|---|
| GET | `/salas?data` | Salas com o estado de cada hora do dia |
| POST | `/salas/reservas` 🔒 | Marcar (sem sobreposições, até 6 h seguidas) |
| GET | `/salas/reservas` 🔒 | As minhas marcações |
| DELETE | `/salas/reservas/:id` 🔒 | Cancelar até 24 h antes |
| GET | `/procura` | Parede da procura (só o primeiro nome) |
| GET | `/procura/minha` 🔒 | Os meus discos na parede |
| POST | `/procura` 🔒 | Pendurar um disco |
| DELETE | `/procura/:id` 🔒 | Tirar da parede |
| POST | `/compramos` | Pedido de avaliação de uma coleção |
| POST | `/newsletter` | Subscrever as novas entradas |

</details>

<details>
<summary><strong>Painel</strong> (perfis <code>staff</code> e <code>admin</code>)</summary>

| Método | Rota | Descrição |
|---|---|---|
| GET | `/admin/resumo` 🔒 | Encomendas por preparar, salas de hoje, stock a acabar |
| GET | `/admin/encomendas` 🔒 | Encomendas com cliente |
| PATCH | `/admin/encomendas/:id` 🔒 | Mudar o estado (cancelar devolve o stock) |
| GET | `/admin/discos` 🔒 | Discos com stock |
| PATCH | `/admin/discos/:id` 🔒 | Preço, stock e destaque |
| GET | `/admin/salas?data` 🔒 | Marcações de um dia |
| DELETE | `/admin/salas/reservas/:id` 🔒 | Cancelar uma marcação |
| GET | `/admin/procura` 🔒 | Parede completa e discos em stock |
| PATCH | `/admin/procura/:id` 🔒 | Marcar como encontrado (guarda 48 h) ou fechar |
| GET | `/admin/avaliacoes` 🔒 | Pedidos de avaliação |
| PATCH | `/admin/avaliacoes/:id` 🔒 | Estado e data da avaliação |

</details>

Os erros de validação respondem com `400` e a lista de campos:

```json
{
  "error": "Há campos por corrigir",
  "details": [{ "field": "hours", "message": "Entre 1 e 6 horas seguidas" }]
}
```
