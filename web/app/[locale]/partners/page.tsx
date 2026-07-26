import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary } from '@/content/dictionaries';
import { PartnersPage } from '@/components/PartnersPage';
import { isLocale, localePath, type Locale } from '@/lib/i18n';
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
  const path = localePath(locale, '/partners');
  return {
    title: dict.meta.partnersTitle,
    description: dict.meta.partnersDescription,
    alternates: {
      canonical: `${siteConfig.url}${path}`,
      languages: {
        en: `${siteConfig.url}/partners`,
        am: `${siteConfig.url}/am/partners`,
      },
    },
  };
}

export default async function PartnersRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);

  return <PartnersPage locale={locale} dict={dict.partners} />;
}
