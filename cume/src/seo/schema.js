import { EXPEDITIONS, SITE, expeditionBySlug } from '../config/site.js';
import { absolute } from './head.js';

const ORG_ID = () => absolute('/#cume');
const address = { '@type': 'PostalAddress', streetAddress: SITE.street, postalCode: SITE.postal.split(' ')[0], addressLocality: SITE.city, addressCountry: 'PT' };

export const website = () => ({ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: absolute('/'), inLanguage: 'pt-PT', publisher: { '@id': ORG_ID() } });

export const agency = () => ({
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  '@id': ORG_ID(),
  name: `${SITE.name} — ${SITE.tagline}`,
  description: 'Expedições de montanha guiadas, do Pico (Açores) ao Mont Blanc, em grupos pequenos.',
  url: absolute('/'),
  image: absolute('/img/og.jpg'),
  logo: absolute('/icon-512.png'),
  email: SITE.email,
  telephone: SITE.phone,
  address,
  priceRange: `${Math.min(...EXPEDITIONS.map((e) => e.price))} € – ${Math.max(...EXPEDITIONS.map((e) => e.price))} €`,
  makesOffer: EXPEDITIONS.map((e) => ({ '@type': 'Offer', price: e.price, priceCurrency: 'EUR', itemOffered: { '@type': 'TouristTrip', name: e.name, url: absolute(`/expedicoes/${e.slug}`) } })),
});

export const trip = (e, departures) => ({
  '@context': 'https://schema.org',
  '@type': 'TouristTrip',
  name: `Expedição ${e.name}`,
  description: `${e.lead} ${e.text}`,
  url: absolute(`/expedicoes/${e.slug}`),
  image: e.photos.map((p) => absolute(`/img/fotos/${p}-1200.webp`)),
  touristType: e.level >= 3 ? 'Alpinismo' : 'Montanhismo',
  provider: { '@id': ORG_ID() },
  itinerary: { '@type': 'ItemList', itemListElement: e.itinerary.map((d, i) => ({ '@type': 'ListItem', position: i + 1, name: `Dia ${d.day}: ${d.title}`, description: d.text })) },
  offers: departures.slice(0, 8).map((d) => ({
    '@type': 'Offer',
    price: e.price,
    priceCurrency: 'EUR',
    availability: d.bookable ? 'https://schema.org/InStock' : 'https://schema.org/SoldOut',
    validFrom: d.start,
    url: absolute(`/reservar?saida=${encodeURIComponent(d.id)}`),
    name: `Saída de ${d.start}`,
  })),
});

export const event = (d) => {
  const e = expeditionBySlug(d.slug);
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: `Expedição ${e.name}`,
    startDate: d.start,
    endDate: d.end,
    eventStatus: d.status === 'cancelada' ? 'https://schema.org/EventCancelled' : d.status === 'adiada' ? 'https://schema.org/EventPostponed' : 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: e.name, address: { '@type': 'PostalAddress', addressRegion: e.region } },
    image: [absolute(`/img/fotos/${e.photos[0]}-1200.webp`)],
    description: e.lead,
    organizer: { '@id': ORG_ID() },
    offers: { '@type': 'Offer', price: e.price, priceCurrency: 'EUR', availability: d.bookable ? 'https://schema.org/InStock' : 'https://schema.org/SoldOut', url: absolute(`/expedicoes/${e.slug}`), validFrom: d.start },
  };
};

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
