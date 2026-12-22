import { HORARIO, QUOTAS, SITE } from '../config/site.js';
import { absolute } from './head.js';

const DIAS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const clube = () => ({
  '@context': 'https://schema.org',
  '@type': 'SportsClub',
  name: SITE.name,
  description: SITE.description,
  url: absolute('/'),
  image: absolute('/img/og.png'),
  email: SITE.email,
  sport: 'Xadrez',
  address: { '@type': 'PostalAddress', streetAddress: 'Rua das Oito Colunas, 64', addressLocality: 'Braga', addressCountry: 'PT' },
  openingHoursSpecification: Object.entries(HORARIO).map(([d, [opens, closes]]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: `https://schema.org/${DIAS[d]}`, opens, closes })),
  makesOffer: Object.values(QUOTAS).map((q) => ({ '@type': 'Offer', name: `Quota ${q.nome}`, price: String(q.preco), priceCurrency: 'EUR' })),
});

export const website = () => ({ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: absolute('/'), inLanguage: 'pt-PT' });

export const torneio = (t) => ({
  '@context': 'https://schema.org',
  '@type': 'SportsEvent',
  name: `${t.nome}, ${SITE.name}`,
  sport: 'Xadrez',
  startDate: t.datas[0],
  url: absolute(`/torneio/${t.id}`),
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  location: { '@type': 'Place', name: SITE.name, address: SITE.morada },
  organizer: { '@type': 'SportsClub', name: SITE.name, url: absolute('/') },
});

export const cursos = (aulas) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: aulas.map((a, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Course', name: a.nome, description: a.texto, url: absolute(`/aulas#${a.id}`), provider: { '@type': 'SportsClub', name: SITE.name, url: absolute('/') } } })),
});

export const partida = (p) => ({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  name: p.titulo,
  description: p.resumo,
  url: absolute(`/partidas/${p.id}`),
  about: `${p.brancas} contra ${p.pretas}, ${p.local}, ${p.ano}`,
  inLanguage: 'pt-PT',
});

export const breadcrumbs = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Início', '/'], ...items].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(path) })),
});
