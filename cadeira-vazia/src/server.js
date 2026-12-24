import { app } from './app.js';
import { env } from './config/env.js';
import { expirarTudo } from './services/vagas.service.js';

app.listen(env.port, () => {
  console.log(`Cadeira Vazia a correr em ${env.siteUrl}`);
});

// De 10 em 10 segundos, as horas sem resposta passam para a pessoa seguinte
setInterval(() => expirarTudo().catch(console.error), 10_000);
