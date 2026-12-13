import { app } from './app.js';
import { env } from './config/env.js';

app.listen(env.port, () => {
  console.log(`Turno a correr em ${env.siteUrl}`);
});
