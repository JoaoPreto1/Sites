import { app } from './app.js';
import { env } from './config/env.js';
import { simularVotos } from './services/duelos.service.js';

app.listen(env.port, () => {
  console.log(`Duelos a correr em ${env.siteUrl}${env.demo ? ' (modo de demonstração)' : ''}`);
});

// Na demonstração chegam votos novos sozinhos, para se ver os tubos a mexer
if (env.demo && process.env.SIMULAR !== 'false') simularVotos();
