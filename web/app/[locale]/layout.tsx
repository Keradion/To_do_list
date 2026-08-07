import { notFound } from 'next/navigation';
import { getDictionary } from '@/content/dictionaries';
import { isLocale, type Locale } from '@/lib/i18n';
import { SiteChrome } from '@/components/SiteChrome';
import { HtmlLang } from '@/components/HtmlLang';
import { InfoBar } from '@/components/InfoBar';
import { JsonLd } from '@/components/schema/JsonLd';
import { organizationSchema, localBusinessSchema } from '@/components/schema/schemas';

import '@/styles/fonts.css';
import '@/styles/variables.css';
import '@/styles/base.css';
import '@/styles/hero.css';
import '@/styles/package.css';
import '@/styles/services.css';
import '@/styles/path.css';
import '@/styles/programs.css';
import '@/styles/results.css';
import '@/styles/testimonials.css';
import '@/styles/giveaway.css';
import '@/styles/promo-bar.css';
import '@/styles/faq.css';
import '@/styles/peer-card.css';
import '@/styles/entry.css';
import '@/styles/partners.css';
import '@/styles/breadcrumbs.css';
import '@/styles/landing.css';
import '@/styles/blog.css';
import '@/styles/mobile.css';
import '@/styles/portal.css';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'am' }];
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);

  return (
    <>
      <HtmlLang locale={locale} />
      <InfoBar />
      <JsonLd data={organizationSchema()} />
      <JsonLd data={localBusinessSchema()} />
      <SiteChrome locale={locale} dict={dict}>
        {children}
      </SiteChrome>
    </>
  );
}
