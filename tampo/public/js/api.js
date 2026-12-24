const chave = `${document.documentElement.dataset.sitio}.sessao`;

const ler = () => { try { return JSON.parse(localStorage.getItem(chave)); } catch { return null; } };
const guardar = (s) => { try { if (s) localStorage.setItem(chave, JSON.stringify(s)); else localStorage.removeItem(chave); } catch { /* sem armazenamento */ } };

export const utilizador = () => ler()?.user ?? null;
export class ErroApi extends Error {
  constructor(mensagem, estado, detalhes = []) { super(mensagem); this.estado = estado; this.detalhes = detalhes; }
}

// Se vários pedidos falharem ao mesmo tempo, esperam todos pela mesma renovação
let aRenovar = null;
const renovar = () => (aRenovar ??= fetch('/api/auth/refresh', { method: 'POST' })
  .then(async (r) => { if (!r.ok) throw new Error('sem sessão'); guardar(await r.json()); return true; })
  .catch(() => { guardar(null); return false; })
  .finally(() => { aRenovar = null; }));

function valido() {
  try { return JSON.parse(atob(ler().accessToken.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).exp * 1000 > Date.now() + 20_000; } catch { return false; }
}
const enviar = (caminho, { method, body }) => fetch(`/api${caminho}`, {
  method,
  headers: { ...(body && { 'Content-Type': 'application/json' }), ...(ler() && { Authorization: `Bearer ${ler().accessToken}` }) },
  body: body && JSON.stringify(body),
});

export async function api(caminho, { method = 'GET', body, sessao = false } = {}) {
  if (sessao && !valido()) await renovar();
  let r;
  try {
    r = await enviar(caminho, { method, body });
    if (r.status === 401 && sessao && (await renovar())) r = await enviar(caminho, { method, body });
  } catch { throw new ErroApi('Sem ligação. Tenta outra vez.', 0); }
  if (r.status === 204) return null;
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new ErroApi(d.error ?? 'Algo correu mal. Tenta outra vez.', r.status, d.details);
  return d;
}
export async function abrirSessao(caminho, body) { const s = await api(caminho, { method: 'POST', body }); guardar(s); return s.user; }
export async function sair() { await api('/auth/logout', { method: 'POST' }).catch(() => {}); guardar(null); location.href = '/entrar'; }

// Páginas com conta: sem sessão, volta a entrar
export async function pedir(caminho, op = {}) {
  try { return await api(caminho, { ...op, sessao: true }); } catch (e) {
    if (e.estado === 401) { guardar(null); location.replace(`/entrar?next=${encodeURIComponent(location.pathname)}`); return new Promise(() => {}); }
    throw e;
  }
}
export const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const quando = (iso) => new Intl.DateTimeFormat('pt-PT', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(iso));

// Liga um formulário: mostra os erros junto de cada campo
export function formulario(f, aoEnviar) {
  const inicio = Date.now();
  const erro = f.querySelector('[data-erro]');
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    erro.textContent = '';
    for (const c of f.querySelectorAll('[aria-invalid]')) c.removeAttribute('aria-invalid');
    const b = f.querySelector('[type=submit]');
    b.disabled = true;
    try { await aoEnviar({ ...Object.fromEntries(new FormData(f)), startedAt: inicio }); } catch (x) {
      erro.textContent = x.detalhes?.[0]?.message ?? x.message;
      const campo = x.detalhes?.[0] && f.elements[x.detalhes[0].field];
      if (campo) { campo.setAttribute('aria-invalid', 'true'); campo.focus(); }
    } finally { b.disabled = false; }
  });
}
