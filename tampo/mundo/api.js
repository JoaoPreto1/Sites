// Pedidos públicos feitos de dentro do mundo
export async function api(caminho, { method = 'GET', body } = {}) {
  let r;
  try { r = await fetch(`/api${caminho}`, { method, headers: body && { 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) }); } catch { throw new Error('Sem ligação. Tenta outra vez.'); }
  const d = r.status === 204 ? null : await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(d.error ?? 'Algo correu mal. Tenta outra vez.'), { detalhes: d.details });
  return d;
}
