const isProduction = process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT) || 3022;
const siteUrl = (process.env.SITE_URL || `http://localhost:${port}`).replace(/\/$/, '');
if (isProduction && !siteUrl.startsWith('https://') && !/^http:\/\/localhost(:\d+)?$/.test(siteUrl)) {
  throw new Error('Em produção o SITE_URL tem de usar https://');
}

export const env = { isProduction, port, siteUrl };
