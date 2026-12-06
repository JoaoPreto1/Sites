<div align="center">

<img src="public/favicon.svg" alt="" width="72">

# Amparo

**Doações entre pessoas em Portugal: quem precisa pede ajuda para uma conta concreta e quem pode paga uma parte.**

![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-d63aff?style=flat-square&logo=jsonwebtokens&logoColor=white)
![express-validator](https://img.shields.io/badge/Validação-express--validator-000000?style=flat-square&logo=express&logoColor=white)
![Multer](https://img.shields.io/badge/Provas-multer-1d6b4f?style=flat-square)
![Lighthouse](https://img.shields.io/badge/Lighthouse-99%20·%20100%20·%20100%20·%20100-0cce6b?style=flat-square&logo=lighthouse&logoColor=white)
![Demonstração](https://img.shields.io/badge/pagamentos-simulados-a3261b?style=flat-square)

[Funcionalidades](#-funcionalidades) · [Privacidade](#-privacidade-e-segurança) · [Antes do lançamento](#-antes-do-lançamento) · [Design](#-o-design) · [Capturas](#-capturas) · [Tecnologias](#-tecnologias) · [Correr](#-como-pôr-a-correr) · [API](#-api)

</div>

<br>

![Página inicial: a conta desta semana, com cada pedido como uma linha e o que ainda falta pagar](docs/capa.jpg)

## 🧾 Sobre o projeto

Os pedidos são para despesas do dia a dia: renda, luz, água, comida, saúde, transportes ou escola. Não há contas separadas de quem pede e de quem doa: qualquer conta pode fazer as duas coisas. A gestão tem um login à parte.

**É uma demonstração.** Pessoas, pedidos e montantes são fictícios. Não há prestador de pagamentos: o passo de pagar diz *"Isto não é um pagamento"*, não pede cartão e regista a doação como simulada. Os dados ficam em memória.

## ✨ Funcionalidades

**Quem pede ajuda**
- Cria um pedido com motivo, montante, prazo e categoria, e escolhe o que fica visível.
- Recebe um aviso se escrever um telefone, email, IBAN, NIF ou morada.
- Junta provas (foto ou PDF) que ficam privadas e sem metadados.
- Responde a pedidos de informação, partilha uma prova só com uma pessoa ou recusa.
- Descarrega os seus dados ou pede para apagar a conta.

**Quem doa**
- Lista de pedidos como um extrato, com filtros por despesa e distrito.
- Antes de confirmar vê o montante, as comissões e as condições. Pode pagar a comissão para o pedido receber o valor inteiro.
- Anónimo por defeito, com comprovativo de cada doação.
- Pergunta dentro da plataforma, sem trocar contactos, e pode denunciar um pedido.

**Dono e equipa**
- Login em `/gestao`, fora do menu e do sitemap. O dono cria credenciais com permissões para cada pessoa.
- Moderação com três verificações antes de aprovar. Abrir uma prova fica registado.
- Denúncias, entregas de dinheiro, custos da plataforma, pedidos de eliminação e registo de ações.

**Manter a plataforma e transparência.** Há um fundo só para os custos do site, separado do dinheiro dos pedidos. O exemplo tem uma meta de 40 € por mês e mostra quantos meses estão cobertos. A página de transparência mostra totais sem identificar ninguém.

## 🔒 Privacidade e segurança

- Um pedido só chega ao público por `publicView`, que deixa passar apenas os campos escolhidos.
- Para criar conta só se pede nome, email e palavra-passe.
- As provas ficam fora da pasta pública, com o tipo verificado pelos primeiros bytes e os metadados (GPS incluído) retirados.
- Telefones, emails, IBAN e moradas são retirados das mensagens.
- A gestão tem outro segredo JWT, sessão de 30 minutos e bloqueio depois de 5 tentativas falhadas.
- bcrypt, refresh token `httpOnly` `SameSite=Strict` com rotação, helmet com CSP, HSTS e limites de tentativas.
- Provas apagadas 90 dias depois de o pedido fechar e mensagens ao fim de 365 dias (proposta).

## 📋 Antes do lançamento

O site não inventa garantias legais nem fiscais. O que não está decidido aparece como **por definir**:

| Ponto | Estado |
| --- | --- |
| Quem gere os fundos e o enquadramento legal | Por definir |
| Prestador de pagamentos autorizado em Portugal | Por definir (só existe o `demo`) |
| Como o dinheiro chega à despesa | Por definir |
| Comissões reais | Exemplo (1,4 % + 0,25 €) |
| Reembolsos e reclamações | Por definir |
| Enquadramento fiscal | Por definir |
| Responsável pelos dados e prazos | Por definir |
| Termos e privacidade revistos por um jurista | Por definir |
| Verificação de identidade | Não existe; os pedidos são moderados |
| Revisão de segurança | Por definir |

O dono marca cada ponto na gestão. O servidor não arranca com um prestador diferente de `demo` enquanto houver pontos por definir.

## 🧭 O design

O site é um talão. A página inicial é a conta desta semana: cada pedido é uma linha com o que falta e o total vem no fim.

- Papel com bordas em zigue-zague, totais em letra mono e um código de barras.
- Post-its e carimbos ("Exemplo fictício", "Simulação") explicam a página.
- Sem fotografias de pessoas, por respeito a quem pede. As despesas têm ícones a duas cores.
- Atkinson Hyperlegible no texto, pensada para quem vê mal, e Bricolage Grotesque nos títulos.
- No telemóvel, a página de um pedido tem uma barra fixa com o que falta e o botão para doar.

## 📸 Capturas

<table>
  <tr>
    <td width="50%"><img src="docs/pedidos.jpg" alt="Lista de pedidos"><br><sub><b>Pedidos</b> · o extrato com filtros, pedido, recebido e falta</sub></td>
    <td width="50%"><img src="docs/pedido.jpg" alt="Página de um pedido"><br><sub><b>Um pedido</b> · a folha com o motivo e as provas verificadas, e a caixa para doar</sub></td>
  </tr>
  <tr>
    <td><img src="docs/doar.jpg" alt="Resumo da doação"><br><sub><b>Doar</b> · montante, destino, comissões e condições antes de confirmar</sub></td>
    <td><img src="docs/manter.jpg" alt="Manter a plataforma"><br><sub><b>Manter a plataforma</b> · a fatura de 40 €/mês e os meses cobertos</sub></td>
  </tr>
  <tr>
    <td><img src="docs/conta.jpg" alt="A minha conta"><br><sub><b>A minha conta</b> · pedidos, provas privadas e autorização de imagem</sub></td>
    <td><img src="docs/mensagens.jpg" alt="Mensagens"><br><sub><b>Pedidos de informação</b> · responder, partilhar uma prova ou recusar</sub></td>
  </tr>
  <tr>
    <td><img src="docs/novo-pedido.jpg" alt="Novo pedido"><br><sub><b>Novo pedido</b> · aviso quando o texto tem um telefone</sub></td>
    <td><img src="docs/gestao.jpg" alt="Moderação"><br><sub><b>Moderação</b> · a moderadora só vê as funções que lhe foram dadas</sub></td>
  </tr>
  <tr>
    <td><img src="docs/gestao-equipa.jpg" alt="Equipa"><br><sub><b>Equipa</b> · credenciais individuais e permissões</sub></td>
    <td><img src="docs/gestao-lancamento.jpg" alt="Lançamento"><br><sub><b>Lançamento</b> · comissões, custos e o que falta decidir</sub></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/transparencia.jpg" alt="Transparência"><br><sub><b>Transparência</b> · totais agregados e lista do lançamento</sub></td>
  </tr>
</table>

<p align="center"><img src="docs/telemovel.jpg" alt="Página inicial no telemóvel" width="300"> <img src="docs/telemovel-pedido.jpg" alt="Um pedido no telemóvel com a barra para doar" width="300"></p>

## 🛠️ Tecnologias

| | |
| --- | --- |
| **Servidor** | Node.js 22+ e Express 5, páginas públicas geradas no servidor |
| **Sessão** | JWT com audiências separadas para contas (`conta`) e equipa (`gestao`), refresh token rodado numa cookie `httpOnly` |
| **Validação** | express-validator em todas as entradas, com o erro junto a cada campo |
| **Ficheiros** | multer em memória, tipo pelos primeiros bytes, metadados retirados à mão (sem bibliotecas de imagem) |
| **Segurança** | helmet (CSP, HSTS), express-rate-limit, bcryptjs |
| **Pagamentos** | Interface de prestador (`createCheckout`) com um prestador `demo` que só simula |
| **Browser** | JavaScript em módulos ES, um por página, sem frameworks |
| **Dados** | Repositórios em memória com a interface de uma base de dados (`findAll`, `findById`, `create`, `update`, `remove`) |

## 🚀 SEO e desempenho

| Página (telemóvel) | Desempenho | Acessibilidade | Boas práticas | SEO |
| --- | :-: | :-: | :-: | :-: |
| Início | 99 | 100 | 100 | 100 |
| Pedidos | 99 | 100 | 100 | 100 |
| Um pedido | 99 | 100 | 100 | 100 |
| Manter a plataforma | 99 | 100 | 100 | 100 |
| Transparência | 99 | 100 | 100 | 100 |
| Como funciona | 99 | 100 | 100 | 100 |
| Privacidade | 99 | 100 | 100 | 100 |

Título, descrição, canonical, Open Graph, JSON-LD (`WebSite`, `Organization`, `FAQPage`, `BreadcrumbList`, `WebPage`), `robots.txt` e `sitemap.xml`. Conta, doação e gestão levam `noindex`.

## ▶️ Como pôr a correr

```bash
npm install
cp .env.example .env
npm run dev
```

Abre em `http://localhost:3009`. Contas fictícias para experimentar:

| Perfil | Email | Palavra-passe |
| --- | --- | --- |
| Pede ajuda (renda) e tem uma conversa | `ana@exemplo.pt` | `amparo2026` |
| Já doou e perguntou | `rui@exemplo.pt` | `amparo2026` |
| Tem um pedido de informação por responder | `joao@exemplo.pt` | `amparo2026` |
| Gestão · dono | `dono@exemplo.pt` em `/gestao` | `amparo-dono-2026` |
| Gestão · moderação | `moderacao@amparo.exemplo` | `amparo-equipa-2026` |
| Gestão · contas | `contas@amparo.exemplo` | `amparo-equipa-2026` |

Em produção o dono vem de `OWNER_EMAIL` e `OWNER_PASSWORD` no `.env`, o `SITE_URL` tem de ser `https://` e todos os segredos são obrigatórios.

## 🔌 API

| Método | Rota | Quem | O que faz |
| --- | --- | --- | --- |
| `GET` | `/api/anuncios` · `/anuncios/:slug` | todos | Pedidos públicos (só os campos escolhidos) |
| `GET` | `/api/anuncios/:slug/provas/:id` | todos | Imagem autorizada e aprovada |
| `POST` | `/api/anuncios/:id/denuncias` | todos | Denunciar |
| `POST` | `/api/anuncios/:id/pedidos-info` | conta | Pedir mais informação |
| `POST` | `/api/doacoes/orcamento` · `/api/doacoes` | todos · conta | Resumo com comissões e início da doação |
| `GET` `POST` | `/api/pagamentos/:tipo/:id` · `/simular` | conta | Comprovativo e simulação (só em modo demo) |
| `GET` `POST` | `/api/plataforma` · `/plataforma/contribuicoes` | todos · conta | Fundo da plataforma |
| `GET` | `/api/transparencia` | todos | Totais agregados |
| `POST` | `/api/auth/register` · `login` · `refresh` · `logout` | todos | Sessão |
| `GET` `PATCH` | `/api/auth/me` · `/me/password` | conta | Dados da conta |
| `GET` `POST` `PUT` | `/api/conta/resumo` · `/anuncios` · `/anuncios/:id` | conta | Os meus pedidos |
| `POST` `PATCH` `DELETE` | `/api/conta/anuncios/:id/provas` · `/provas/:id` | conta | Provas privadas |
| `GET` `POST` | `/api/conta/conversas/:id` · `/mensagens` · `/partilhar` · `/recusar` · `/fechar` | conta | Conversas |
| `GET` `POST` | `/api/conta/dados` · `/dados/eliminacao` | conta | Exportar e pedir eliminação |
| `POST` | `/api/gestao/entrar` | equipa | Sessão da gestão |
| `GET` `POST` | `/api/gestao/anuncios` · `/:id/decisao` | moderar | Moderação |
| `GET` `PATCH` | `/api/gestao/documentos/:id` | documentos · moderar | Ver (registado) e rever provas |
| `GET` `POST` | `/api/gestao/denuncias` · `/:id/resolver` | denuncias | Denúncias |
| `GET` `POST` | `/api/gestao/doacoes` · `/entregas` | fundos | Doações e entregas |
| `GET` `POST` | `/api/gestao/plataforma` · `/despesas` | plataforma | Custos |
| `GET` `POST` | `/api/gestao/pedidos-dados` · `/:id/concluir` | utilizadores | Eliminação de dados |
| `GET` | `/api/gestao/registos` | registos | Registo de ações |
| `GET` `POST` `PATCH` | `/api/gestao/equipa` · `/lancamento` | dono | Credenciais, permissões, comissões, custos e lista do lançamento |
