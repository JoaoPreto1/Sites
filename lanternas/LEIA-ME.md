# Lanternas · aprender chinês

Site pessoal para aprender mandarim em português de Portugal.

## Pôr a correr

```powershell
npm install
npm run dev     # http://localhost:3020
```

Os dados já vêm prontos em `dados/gerados`. Para os gerar de novo (`npm run dados`), é preciso pôr primeiro os ficheiros originais em `dados/brutos` (não estão no repositório).

O progresso fica em `dados/pessoal/progresso.json`. Para recomeçar do zero, apaga esse ficheiro.

## No telemóvel (Android, por cabo)

1. No telemóvel: Definições > Acerca do telefone > toca 7 vezes em "Número de compilação".
2. Definições > Sistema > Opções de programador > liga "Depuração USB".
3. Com o `npm run dev` a correr, liga o cabo, aceita "Permitir depuração USB" e corre:

```powershell
npm run telemovel
```

O telemóvel passa a ver o `localhost:3020` do computador e o Chrome abre a página **App sem computador** (`/app`):

4. Toca em **Preparar a app**. O telemóvel guarda os dados (lições, dicionário, traços de mais de 3 mil caracteres, letra chinesa, uns 35 MB) e uma cópia do progresso do computador.
5. Instala: menu do Chrome (três pontos) > "Instalar app".
6. Desliga o cabo. A app funciona sozinha, com o progresso guardado no telemóvel.

Sem internet funciona tudo, menos traduzir palavras novas, frases novas do Tatoeba, a voz de reserva e o microfone. Com o cabo ligado e `npm run telemovel`, a mesma página passa o progresso **telemóvel → computador** ou **computador → telemóvel** e atualiza os dados. Também dá para guardar o progresso num ficheiro e repô-lo depois.

Como funciona: o `public/sw.js` (gerado por `npm run app`, que corre sozinho antes do `npm run dev`) leva lá dentro as mesmas rotas do servidor. Depois de preparada, a app no telemóvel responde a tudo sem o computador. As peças próprias do telemóvel estão em `src/sw/`.

## O que tem

- **Aula de hoje** (`/hoje`): um plano guiado que começa sempre pela matéria do dia anterior (palavras com som e um teste curto; se a nota foi fraca, sugere refazer a lição antes de avançar), depois rever, lição nova, escrever à mão e teste do dia, com a **meta diária** (Leve, Normal, Intenso ou Pessoal), frase e provérbio do dia e um calendário das últimas 12 semanas.
- **Testes** (`/testes`): teste rápido, treino de ouvido, teste de nível (HSK 1 a 6, pára quando custa), simulados do HSK, teste de cada ano e o histórico das notas. Teclas 1 a 4 para responder.
- **Revisão** (`/revisao`): cartões ou escolha múltipla, previsão dos próximos 7 dias e as palavras por caixa.

- **Níveis**: Primária (4 anos escritos à mão: sons, tons, contar com a mão, traços, peças, frases), 2.º ciclo (HSK 1–2), 3.º ciclo (HSK 3–5), Secundário (HSK 6 e 7-9) e Universidade (resto do HSK 7-9). Lições de 12 palavras.
- **Cada lição**: aprender → ouvir → traçar (corrige cada traço) → falar (microfone) → ler frases reais → teste. Com 60% ou mais, a lição fica feita e as palavras entram na revisão.
- **Pinyin e tons**: tabela completa com som, os 4 tons, ditado de tons, espelho de voz (curva da tua voz) e sons difíceis.
- **Escrever**: qualquer carácter, com ordem dos traços, peças, origem e palavras.
- **Dicionário**: 125 mil entradas; procura em chinês, pinyin, português ou inglês; frases reais do Tatoeba.
- **Frases, gramática, sotaques, radicais e revisão espaçada** (caixas de 1, 2, 4, 8… dias).

## Dados e serviços usados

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

As respostas das APIs ficam guardadas em `dados/cache/` para não pedir duas vezes.

## Notas

- Voz e microfone funcionam melhor no **Edge** ou no **Chrome**. O reconhecimento de voz precisa de internet.
- Algumas frases do Tatoeba estão em português do Brasil.
- As traduções automáticas dos significados podem ter erros; o inglês original aparece sempre ao lado.
