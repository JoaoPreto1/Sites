import { app } from './app.js';
import { env } from './config/env.js';
import { SITE } from './config/site.js';

app.listen(env.port, () => {
  console.log(`${SITE.nome} a correr em ${env.siteUrl}`);
});
