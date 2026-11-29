export class HttpError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

const feminine = new Set(['Hora dupla', 'Conta', 'Página', 'Compra', 'Sugestão', 'Mensagem']);
// (Criador, Levantamento, Duelo e Argumento são masculinos)

export const notFound = (what = 'Recurso') => new HttpError(404, `${what} não ${feminine.has(what) ? 'encontrada' : 'encontrado'}`);
