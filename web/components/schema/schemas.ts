import { siteConfig, detPricing, partnerNetwork } from '@/lib/site';
import { testimonialsAggregate } from '@/lib/testimonials';
import type { Locale } from '@/lib/i18n';

const org = () => ({
  '@type': 'EducationalOrganization',
  '@id': `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  url: siteConfig.url,
  logo: `${siteConfig.url}/assets/logos/lingua-horizontal.svg`,
  description: `Duolingo English Test purchase, preparation and testing center in Addis Ababa, Ethiopia (2026). The Duolingo English Test costs ${detPricing.testOnlyLabel} through Lingua (official $70 fee paid in dollars for the student), or ${detPricing.packageLabel} with Lingua's Bole test center. Results in 24 hours; eligible test-center students can pay after their result.`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: siteConfig.business.streetAddress,
    addressLocality: siteConfig.business.locality,
    addressCountry: siteConfig.business.country,
  },
  areaServed: { '@type': 'Country', name: siteConfig.business.countryName },
  memberOf: {
    '@type': 'Organization',
    name: partnerNetwork.name,
    ...(partnerNetwork.profileUrl ? { url: partnerNetwork.profileUrl } : {}),
  },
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
        inLanguage: 'en',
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

/** Duolingo English Test purchase and testing-center service in Addis Ababa, not a retail product. */
export function packageOfferSchema() {
  const priceUrl = `${siteConfig.url}/duolingo-english-test-price-ethiopia`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Duolingo English Test in Ethiopia — purchase & testing center',
    description: `The Duolingo English Test costs ${detPricing.testOnlyLabel} through Lingua in Addis Ababa, Ethiopia, or ${detPricing.packageLabel} with Lingua's test center. Test-center package includes: ${detPricing.inclusions.join(', ')}. Eligible test-center students can pay after their result.`,
    provider: { '@id': `${siteConfig.url}/#organization` },
    areaServed: {
      '@type': 'City',
      name: siteConfig.business.locality,
      address: {
        '@type': 'PostalAddress',
        addressCountry: siteConfig.business.country,
      },
    },
    url: priceUrl,
    offers: [
      {
        '@type': 'Offer',
        name: 'Duolingo English Test (test only)',
        price: String(detPricing.testOnlyEtb),
        priceCurrency: 'ETB',
        availability: 'https://schema.org/InStock',
        url: priceUrl,
        description: 'Official $70 Duolingo English Test bought in dollars for you, taken from home. Results in 24 hours.',
      },
      {
        '@type': 'Offer',
        name: 'Duolingo English Test + Lingua test center',
        price: String(detPricing.packageEtb),
        priceCurrency: 'ETB',
        availability: 'https://schema.org/InStock',
        url: priceUrl,
        description: `Includes: ${detPricing.inclusions.join(', ')}. Eligible students can pay after their result.`,
      },
    ],
  };
}

/** Attaches the verified Google rating to the org @id so it can surface on any page. */
export function aggregateRatingSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    '@id': `${siteConfig.url}/#organization`,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: testimonialsAggregate.ratingValue,
      reviewCount: testimonialsAggregate.reviewCount,
      bestRating: testimonialsAggregate.bestRating,
      worstRating: testimonialsAggregate.worstRating,
    },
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
