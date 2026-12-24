import { env } from '../config/env.js';
import { SITE } from '../config/site.js';
import { esc } from '../views/html.js';

export const absolute = (path = '/') => (/^https?:/.test(path) ? path : `${env.siteUrl}${path}`);
const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

export function renderHead({ title, description, path = '/', type = 'website', image = '/img/partilha.jpg', noindex = false, schema = [] }) {
  const full = title ? `${title} · ${SITE.nome}` : `${SITE.nome} · ${SITE.frase}`;
  const url = absolute(path);
  const img = absolute(image);
  return [
    `<title>${esc(full)}</title>`,
    `<meta name="description" content="${esc(description)}">`,
    `<meta name="robots" content="${noindex ? 'noindex, nofollow' : 'index, follow'}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:site_name" content="${SITE.nome}">`,
    '<meta property="og:locale" content="pt_PT">',
    `<meta property="og:type" content="${type}">`,
    `<meta property="og:title" content="${esc(full)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${img}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    ...schema.filter(Boolean).map(jsonLd),
  ].join('\n  ');
}
