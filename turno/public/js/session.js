import { api, clearSession, saveSession, storedUser } from './api.js';

export const currentUser = () => storedUser();
export const homeFor = (user) => (user?.role === 'gerente' ? '/escala' : '/semana');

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
  window.location.href = '/entrar';
}

export const loginUrl = (next = window.location.pathname + window.location.search) => `/entrar?next=${encodeURIComponent(next)}`;

// Garante sessão com o perfil certo; quem tem o outro perfil vai para a sua página
export async function requireRole(role) {
  try {
    const { user } = await api('/auth/me', { auth: true });
    if (user.role !== role) {
      window.location.replace(homeFor(user));
      return null;
    }
    return user;
  } catch {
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
