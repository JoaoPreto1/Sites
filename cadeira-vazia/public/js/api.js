const TOKEN_KEY = 'cadeira.token';
const USER_KEY = 'cadeira.user';

const storage = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      value === null ? localStorage.removeItem(key) : localStorage.setItem(key, value);
    } catch {}
  },
};

export class ApiError extends Error {
  constructor(message, status, details = []) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export function saveSession({ accessToken, user }) {
  storage.set(TOKEN_KEY, accessToken);
  storage.set(USER_KEY, JSON.stringify(user));
}

export function updateStoredUser(user) {
  storage.set(USER_KEY, JSON.stringify(user));
}

export function clearSession() {
  storage.set(TOKEN_KEY, null);
  storage.set(USER_KEY, null);
}

export function storedUser() {
  try {
    return JSON.parse(storage.get(USER_KEY));
  } catch {
    return null;
  }
}

let refreshing = null;

// Vários pedidos podem falhar ao mesmo tempo com o token expirado:
// todos esperam pelo mesmo refresh em vez de fazerem um cada.
function refreshSession() {
  if (!navigator.onLine) return Promise.resolve(false);
  refreshing ??= fetch('/api/auth/refresh', { method: 'POST', credentials: 'same-origin' })
    .then(async (res) => {
      if (!res.ok) throw new Error('refresh falhou');
      saveSession(await res.json());
      return true;
    })
    .catch(() => {
      clearSession();
      return false;
    })
    .finally(() => {
      refreshing = null;
    });

  return refreshing;
}

async function send(path, { method, body, auth }) {
  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  const token = storage.get(TOKEN_KEY);
  if (auth && token) headers.Authorization = `Bearer ${token}`;

  try {
    return await fetch(`/api${path}`, {
      method,
      headers,
      credentials: 'same-origin',
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    // Sem rede: quem chama decide se usa a cópia guardada
    throw new ApiError('Sem ligação à internet', 0);
  }
}

// Descarrega um ficheiro de um endpoint com sessão (o link direto não leva o token)
export async function download(path, nome) {
  let res = await send(path, { method: 'GET', auth: true });
  if (res.status === 401 && (await refreshSession())) res = await send(path, { method: 'GET', auth: true });
  if (!res.ok) throw new ApiError((await res.json().catch(() => ({}))).error ?? 'Não foi possível descarregar', res.status);
  const url = URL.createObjectURL(await res.blob());
  const a = Object.assign(document.createElement('a'), { href: url, download: nome });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

// O token curto dura 15 minutos: se já não há ou está a acabar, renova antes de pedir
// (evita um 401 escusado a cada visita)
function tokenValido() {
  const t = storage.get(TOKEN_KEY);
  if (!t) return false;
  try {
    const { exp } = JSON.parse(atob(t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return exp * 1000 > Date.now() + 20_000;
  } catch {
    return false;
  }
}

export async function api(path, { method = 'GET', body, auth = false } = {}) {
  if (auth && !tokenValido()) await refreshSession();
  let res = await send(path, { method, body, auth });

  if (res.status === 401 && auth && (await refreshSession())) {
    res = await send(path, { method, body, auth });
  }

  if (res.status === 204) return null;

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(data.error ?? 'Algo correu mal. Tente outra vez.', res.status, data.details);
  return data;
}
