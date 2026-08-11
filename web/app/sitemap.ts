import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site';
import { getBlogSlugs } from '@/content/blog/registry';
import { landingSlugs } from '@/content/landings';

/** Core pages that exist in both EN and AM locales in the Next app. */
const bilingualCorePaths = [
  '',
  '/giveaway',
  '/partners',
  '/results',
  '/testimonials',
  '/faq',
  '/blog',
];

/** English SEO landings. Amharic landing translations will be added when localized content is ready. */
const landingPaths = landingSlugs.map((s) => `/${s}`);

function enUrl(path: string) {
  return `${siteConfig.url}${path || '/'}`;
}

function amUrl(path: string) {
  return `${siteConfig.url}/am${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const now = new Date();

  for (const path of [...bilingualCorePaths, ...landingPaths]) {
    const isHome = path === '';
    entries.push({
      url: enUrl(path),
      lastModified: now,
      changeFrequency: isHome ? 'weekly' : 'monthly',
      priority: isHome ? 1 : landingPaths.includes(path) ? 0.9 : 0.8,
      alternates: {
        languages: {
          en: enUrl(path),
          am: amUrl(path),
          'x-default': enUrl(path),
        },
      },
    });
    if (bilingualCorePaths.includes(path)) {
      entries.push({
        url: amUrl(path),
        lastModified: now,
        changeFrequency: isHome ? 'weekly' : 'monthly',
        priority: isHome ? 0.9 : 0.7,
      });
    }
  }

  for (const slug of getBlogSlugs()) {
    const path = `/blog/${slug}`;
    entries.push({
      url: enUrl(path),
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6,
      alternates: {
        languages: {
          en: enUrl(path),
          am: amUrl(path),
          'x-default': enUrl(path),
        },
      },
    });
    entries.push({
      url: amUrl(path),
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
    });
  }

  return entries;
}
