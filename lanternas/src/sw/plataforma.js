// Na app do telemóvel os dados vêm da memória do service worker (carregados por src/sw/carregador.js)
// e o progresso guarda-se no próprio telemóvel (IndexedDB).
const M = self.lanternas;

export const UA = {};
export const lerDados = (nome) => M.dados[nome];
export const lerPessoal = () => M.pessoal;
export const gravarPessoal = (estado) => M.gravar('progresso', estado);
export const lerCache = (nome) => M.caches[nome] ?? {};
export const gravarCache = (nome, dados) => M.gravar(nome, dados);
// a voz online é tratada pelo próprio service worker
export async function vozOnline() {
  throw new Error('sem voz');
}
