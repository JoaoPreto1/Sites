// Os favoritos ficam só neste browser.
const CHAVE = 'vaivem:favoritos';
const ler = () => { try { const l = JSON.parse(localStorage.getItem(CHAVE)); return Array.isArray(l) ? l.filter((f) => f?.sitio && f.nome) : []; } catch { return []; } };
let lista = ler();
const ouvintes = [];
const gravar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(lista)); } catch { /* sem espaço ou bloqueado: vale até fechar a página */ } ouvintes.forEach((f) => f(lista)); };
addEventListener('storage', (e) => { if (e.key === CHAVE) { lista = ler(); ouvintes.forEach((f) => f(lista)); } });
export const favoritos = {
  todos: () => lista,
  tem: (sitio) => lista.some((f) => f.sitio === sitio),
  trocar(f) { const ha = this.tem(f.sitio); lista = ha ? lista.filter((x) => x.sitio !== f.sitio) : [...lista, f]; gravar(); return !ha; },
  mudou(f) { ouvintes.push(f); },
};
