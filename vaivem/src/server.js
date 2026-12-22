import { app } from './app.js';
import { env } from './config/env.js';

app.listen(env.port, () => console.log(`Vaivém a correr em ${env.siteUrl}`));
