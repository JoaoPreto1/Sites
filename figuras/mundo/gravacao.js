// O que passa de um nível para o outro: até onde chegaste e as memórias que encontraste
const CHAVE = 'figuras.jogo';
export const GRAVACOES = { 1: 'figuras.cap1.v3', 2: 'figuras.n2.v1', 3: 'figuras.n3.v1' };
export const MEMORIAS_PRECISAS = 6;
const ler = () => { try { return { nivel: 1, feitos: [], memorias: [], ...JSON.parse(localStorage.getItem(CHAVE)) }; } catch { return { nivel: 1, feitos: [], memorias: [] }; } };
const escrever = (j) => { try { localStorage.setItem(CHAVE, JSON.stringify(j)); } catch { /* sem espaço ou modo privado */ } };
export const memorias = () => ler().memorias;
export const guardarMemorias = (l) => { const j = ler(); j.memorias = [...new Set([...j.memorias, ...l])]; escrever(j); };
export const abrirNivel = (n) => { const j = ler(); j.nivel = n; j.feitos = [...new Set([...j.feitos, n - 1])]; escrever(j); };
export const entrarNivel = (n) => { const j = ler(); j.nivel = n; escrever(j); };
