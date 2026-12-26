import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary } from '@/content/dictionaries';
import { resultsGuide } from '@/content/results-guide';
import { LandingFaqList, LandingRelatedList, LandingSections } from '@/components/LandingPage';
import { ResultsGrid } from '@/components/ResultsGrid';
import { JsonLd } from '@/components/schema/JsonLd';
import { faqSchema } from '@/components/schema/schemas';
import { isLocale, type Locale } from '@/lib/i18n';
import { allResults } from '@/lib/results';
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
    title: dict.meta.resultsTitle,
    description: dict.meta.resultsDescription,
    path: '/results',
    locale,
  });
}

export default async function ResultsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);

  return (
    <main>
      {resultsGuide.faq ? <JsonLd data={faqSchema(resultsGuide.faq.items)} /> : null}
      <ResultsGrid
        locale={locale}
        dict={dict.results}
        items={allResults}
        pageMode
      />
      <div className="landing landing--after-results">
        <div className="landing__inner">
          <LandingSections sections={resultsGuide.sections} />
          {resultsGuide.faq ? <LandingFaqList faq={resultsGuide.faq} /> : null}
          {resultsGuide.related ? (
            <LandingRelatedList locale={locale} related={resultsGuide.related} />
          ) : null}
        </div>
      </div>
    </main>
  );
}
