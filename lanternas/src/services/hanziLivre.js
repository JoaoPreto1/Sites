// O HanziWriter só aceita os traços pela ordem certa e na direção certa.
// Aqui muda-se o quiz para aceitar qualquer ordem, qualquer direção e vários
// traços feitos de seguida sem levantar o dedo. Cada troca é verificada: se a
// biblioteca mudar e um pedaço não for encontrado, o servidor não arranca.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ficheiro = fileURLToPath(new URL('../../node_modules/hanzi-writer/dist/hanzi-writer.js', import.meta.url));

const trocas = [
  // Ao começar: os traços antes do início contam como feitos.
  [
    `      this._mistakesOnStroke = 0;
      this._totalMistakes = 0;
      return this._renderState.run(startQuiz(`,
    `      this._mistakesOnStroke = 0;
      this._totalMistakes = 0;
      this._feitos = new Set(Array.from({ length: this._currentStrokeIndex }, (_, i) => i));
      return this._renderState.run(startQuiz(`,
  ],
  // Antes de comparar com o traço "seguinte", procura entre todos os que faltam.
  [
    `      const currentStroke = this._getCurrentStroke();

      const {
        isMatch,
        meta
      } = strokeMatches(`,
    `      const currentStroke = this._getCurrentStroke();
      const livre = this._casarLivre();

      if (livre) {
        this._aceitarLivre(livre);
        this._userStroke = undefined;
        return;
      }

      const {
        isMatch,
        meta
      } = strokeMatches(`,
  ],
  // Traços que faltam contados pelo que já está feito, não pela posição.
  [
    `strokesRemaining: this._character.strokes.length - this._currentStrokeIndex - (isCorrect ? 1 : 0),`,
    `strokesRemaining: this._character.strokes.length - (this._feitos ? this._feitos.size : this._currentStrokeIndex) - (isCorrect ? 1 : 0),`,
  ],
  // nextStroke passa a marcar o traço atual e a saltar para o primeiro que falta.
  [
    `      let animation = showStroke('main', this._currentStrokeIndex, strokeFadeDuration);
      this._mistakesOnStroke = 0;
      this._currentStrokeIndex += 1;
      const isComplete = this._currentStrokeIndex === strokes.length;
`,
    `      return this._marcarFeitos([this._currentStrokeIndex]);
    }

    _marcarFeitos(lista) {
      const {
        strokes,
        symbol
      } = this._character;
      const {
        onComplete,
        highlightOnComplete,
        strokeFadeDuration,
        highlightCompleteColor,
        highlightColor,
        strokeHighlightDuration
      } = this._options;
      if (!this._feitos) this._feitos = new Set();
      let animation = [];

      for (const i of lista) {
        if (!this._feitos.has(i)) {
          this._feitos.add(i);
          animation = animation.concat(showStroke('main', i, strokeFadeDuration));
        }
      }

      this._mistakesOnStroke = 0;
      const falta = strokes.findIndex((_, i) => !this._feitos.has(i));
      const isComplete = falta === -1;
      this._currentStrokeIndex = isComplete ? strokes.length : falta;
`,
  ],
  // Os dois métodos novos, antes de _handleSuccess.
  [
    `    _handleSuccess(meta) {`,
    `    _casarLivre() {
      const pontos = stripDuplicates(this._userStroke.points);
      if (pontos.length < 2) return null;
      if (!this._feitos) this._feitos = new Set();
      const restantes = this._character.strokes.filter((_, i) => !this._feitos.has(i));
      const opcoes = {
        isOutlineVisible: this._renderState.state.character.outline.opacity > 0,
        leniency: this._options.leniency,
        averageDistanceThreshold: this._options.averageDistanceThreshold,
        checkBackwards: false
      };
      let melhor = null;

      // 1) Um traço só, em qualquer ordem e em qualquer direção.
      for (const traco of restantes) {
        const direito = getMatchData(pontos, traco, opcoes);
        const aoContrario = direito.isMatch ? null : getMatchData([...pontos].reverse(), traco, opcoes);

        if ((direito.isMatch || aoContrario.isMatch) && (!melhor || direito.avgDist < melhor.dist)) {
          melhor = {
            lista: [traco.strokeNum],
            dist: direito.avgDist,
            meta: {
              isStrokeBackwards: !direito.isMatch
            }
          };
        }
      }

      if (melhor || restantes.length < 2) return melhor;

      // 2) Vários traços feitos de seguida sem levantar o dedo.
      const raio = 115 * (this._options.leniency || 1);

      const aoSegmento = (p, a, b) => {
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const l2 = dx * dx + dy * dy;
        const t = l2 ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / l2)) : 0;
        return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
      };

      const aLinha = (p, linha) => {
        if (linha.length === 1) return distance(p, linha[0]);
        let min = Infinity;

        for (let i = 1; i < linha.length; i++) min = Math.min(min, aoSegmento(p, linha[i - 1], linha[i]));

        return min;
      };

      const amostrar = (linha) => {
        const saida = [linha[0]];

        for (let i = 1; i < linha.length; i++) {
          const a = linha[i - 1];
          const b = linha[i];
          const passos = Math.max(1, Math.ceil(distance(a, b) / 40));

          for (let k = 1; k <= passos; k++) saida.push({
            x: a.x + (b.x - a.x) * k / passos,
            y: a.y + (b.y - a.y) * k / passos
          });
        }

        return saida;
      };

      const cobertos = restantes.filter((traco) => amostrar(traco.points).every((q) => aLinha(q, pontos) <= raio));
      if (cobertos.length < 2) return null;
      const amostra = amostrar(pontos);
      const fora = amostra.filter((p) => cobertos.every((traco) => aLinha(p, traco.points) > raio)).length / amostra.length;
      const comprimento = cobertos.reduce((soma, traco) => soma + traco.getLength(), 0);
      if (fora > 0.35 || length(pontos) > 1.6 * comprimento + 300) return null;
      return {
        lista: cobertos.map((traco) => traco.strokeNum),
        meta: {
          isStrokeBackwards: false
        }
      };
    }

    _aceitarLivre({
      lista,
      meta
    }) {
      const dados = this._getStrokeData({
        isCorrect: true,
        meta
      });

      dados.strokeNum = lista[0];
      dados.strokesRemaining = this._character.strokes.length - this._feitos.size - lista.length;
      dados.strokesDone = lista.length;
      const {
        onCorrectStroke
      } = this._options;
      onCorrectStroke === null || onCorrectStroke === void 0 ? void 0 : onCorrectStroke(dados);

      this._marcarFeitos(lista);
    }

    _handleSuccess(meta) {`,
  ],
];

let codigo = null;

export function hanziLivre() {
  if (codigo) return codigo;
  let texto = readFileSync(ficheiro, 'utf8');
  for (const [antes, depois] of trocas) {
    if (texto.split(antes).length !== 2) throw new Error(`hanzi-writer: não encontrei o pedaço a trocar: ${antes.slice(0, 60)}`);
    texto = texto.replace(antes, () => depois);
  }
  codigo = texto;
  return codigo;
}
