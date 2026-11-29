const isProduction = process.env.NODE_ENV === 'production';

function secret(name, devFallback) {
  const value = process.env[name];
  if (value) return value;
  if (isProduction) throw new Error(`Falta definir ${name} no .env`);
  return devFallback;
}

const port = Number(process.env.PORT) || 3015;
const siteUrl = (process.env.SITE_URL || `http://localhost:${port}`).replace(/\/$/, '');
if (isProduction && !siteUrl.startsWith('https://')) throw new Error('Em produção o SITE_URL tem de usar https://');

export const env = {
  isProduction,
  port,
  siteUrl,
  jwt: {
    accessSecret: secret('JWT_ACCESS_SECRET', 'dev-access-secret-duelos'),
    refreshSecret: secret('JWT_REFRESH_SECRET', 'dev-refresh-secret-duelos'),
    accessExpires: '15m',
    refreshDays: 7,
  },
  // Modo de demonstração: os duelos começam com votos fictícios, aparecem votos novos sozinhos
  // e o site mostra uma faixa a avisar. Num lançamento a sério põe-se DEMO=false e tudo começa a zero.
  demo: process.env.DEMO !== 'false',
  // Pagamentos: só existe o modo de teste. Para cobrar a sério é preciso ligar um prestador de pagamentos.
  pagamentos: 'teste',
  forceHttps: isProduction && process.env.FORCE_HTTPS !== 'false',
};
