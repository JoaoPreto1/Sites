const isProduction = process.env.NODE_ENV === 'production';

function secret(name, devFallback) {
  const value = process.env[name];
  if (value) return value;
  if (isProduction) throw new Error(`Falta definir ${name} no .env`);
  return devFallback;
}

const port = Number(process.env.PORT) || 3024;
const siteUrl = (process.env.SITE_URL || `http://localhost:${port}`).replace(/\/$/, '');
// Em produção exige https, exceto para experimentar a versão de produção em localhost
if (isProduction && !siteUrl.startsWith('https://') && !/^http:\/\/localhost(:\d+)?$/.test(siteUrl)) throw new Error('Em produção o SITE_URL tem de usar https://');

export const env = {
  isProduction,
  isTest: process.env.NODE_ENV === 'test',
  port,
  siteUrl,
  jwt: {
    accessSecret: secret('JWT_ACCESS_SECRET', 'dev-access-secret-cadeira'),
    refreshSecret: secret('JWT_REFRESH_SECRET', 'dev-refresh-secret-cadeira'),
    accessExpires: '15m',
    refreshDays: 30,
  },
  // Só para testar a versão de produção localmente sem proxy HTTPS
  forceHttps: isProduction && process.env.FORCE_HTTPS !== 'false',
};
