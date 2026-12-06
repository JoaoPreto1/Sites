// Uma versão mínima do Router do Express, para as mesmas rotas correrem dentro da app do telemóvel.
// Só tem o que src/api.js e src/paginas.js usam.

function padrao(caminho) {
  const nomes = [];
  const re = new RegExp(`^${caminho.replace(/:(\w+)/g, (_, n) => (nomes.push(n), '([^/]+)'))}/?$`);
  return (p) => {
    const m = p.match(re);
    return m && Object.fromEntries(nomes.map((n, i) => [n, decodeURIComponent(m[i + 1])]));
  };
}

class Resposta {
  constructor(acabar) {
    this.codigo = 200;
    this.cabecalhos = {};
    this.acabar = acabar;
  }
  status(n) {
    this.codigo = n;
    return this;
  }
  set(k, v) {
    if (typeof k === 'object') Object.assign(this.cabecalhos, k);
    else this.cabecalhos[k] = v;
    return this;
  }
  type(t) {
    this.cabecalhos['Content-Type'] = t === 'html' ? 'text/html; charset=utf-8' : t;
    return this;
  }
  json(obj) {
    this.cabecalhos['Content-Type'] = 'application/json; charset=utf-8';
    return this.send(JSON.stringify(obj));
  }
  send(corpo) {
    this.acabar(new Response(corpo, { status: this.codigo, headers: this.cabecalhos }));
    return this;
  }
  end() {
    this.acabar(new Response(null, { status: this.codigo, headers: this.cabecalhos }));
    return this;
  }
}

export function Router() {
  const rotas = [];
  const juntar = (metodo, caminho, fns) => rotas.push({ metodo, combina: caminho ? padrao(caminho) : () => ({}), fns: fns.flat(Infinity) });
  const r = {
    get: (c, ...f) => juntar('GET', c, f),
    post: (c, ...f) => juntar('POST', c, f),
    put: (c, ...f) => juntar('PUT', c, f),
    use: (...f) => juntar(null, null, typeof f[0] === 'string' ? f.slice(1) : f),
    // Devolve uma Response, ou null se nenhuma rota servir
    async tratar(req) {
      for (const rota of rotas) {
        if (rota.metodo && rota.metodo !== req.method) continue;
        const params = rota.combina(req.path);
        if (!params) continue;
        const pedido = { ...req, params };
        let resposta = null;
        const pronta = new Promise((ok) => {
          const res = new Resposta(ok);
          let i = 0;
          const seguinte = async (erro) => {
            if (erro) return res.status(500).json({ erro: 'Algo correu mal' });
            const fn = rota.fns[i++];
            if (!fn) return ok(null);
            try {
              await fn(pedido, res, seguinte);
            } catch (err) {
              console.error(err);
              res.status(500).json({ erro: 'Algo correu mal' });
            }
          };
          seguinte();
        });
        resposta = await pronta;
        if (resposta) return resposta;
      }
      return null;
    },
  };
  return r;
}

export default { Router };
