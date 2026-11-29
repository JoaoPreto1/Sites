import { app } from './app.js';
import { env } from './config/env.js';
import { fotografarHistorico, simularVotos } from './services/duelos.service.js';

app.listen(env.port, () => {
  console.log(`Duelos a correr em ${env.siteUrl}${env.demo ? ' (modo de demonstração)' : ''}`);
});

// Na demonstração chegam votos novos sozinhos, para se ver os tubos a mexer
if (env.demo && process.env.SIMULAR !== 'false') simularVotos();

// Um ponto no gráfico de cada duelo aberto de 15 em 15 minutos
setInterval(() => fotografarHistorico().catch(() => {}), 15 * 60 * 1000).unref();
