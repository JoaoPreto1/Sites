// Versão mínima do express-validator para a app do telemóvel: os pedidos vêm só das páginas da própria app,
// por isso aqui apenas se fazem as conversões (toInt, toBoolean, trim) que as rotas esperam.

function cadeia(local, campo) {
  const passos = [];
  const mw = (req, res, next) => {
    const alvo = req[local];
    if (alvo && typeof alvo === 'object' && campo in alvo) {
      let v = alvo[campo];
      for (const p of passos) v = p(v);
      alvo[campo] = v;
      ((req.validados ??= {})[local] ??= {})[campo] = v;
    }
    next();
  };
  const conversoes = {
    toInt: (v) => Number.parseInt(v, 10),
    toBoolean: (v) => v === true || v === 'true' || v === '1',
    trim: (v) => (typeof v === 'string' ? v.trim() : v),
  };
  const proxy = new Proxy(mw, {
    get(alvo, k) {
      if (typeof k === 'symbol' || k === 'call' || k === 'apply' || k === 'bind') return Reflect.get(alvo, k);
      return () => {
        if (conversoes[k]) passos.push(conversoes[k]);
        return proxy;
      };
    },
  });
  return proxy;
}

export const body = (campo) => cadeia('body', campo);
export const param = (campo) => cadeia('params', campo);
export const query = (campo) => cadeia('query', campo);
export const validationResult = () => ({ isEmpty: () => true, array: () => [] });
export const matchedData = (req, { locations = ['query', 'body', 'params'] } = {}) => Object.assign({}, ...locations.map((l) => req.validados?.[l] ?? {}));
