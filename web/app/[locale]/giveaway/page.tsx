import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary } from '@/content/dictionaries';
import { GiveawayWizard } from '@/components/GiveawayWizard';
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
  const path = localePath(locale, '/giveaway');
  return {
    title: dict.meta.giveawayTitle,
    description: dict.meta.giveawayDescription,
    alternates: {
      canonical: `${siteConfig.url}${path}`,
      languages: {
        en: `${siteConfig.url}/giveaway`,
        am: `${siteConfig.url}/am/giveaway`,
      },
    },
  };
}

export default async function GiveawayPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);

  return <GiveawayWizard locale={locale} dict={dict.giveawayEntry} />;
}
