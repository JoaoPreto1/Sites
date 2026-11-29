import { KINDS, SITE, showBySlug } from '../config/site.js';
import { absolute } from './head.js';

const ORG_ID = () => absolute('/#planetario');
const address = { '@type': 'PostalAddress', streetAddress: SITE.street, postalCode: SITE.postal.split(' ')[0], addressLocality: SITE.city, addressCountry: 'PT' };

// Diferença de Lisboa para UTC nesse dia (+00:00 no inverno, +01:00 no verão)
function lisbonOffset(iso) {
  const name = new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Lisbon', timeZoneName: 'shortOffset' }).formatToParts(new Date(`${iso}T12:00:00Z`)).find((p) => p.type === 'timeZoneName').value;
  const m = name.match(/GMT([+-]\d+)?/);
  const h = Number(m?.[1] ?? 0);
  return `${h < 0 ? '-' : '+'}${String(Math.abs(h)).padStart(2, '0')}:00`;
}

export const website = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE.name,
  url: absolute('/'),
  inLanguage: 'pt-PT',
  publisher: { '@id': ORG_ID() },
});

export const planetarium = () => ({
  '@context': 'https://schema.org',
  '@type': ['TouristAttraction', 'LocalBusiness'],
  '@id': ORG_ID(),
  name: `${SITE.name} — ${SITE.tagline}`,
  description: `Planetário com uma cúpula de ${SITE.domeSize} metros e um observatório no telhado, em ${SITE.city}.`,
  url: absolute('/'),
  image: absolute('/img/og.jpg'),
  logo: absolute('/icon-512.png'),
  email: SITE.email,
  telephone: SITE.phone,
  address,
  isAccessibleForFree: false,
  publicAccess: true,
  priceRange: '4 € – 12 €',
  touristType: ['Famílias', 'Escolas', 'Curiosos do céu'],
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '10:00', closes: '19:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday', 'Sunday'], opens: '10:30', closes: '20:00' },
  ],
  amenityFeature: ['Acesso sem degraus', 'Lugares para cadeira de rodas', 'Observatório no telhado'].map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
});

export const sessionEvent = (s) => {
  const show = showBySlug(s.show);
  const start = `${s.date}T${s.time}:00${lisbonOffset(s.date)}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: show.title,
    description: show.lead,
    startDate: start,
    duration: `PT${show.minutes}M`,
    eventStatus: s.status === 'cancelada' ? 'https://schema.org/EventCancelled' : 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    typicalAgeRange: `${show.minAge}-`,
    image: [absolute(`/img/arte/${show.art}-1200.webp`)],
    url: absolute(`/sessoes/${show.slug}`),
    location: { '@type': 'Place', name: `${SITE.name} — ${KINDS[show.kind].place}`, address },
    organizer: { '@id': ORG_ID() },
    offers: {
      '@type': 'Offer',
      price: show.prices.adulto,
      priceCurrency: 'EUR',
      availability: s.free > 0 ? 'https://schema.org/InStock' : 'https://schema.org/SoldOut',
      url: absolute(`/reservar?sessao=${encodeURIComponent(s.id)}`),
      validFrom: `${s.date}T00:00:00${lisbonOffset(s.date)}`,
    },
  };
};

export const breadcrumbs = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(path) })),
});

export const itemList = (name, items) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name,
  itemListElement: items.map(([label, path], i) => ({ '@type': 'ListItem', position: i + 1, name: label, url: absolute(path) })),
});
