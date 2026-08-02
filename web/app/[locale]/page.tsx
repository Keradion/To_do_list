import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary } from '@/content/dictionaries';
import { PromoBar } from '@/components/PromoBar';
import { Hero } from '@/components/Hero';
import { PackagePrice } from '@/components/PackagePrice';
import { GiveawayPromo } from '@/components/GiveawayPromo';
import { Services } from '@/components/Services';
import { Path } from '@/components/Path';
import { ProgramsSlider } from '@/components/ProgramsSlider';
import { ResultsGrid } from '@/components/ResultsGrid';
import { TestimonialsGrid } from '@/components/TestimonialsGrid';
import { FaqSection } from '@/components/FaqSection';
import { PeerCard } from '@/components/PeerCard';
import { SeoHub } from '@/components/SeoHub';
import { isLocale, type Locale } from '@/lib/i18n';
import { homeResults } from '@/lib/results';
import { homeTestimonials } from '@/lib/testimonials';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) return {};
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  return buildMetadata({
    title: dict.meta.homeTitle,
    description: dict.meta.homeDescription,
    path: '/',
    locale,
    keywords: [
      'duolingo english test',
      'duolingo english test in ethiopia',
      'duolingo english test center',
      'duolingo test price in ethiopia',
      'duolingo english test price in ethiopia',
      'duolingo test center',
      'det center',
      'how much is det',
      'duolingo english test ethiopia',
      'duolingo test center addis ababa',
    ],
  });
}

export default async function HomePage({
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
      <PromoBar locale={locale} dict={dict.promo} />
      <main>
        <Hero locale={locale} dict={dict.hero} />
        <PackagePrice locale={locale} dict={dict.package} />
        <GiveawayPromo locale={locale} dict={dict.giveawayHome} />
        <Services dict={dict.services} />
        <Path dict={dict.path} />
        <ProgramsSlider locale={locale} dict={dict.programs} />
        <ResultsGrid locale={locale} dict={dict.results} items={homeResults} showMore />
        <TestimonialsGrid
          locale={locale}
          dict={dict.testimonials}
          items={homeTestimonials}
          showMore
        />
        <SeoHub locale={locale} />
        <FaqSection locale={locale} dict={dict.faq} />
      </main>
      <PeerCard dict={dict.peer} />
    </>
  );
}
