import { SITE } from '../config/site.js';
import { absolute } from './head.js';

export const webApp = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: SITE.name,
  url: absolute('/'),
  description: SITE.description,
  applicationCategory: 'HealthApplication',
  applicationSubCategory: 'Treino em casa',
  operatingSystem: 'Qualquer navegador moderno (instalável como app)',
  inLanguage: 'pt-PT',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
  featureList: ['Planos à medida do material e das limitações', 'Diário de treino com esforço sentido', 'Progresso por semana e por exercício', 'Calendário .ics com alarmes', 'Funciona sem rede depois de instalado'],
});

export const website = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE.name,
  url: absolute('/'),
  inLanguage: 'pt-PT',
  potentialAction: { '@type': 'SearchAction', target: `${absolute('/exercicios')}?q={q}`, 'query-input': 'required name=q' },
});

export const breadcrumbs = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Início', '/'], ...items].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(path) })),
});

export const itemList = (itens) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: itens.map((e, i) => ({ '@type': 'ListItem', position: i + 1, url: absolute(`/exercicios/${e.id}`), name: e.nome })),
});

// Um exercício como instruções passo a passo
export const howTo = (e, nome) => ({
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: nome,
  inLanguage: e.stepsLang === 'pt' ? 'pt' : 'en',
  ...(e.images[0] && { image: absolute(`/img/wger/${e.images[0].id}-640.webp`) }),
  step: e.steps.map((text, i) => ({ '@type': 'HowToStep', position: i + 1, text })),
  supply: [],
  license: e.license.url,
  isBasedOn: e.url,
});

export const faq = (pares) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: pares.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});
