import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { app } from './app.js';
import { env } from './config/env.js';
import { abrir, gravar } from './services/atrasos.service.js';
import { frotaAgora } from './services/frota.service.js';

app.listen(env.port, () => console.log(`Vaivém a correr em ${env.siteUrl}`));

// Uma leitura por minuto, mesmo sem ninguém a ver, para a tabela das linhas mais atrasadas
const pasta = fileURLToPath(new URL('../guardado', import.meta.url));
fs.mkdirSync(pasta, { recursive: true });
abrir(`${pasta}/atrasos.json`);
setInterval(() => frotaAgora().then(gravar).catch((e) => console.error('atrasos:', e.message)), 60_000);
for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => { gravar(); process.exit(0); });
