import { FABRICS, GARMENTS, HOURS, SITE, TAILORS, tierOf } from '../config/site.js';
import { absolute } from './head.js';

const ORG_ID = () => absolute('/#linha');
const address = { '@type': 'PostalAddress', streetAddress: SITE.street, postalCode: SITE.postal.split(' ')[0], addressLocality: SITE.city, addressCountry: 'PT' };
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const website = () => ({ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: absolute('/'), inLanguage: 'pt-PT', publisher: { '@id': ORG_ID() } });

const offerOf = (g) => ({ '@type': 'Offer', price: g.price, priceCurrency: 'EUR', url: absolute(`/desenhar?peca=${g.slug}`), itemOffered: { '@type': 'Service', name: `${g.name} por medida`, description: g.text } });

export const store = () => ({
  '@context': 'https://schema.org',
  '@type': 'ClothingStore',
  '@id': ORG_ID(),
  name: `${SITE.name} — ${SITE.tagline}`,
  description: 'Atelier de alfaiataria no Chiado: fatos, casacos e sobretudos cortados à medida, com duas provas e entrega em seis semanas.',
  url: absolute('/'),
  image: absolute('/img/og.jpg'),
  logo: absolute('/icon-512.png'),
  email: SITE.email,
  telephone: SITE.phone,
  address,
  geo: { '@type': 'GeoCoordinates', latitude: 38.7106, longitude: -9.1418 },
  priceRange: `${Math.min(...GARMENTS.map((g) => g.price))} € – ${Math.max(...GARMENTS.map((g) => g.price))} €`,
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: HOURS.days.map((d) => DAYS[d]), opens: HOURS.open, closes: HOURS.close }],
  employee: TAILORS.map((t) => ({ '@type': 'Person', name: t.name, jobTitle: t.role })),
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Peças por medida', itemListElement: GARMENTS.map(offerOf) },
});

export const fabricProduct = (f) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: `Fato por medida em ${f.name.replace(/^./, (c) => c.toLowerCase())}`,
  description: `${f.note} ${f.composition}, ${f.weight} g/m, de ${f.origin}.`,
  url: absolute(`/tecidos/${f.slug}`),
  image: absolute('/img/og.jpg'),
  brand: { '@type': 'Brand', name: SITE.name },
  material: f.composition,
  countryOfOrigin: f.origin.split(', ').at(-1),
  offers: { '@type': 'Offer', price: GARMENTS[0].price + tierOf(f.tier).extra, priceCurrency: 'EUR', availability: f.metres >= GARMENTS[0].metres ? 'https://schema.org/InStock' : 'https://schema.org/LimitedAvailability', url: absolute(`/desenhar?tecido=${f.slug}`), seller: { '@id': ORG_ID() } },
});

export const fabricList = () => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Tecidos do atelier',
  itemListElement: FABRICS.map((f, i) => ({ '@type': 'ListItem', position: i + 1, name: f.name, url: absolute(`/tecidos/${f.slug}`) })),
});

export const breadcrumbs = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(path) })),
});

export const faq = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});
