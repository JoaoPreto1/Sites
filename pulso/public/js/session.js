import { api, clearSession, saveSession, storedUser } from './api.js';
import { limparCopias } from './store.js';

export const currentUser = () => storedUser();

export const homeFor = (user) => (user?.role === 'equipa' ? '/painel' : '/hoje');

export async function login(credentials) {
  const session = await api('/auth/login', { method: 'POST', body: credentials });
  saveSession(session);
  return session.user;
}

export async function register(dados) {
  const session = await api('/auth/registar', { method: 'POST', body: dados });
  saveSession(session);
  return session.user;
}

export async function logout() {
  await api('/auth/logout', { method: 'POST' }).catch(() => {});
  clearSession();
  await limparCopias();
  window.location.href = '/entrar';
}

export const loginUrl = (next = window.location.pathname + window.location.hash) => `/entrar?next=${encodeURIComponent(next)}`;

// Garante sessão com o perfil certo. Sem rede, confia no utilizador guardado para abrir a cópia local.
export async function requireRole(role) {
  try {
    const { user } = await api('/auth/me', { auth: true });
    const ok = [role].flat();
    if (!ok.includes(user.role)) {
      window.location.replace(homeFor(user));
      return null;
    }
    return user;
  } catch (err) {
    const guardado = storedUser();
    if (err.status === 0 && [role].flat().includes(guardado?.role)) return guardado;
    clearSession();
    window.location.replace(loginUrl());
    return null;
  }
}

// Só aceita destinos dentro do próprio site
export function safeNext(fallback) {
  const next = new URLSearchParams(window.location.search).get('next');
  return next && next.startsWith('/') && !next.startsWith('//') ? next : fallback;
}
