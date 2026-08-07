import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary } from '@/content/dictionaries';
import { GiveawayWizard } from '@/components/GiveawayWizard';
import { isLocale, type Locale } from '@/lib/i18n';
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
    title: dict.meta.giveawayTitle,
    description: dict.meta.giveawayDescription,
    path: '/giveaway',
    locale,
  });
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
