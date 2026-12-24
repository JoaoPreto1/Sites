import { PRECO, SITE } from '../config/site.js';
import { absolute } from './head.js';

export const softwareApp = () => ({
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: SITE.name,
  url: absolute('/'),
  description: SITE.description,
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Lista de espera para negócios com hora marcada',
  operatingSystem: 'Navegador no computador, tablet e telemóvel',
  inLanguage: 'pt-PT',
  offers: { '@type': 'Offer', price: String(PRECO), priceCurrency: 'EUR', priceSpecification: { '@type': 'UnitPriceSpecification', price: String(PRECO), priceCurrency: 'EUR', unitText: 'por cadeira, por mês' } },
  featureList: ['Oferta automática das horas desmarcadas', 'Uma pessoa de cada vez, por ordem de chegada', 'Vaga em cadeia', 'Agenda do dia por profissional', 'Lista de espera pública para cada negócio'],
});
export const website = () => ({ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: absolute('/'), inLanguage: 'pt-PT' });
export const breadcrumbs = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Início', '/'], ...items].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(path) })),
});
export const faq = (pares) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: pares.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
