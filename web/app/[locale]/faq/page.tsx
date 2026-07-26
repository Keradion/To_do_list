import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary } from '@/content/dictionaries';
import { FaqSection } from '@/components/FaqSection';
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
  const path = localePath(locale, '/faq');
  return {
    title: dict.meta.faqTitle,
    description: dict.meta.faqDescription,
    alternates: {
      canonical: `${siteConfig.url}${path}`,
      languages: {
        en: `${siteConfig.url}/faq`,
        am: `${siteConfig.url}/am/faq`,
      },
    },
  };
}

export default async function FaqPage({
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
      <FaqSection locale={locale} dict={dict.faq} showMore={false} />
    </main>
  );
}
