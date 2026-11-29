import { SITE } from '../config/site.js';
import { absolute } from './head.js';

export const website = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE.name,
  url: absolute('/'),
  inLanguage: 'pt-PT',
  description: 'Votações "quem é melhor": um duelo por semana e um por dia, com votos grátis e super-votos.',
});

export const organizacao = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.name,
  url: absolute('/'),
  logo: absolute('/apple-touch-icon.png'),
  email: SITE.email,
});

export const migalhas = (itens) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Início', '/'], ...itens].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(path) })),
});

// Cada duelo é uma página de discussão com os dois lados e a contagem de votos
export const duelo = (d) => ({
  '@context': 'https://schema.org',
  '@type': 'DiscussionForumPosting',
  headline: `${d.a.nome} ou ${d.b.nome}? ${d.pergunta}`,
  url: absolute(`/duelos/${d.slug}`),
  datePublished: d.inicio,
  author: { '@type': 'Organization', name: SITE.name, url: absolute('/') },
  image: absolute(d.a.foto ? `/img/fotos/${d.a.foto}-800.webp` : '/img/og.jpg'),
  interactionStatistic: [
    { '@type': 'InteractionCounter', interactionType: 'https://schema.org/VoteAction', userInteractionCount: d.a.gratis + d.b.gratis + d.a.super + d.b.super },
  ],
});

export const contacto = () => ({
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: `Contacto · ${SITE.name}`,
  url: absolute('/contacto'),
  mainEntity: { '@type': 'Organization', name: SITE.name, email: SITE.email, url: absolute('/') },
});

export const perguntas = (lista) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: lista.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

export const perfil = (c) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: absolute(`/criadores/${c.handle}`),
  mainEntity: { '@type': 'Person', name: c.nome, alternateName: `@${c.handle}`, description: c.bio || undefined },
});
