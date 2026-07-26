import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary } from '@/content/dictionaries';
import { TestimonialsGrid } from '@/components/TestimonialsGrid';
import { JsonLd } from '@/components/schema/JsonLd';
import { isLocale, localePath, type Locale } from '@/lib/i18n';
import { allTestimonials, testimonialsAggregate } from '@/lib/testimonials';
import { siteConfig } from '@/lib/site';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) return {};
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  const path = localePath(locale, '/testimonials');
  return {
    title: dict.meta.testimonialsTitle,
    description: dict.meta.testimonialsDescription,
    alternates: {
      canonical: `${siteConfig.url}${path}`,
      languages: {
        en: `${siteConfig.url}/testimonials`,
        am: `${siteConfig.url}/am/testimonials`,
      },
    },
  };
}

function reviewsSchema(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: siteConfig.name,
    url: siteConfig.url,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: testimonialsAggregate.ratingValue,
      reviewCount: testimonialsAggregate.reviewCount,
      bestRating: testimonialsAggregate.bestRating,
      worstRating: testimonialsAggregate.worstRating,
    },
    review: allTestimonials.map((t) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: t.name },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: t.rating,
        bestRating: 5,
      },
      reviewBody: locale === 'am' ? t.quoteAm : t.quoteEn,
    })),
  };
}

export default async function TestimonialsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);

  return (
    <>
      <JsonLd data={reviewsSchema(locale)} />
      <main>
        <TestimonialsGrid
          locale={locale}
          dict={dict.testimonials}
          items={allTestimonials}
          pageMode
        />
      </main>
    </>
  );
}
