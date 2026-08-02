import { siteConfig } from '@/lib/site';
import type { Locale } from '@/lib/i18n';

const org = () => ({
  '@type': 'EducationalOrganization',
  '@id': `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  url: siteConfig.url,
  logo: `${siteConfig.url}/assets/logos/lingua-horizontal.svg`,
  description:
    'Duolingo English Test preparation, purchase, and exam-room support in Addis Ababa, Ethiopia (2026). Lingua DET Package 14,500 ETB (Free prep material; Quiet room; Laptop; Internet; Pre-test setup support; 24-hour result delivery). Official Duolingo English Test fee is separate: $70 USD.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: siteConfig.business.streetAddress,
    addressLocality: siteConfig.business.locality,
    addressCountry: siteConfig.business.country,
  },
  areaServed: { '@type': 'Country', name: siteConfig.business.countryName },
  ...(siteConfig.business.phone ? { telephone: siteConfig.business.phone } : {}),
  email: siteConfig.business.email,
  sameAs: [
    siteConfig.telegramChannel,
    siteConfig.telegram,
    siteConfig.business.gbpUrl,
  ].filter(Boolean),
});

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      org(),
      {
        '@type': 'WebSite',
        '@id': `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        publisher: { '@id': `${siteConfig.url}/#organization` },
        inLanguage: ['en', 'am'],
      },
    ],
  };
}

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${siteConfig.url}/#localbusiness`,
    name: siteConfig.name,
    image: `${siteConfig.url}/assets/logos/lingua-horizontal.svg`,
    url: siteConfig.url,
    ...(siteConfig.business.phone ? { telephone: siteConfig.business.phone } : {}),
    email: siteConfig.business.email,
    priceRange: siteConfig.business.priceRange,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.business.streetAddress,
      addressLocality: siteConfig.business.locality,
      addressCountry: siteConfig.business.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: siteConfig.business.latitude,
      longitude: siteConfig.business.longitude,
    },
    openingHoursSpecification: siteConfig.business.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.day,
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: [
    siteConfig.telegramChannel,
    siteConfig.telegram,
    siteConfig.business.gbpUrl,
  ].filter(Boolean),
    areaServed: { '@type': 'Country', name: siteConfig.business.countryName },
  };
}

export function courseSchema({
  name,
  description,
  urlPath,
  locale,
}: {
  name: string;
  description: string;
  urlPath: string;
  locale: Locale;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name,
    description,
    provider: { '@id': `${siteConfig.url}/#organization` },
    inLanguage: locale,
    url: `${siteConfig.url}${urlPath}`,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'InPerson',
      location: {
        '@type': 'Place',
        address: {
          '@type': 'PostalAddress',
          addressLocality: siteConfig.business.locality,
          addressCountry: siteConfig.business.country,
        },
      },
    },
  };
}

/** Lingua DET Package — separate from official DET exam fee. */
export function packageOfferSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Lingua DET Package',
    description:
      'Lingua DET Package in Addis Ababa, Ethiopia: 14,500 ETB. Includes: Free prep material; Quiet room; Laptop; Internet; Pre-test setup support; 24-hour result delivery. Official Duolingo English Test fee is separate: $70 USD.',
    brand: { '@type': 'Brand', name: siteConfig.name },
    url: `${siteConfig.url}/#det-price`,
    offers: [
      {
        '@type': 'Offer',
        name: 'Lingua DET Package',
        price: '14500',
        priceCurrency: 'ETB',
        availability: 'https://schema.org/InStock',
        url: `${siteConfig.url}/#det-price`,
        description:
          'Free prep material; Quiet room; Laptop; Internet; Pre-test setup support; 24-hour result delivery',
      },
      {
        '@type': 'Offer',
        name: 'Official Duolingo English Test fee',
        price: '70',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        description: 'Official Duolingo English Test exam fee — separate from the Lingua DET Package',
      },
    ],
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.url.startsWith('http') ? it.url : `${siteConfig.url}${it.url}`,
    })),
  };
}

export function articleSchema({
  title,
  description,
  urlPath,
  locale,
  datePublished,
  dateModified,
  image,
}: {
  title: string;
  description: string;
  urlPath: string;
  locale: Locale;
  datePublished: string;
  dateModified?: string;
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    inLanguage: locale,
    datePublished,
    dateModified: dateModified || datePublished,
    author: { '@id': `${siteConfig.url}/#organization` },
    publisher: { '@id': `${siteConfig.url}/#organization` },
    image: image || `${siteConfig.url}/assets/logos/lingua-horizontal.svg`,
    mainEntityOfPage: `${siteConfig.url}${urlPath}`,
  };
}
