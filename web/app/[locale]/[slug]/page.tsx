import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { LandingPage } from '@/components/LandingPage';
import { getLanding, isLandingSlug, landingSlugs } from '@/content/landings';
import { isLocale, type Locale } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of ['en', 'am'] as const) {
    for (const slug of landingSlugs) {
      params.push({ locale, slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam) || !isLandingSlug(slug)) return {};
  const locale = localeParam as Locale;
  if (locale === 'am') {
    redirect(`/${slug}`);
  }
  const content = getLanding(slug, locale);
  if (!content) return {};
  return buildMetadata({
    title: content.metaTitle || `${content.title} | Lingua`,
    description: content.metaDescription ?? content.lede.slice(0, 158),
    path: `/${slug}`,
    locale,
    keywords: content.keywords,
  });
}

export default async function LandingSlugPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam) || !isLandingSlug(slug)) notFound();
  const locale = localeParam as Locale;
  const content = getLanding(slug, locale);
  if (!content) notFound();
  return <LandingPage locale={locale} content={content} />;
}
