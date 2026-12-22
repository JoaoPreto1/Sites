import { api, clearSession, saveSession, storedUser } from './api.js';

export const currentUser = () => storedUser();
export const homeFor = (user) => (user?.role === 'direcao' ? '/direcao' : '/conta');

export async function login(dados) {
  const s = await api('/auth/login', { method: 'POST', body: dados });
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
  window.location.href = '/';
}

export const loginUrl = (next = window.location.pathname + window.location.search) => `/entrar?next=${encodeURIComponent(next)}`;

// Garante sessão com o perfil certo. Quem tem o outro perfil vai para a sua página.
export async function requireRole(role) {
  try {
    const { user } = await api('/auth/me', { auth: true });
    if (user.role === role) return user;
    window.location.replace(homeFor(user));
  } catch {
    clearSession();
    window.location.replace(loginUrl());
  }
  return null;
}

// Só aceita destinos dentro do próprio site
export function safeNext(fallback) {
  const next = new URLSearchParams(window.location.search).get('next');
  return next && /^\/(?![/\\])/.test(next) ? next : fallback;
}
