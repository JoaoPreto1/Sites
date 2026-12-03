const isProduction = process.env.NODE_ENV === 'production';

function secret(name, devFallback) {
  const value = process.env[name];
  if (value) return value;
  if (isProduction) throw new Error(`Falta definir ${name} no .env`);
  return devFallback;
}

const port = Number(process.env.PORT) || 3017;
const siteUrl = (process.env.SITE_URL || `http://localhost:${port}`).replace(/\/$/, '');
// Em produção exige https, exceto para experimentar a versão de produção em localhost
if (isProduction && !siteUrl.startsWith('https://') && !/^http:\/\/localhost(:\d+)?$/.test(siteUrl)) throw new Error('Em produção o SITE_URL tem de usar https://');

export const env = {
  isProduction,
  isTest: process.env.NODE_ENV === 'test',
  port,
  siteUrl,
  jwt: {
    accessSecret: secret('JWT_ACCESS_SECRET', 'dev-access-secret-pulso'),
    refreshSecret: secret('JWT_REFRESH_SECRET', 'dev-refresh-secret-pulso'),
    accessExpires: '15m',
    refreshDays: 30,
  },
  // Atualiza a cópia dos exercícios a partir da wger.de quando tem mais de 7 dias (WGER_SYNC=false desliga)
  wgerSync: process.env.WGER_SYNC !== 'false' && process.env.NODE_ENV !== 'test',
  // Só para testar a versão de produção localmente sem proxy HTTPS
  forceHttps: isProduction && process.env.FORCE_HTTPS !== 'false',
};
