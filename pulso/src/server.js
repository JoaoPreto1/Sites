import { app } from './app.js';
import { env } from './config/env.js';

app.listen(env.port, () => {
  console.log(`Pulso a correr em ${env.siteUrl}`);
});
