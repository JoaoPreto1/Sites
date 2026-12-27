// Vai já ver se há horários novos, sem esperar pela próxima volta do servidor.
import { atualizar, estado } from '../src/services/atualizar.service.js';
const novos = await atualizar(), dia = (d) => (d ? `${d.slice(6)}/${d.slice(4, 6)}/${d.slice(0, 4)}` : '?');
for (const [nome, e] of Object.entries(estado())) console.log(nome.padEnd(9), novos.includes(nome) ? 'novo' : 'igual', 'de', dia(e.desde), 'a', dia(e.ate), e.erro ? `| ${e.erro}` : '');
