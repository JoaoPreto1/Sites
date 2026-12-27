import cluster from 'node:cluster';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

// Um processo toma conta dos horários e outro serve o site. Quando há um horário novo, arranca um
// site novo ao lado e só depois fecha o antigo: ninguém dá pela troca.
if (cluster.isPrimary) {
  const { NOMES, ficheiroDe } = await import('./data/horarios.js');
  const { atualizar } = await import('./services/atualizar.service.js');
  const emUso = () => NOMES.map((n) => ficheiroDe(n)).map((f) => `${f} ${fs.statSync(f).mtimeMs}`).join();
  let usado = emUso(), aSair = false, atual = cluster.fork(), quedas = 0;
  const trocar = () => { const novo = cluster.fork(), velho = atual; atual = novo; novo.once('listening', () => velho.isConnected() && velho.send('sair')); };
  cluster.on('exit', (w, codigo) => {
    if (aSair || w !== atual) return;
    // Se cair logo ao arrancar várias vezes seguidas, o problema não passa com insistência
    if (++quedas > 5) process.exit(codigo || 1);
    setTimeout(() => (atual = cluster.fork()), 500 * quedas);
  });
  cluster.on('listening', () => setTimeout(() => (quedas = 0), 60_000).unref());
  const conferir = () => { const agora = emUso(); if (agora !== usado) { usado = agora; console.log('horários novos em uso'); trocar(); } };
  const ver = () => atualizar().then((l) => { if (l.length) console.log('horários recebidos:', l.join(', ')); conferir(); }).catch((e) => console.error('horários:', e.message));
  if (process.env.HORARIOS !== 'nao') { setTimeout(ver, 60_000); setInterval(ver, 6 * 3600_000); }
  // Um horário guardado com antecedência entra no dia em que começa
  setInterval(conferir, 60_000);
  for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => { aSair = true; for (const w of Object.values(cluster.workers)) w.send('sair'); setTimeout(() => process.exit(0), 1500); });
} else {
  const { app } = await import('./app.js');
  const { env } = await import('./config/env.js');
  const { abrir, gravar } = await import('./services/atrasos.service.js');
  const { frotaAgora } = await import('./services/frota.service.js');
  app.listen(env.port, () => console.log(`Vaivém a correr em ${env.siteUrl}`));

  // Uma leitura por minuto, mesmo sem ninguém a ver, para a tabela das linhas mais atrasadas
  const pasta = fileURLToPath(new URL('../guardado', import.meta.url));
  fs.mkdirSync(pasta, { recursive: true });
  abrir(`${pasta}/atrasos.json`);
  setInterval(() => frotaAgora().then(gravar).catch((e) => console.error('atrasos:', e.message)), 60_000);
  process.on('message', (m) => { if (m === 'sair') { gravar(); process.exit(0); } });
  for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => {});
}
