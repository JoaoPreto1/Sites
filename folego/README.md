<div align="center">

# Fôlego

**Estúdio de yoga e respiração em Cascais (fictício), com uma luz que respira no fundo de todas as páginas.**

![Só frontend](https://img.shields.io/badge/versão-só_frontend-7a4bc0?style=flat-square)
![WebGL](https://img.shields.io/badge/WebGL-shader_próprio-990000?style=flat-square&logo=webgl&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-módulos-f7df1e?style=flat-square&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Lighthouse](https://img.shields.io/badge/Lighthouse-99_a_100-0cce6b?style=flat-square&logo=lighthouse&logoColor=white)

<br>

<img src="docs/capa.jpg" alt="Página inicial do Fôlego com a palavra inspira dentro de um anel sobre luz violeta" width="100%">

</div>

<br>

> [!NOTE]
> Esta versão é só a parte visual, sem servidor de dados nem contas. O estúdio, as professoras, a morada e os retiros são inventados. Uma marcação fica guardada só no browser de quem a faz.

## 🌬️ O conceito

O fundo é uma luz líquida feita com um shader de WebGL próprio, que respira num ciclo de oito segundos. Na página inicial, a palavra troca entre **inspira** e **expira** a esse ritmo.

- Cada página tem a sua cor de luz: violeta, azul, noite, âmbar e rosa.
- Sem fotografias de pessoas: as professoras são luzes com as iniciais.
- Cada aula mostra-se pela linha do seu ritmo: plana, em ondas ou com picos.
- Letra: Fraunces itálico e Manrope.

## ✨ O que tem

| Página | O que faz |
|---|---|
| **Início** | A luz a respirar, as próximas aulas, os tipos de aula, as professoras e o próximo retiro |
| **Horário** | Aulas dos próximos sete dias, com filtro, lugares livres e lista de espera |
| **Respirar connosco** | Exercício guiado com quatro ritmos (caixa, coerência, calma e 4-7-8) que comanda a luz do ecrã |
| **Retiros** | Três retiros com o programa de cada dia e os lugares livres |
| **Marcar** | Primeira aula, com uma confirmação que diz que o pedido não foi enviado a ninguém |
| **404** | "Perdeste o fôlego." |

## 📸 Capturas

| | |
|:---:|:---:|
| <img src="docs/aulas-tipos.jpg" alt="Seis tipos de aula com a linha do ritmo"> | <img src="docs/aulas.jpg" alt="Horário com filtros e lugares livres"> |
| **Aulas pelo ritmo** | **Horário da semana** |
| <img src="docs/respirar.jpg" alt="Exercício de respiração em curso"> | <img src="docs/retiros.jpg" alt="Lista de retiros com programa e preço"> |
| **Respirar connosco** | **Retiros** |
| <img src="docs/marcar.jpg" alt="Confirmação da marcação da primeira aula"> | |
| **Marcação confirmada** | |

<div align="center">
<img src="docs/telemovel.jpg" alt="Página inicial no telemóvel" width="30%">&nbsp;&nbsp;
<img src="docs/telemovel-respirar.jpg" alt="Exercício de respiração no telemóvel" width="30%">&nbsp;&nbsp;
<img src="docs/telemovel-aulas.jpg" alt="Horário no telemóvel" width="30%">
</div>

## ⚡ Desempenho e acessibilidade

O shader corre a metade da resolução e a 30 imagens por segundo, só arranca depois de a página estar pronta e pára com o separador escondido. Até lá vê-se um gradiente com as mesmas cores. Com movimento reduzido, a luz fica parada.

Lighthouse 12, com o servidor local:

| Página | Telemóvel | Computador |
|---|:---:|:---:|
| Início | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Horário | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Respirar | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Retiros | 100 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |
| Marcar | 99 · 100 · 100 · 100 | 100 · 100 · 100 · 100 |

*Desempenho · Acessibilidade · Boas práticas · SEO*

## 🔎 SEO

Título e descrição próprios, canonical, Open Graph, JSON-LD (`HealthClub`, `FAQPage`, `HowTo`, `BreadcrumbList`), `robots.txt` e `sitemap.xml`. O domínio `folego.pt` é só um exemplo.

## 🛠️ Tecnologias

- HTML escrito à mão, um CSS só e módulos ES por página.
- Luz em WebGL 1 com ruído fractal (`luz.js`).
- Fontes locais com `font-display: optional`.
- `servidor.mjs` em Node 22 sem dependências: endereços limpos, gzip e CSP sem scripts inline.

## ▶️ Pôr a correr

```bash
cd folego
npm start
```

Abre <http://localhost:3010>. Não há nada para instalar, nem contas de teste ou API. As marcações ficam no `localStorage` (`folego.pedidos`).
