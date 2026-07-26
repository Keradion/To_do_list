import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site';
import { localePath, type Locale } from '@/lib/i18n';

export type SeoInput = {
  title: string;
  description: string;
  path: string;
  locale: Locale;
  image?: string;
  robots?: string;
  keywords?: string[];
};

export function buildMetadata({
  title,
  description,
  path,
  locale,
  image,
  robots,
  keywords,
}: SeoInput): Metadata {
  const url = `${siteConfig.url}${localePath(locale, path)}`;
  const enUrl = `${siteConfig.url}${path === '/' ? '/' : path}`;
  const amUrl = `${siteConfig.url}/am${path === '/' ? '' : path}`;
  const ogImage = image || `${siteConfig.url}/assets/logos/lingua-horizontal.svg`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
      languages: {
        en: enUrl,
        am: amUrl,
        'x-default': enUrl,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: locale === 'am' ? 'am_ET' : 'en_ET',
      type: 'website',
      images: [{ url: ogImage }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    ...(robots ? { robots } : {}),
  };
}
