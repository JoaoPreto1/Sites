const port = Number(process.env.PORT) || 3023;

export const env = {
  port,
  isProduction: process.env.NODE_ENV === 'production',
  siteUrl: (process.env.SITE_URL || `http://localhost:${port}`).replace(/\/$/, ''),
};
