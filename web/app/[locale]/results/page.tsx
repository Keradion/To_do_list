import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary } from '@/content/dictionaries';
import { ResultsGrid } from '@/components/ResultsGrid';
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
    <ResultsGrid
      locale={locale}
      dict={dict.results}
      items={allResults}
      pageMode
    />
  );
}
