import { api, clearSession, saveSession, storedUser } from './api.js';

export const currentUser = () => storedUser();
export async function login(credentials) {
  const s = await api('/auth/login', { method: 'POST', body: credentials });
  saveSession(s);
  return s.user;
}
export async function register(dados) {
  const s = await api('/auth/registar', { method: 'POST', body: dados });
  saveSession(s);
  return s.user;
}
export async function logout() {
  await api('/auth/logout', { method: 'POST' }).catch(() => {});
  clearSession();
  window.location.href = '/entrar';
}
// Pedido do painel: sem sessão válida, volta à página de entrar
export async function pedir(path, opcoes = {}) {
  try {
    return await api(path, { ...opcoes, auth: true });
  } catch (err) {
    if (err.status === 401) {
      clearSession();
      window.location.replace(`/entrar?next=${encodeURIComponent(window.location.pathname + window.location.search)}`);
      return new Promise(() => {});
    }
    throw err;
  }
}
// Só aceita destinos dentro do próprio site
export function safeNext(fallback) {
  const next = new URLSearchParams(window.location.search).get('next');
  return next && next.startsWith('/') && !/^\/[/\\]/.test(next) ? next : fallback;
}
