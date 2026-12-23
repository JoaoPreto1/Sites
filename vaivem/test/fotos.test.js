import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { historia } from '../src/data/historia.js';
import { fotos } from '../src/data/fotos.js';
import { fichaNaLingua } from '../src/views/pagina.js';

test('cada monumento tem fotografia, com autor, licença e página de origem', () => {
  for (const h of historia) {
    const f = fotos[h.id];
    assert.ok(f, h.id);
    for (const w of [480, 900]) assert.ok(existsSync(new URL(`../public/img/historia/${h.id}-${w}.webp`, import.meta.url)), `${h.id}-${w}`);
    assert.match(f.pagina, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    assert.ok(f.licenca === 'Domínio público' || (f.autor && /^CC BY(-SA)? \d/.test(f.licenca) && f.sobre.startsWith('https://creativecommons.org/')), h.id);
    const html = fichaNaLingua({ ...h, classe: 'historia' }, false);
    assert.ok(html.includes(f.licenca) && html.includes(f.autor || 'autor desconhecido'), h.id);
  }
});
