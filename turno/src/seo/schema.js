import { PLANOS, SITE } from '../config/site.js';
import { absolute } from './head.js';

export const softwareApp = () => ({
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: SITE.name,
  url: absolute('/'),
  description: SITE.description,
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Escalas de trabalho para restauração',
  operatingSystem: 'Navegador no computador, tablet e telemóvel',
  inLanguage: 'pt-PT',
  offers: Object.values(PLANOS).map((p) => ({
    '@type': 'Offer',
    name: p.nome,
    price: String(p.preco),
    priceCurrency: 'EUR',
    priceSpecification: { '@type': 'UnitPriceSpecification', price: String(p.preco), priceCurrency: 'EUR', unitText: 'por pessoa da equipa, por mês' },
  })),
  featureList: ['Escala semanal por equipa', 'Trocas de turno com 11 horas de descanso confirmadas', 'Custo da semana antes de publicar', 'Marcação de entrada e saída', 'Horas noturnas e exportação para o processamento'],
});

export const website = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE.name,
  url: absolute('/'),
  inLanguage: 'pt-PT',
});

export const breadcrumbs = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Início', '/'], ...items].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(path) })),
});

export const faq = (pares) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: pares.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});
