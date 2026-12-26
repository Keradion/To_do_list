import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site';
import { getBlogPosts } from '@/content/blog/registry';
import { defaultLocale } from '@/lib/i18n';
import { landingSlugs } from '@/content/landings';

/** Core public pages. The English site is the sole indexable version. */
const corePaths = [
  '',
  '/results',
  '/testimonials',
  '/faq',
  '/blog',
];

/** English SEO landing pages. */
const landingPaths = landingSlugs.map((s) => `/${s}`);

function enUrl(path: string) {
  return `${siteConfig.url}${path || '/'}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const now = new Date();

  for (const path of [...corePaths, ...landingPaths]) {
    const isHome = path === '';
    entries.push({
      url: enUrl(path),
      lastModified: now,
      changeFrequency: isHome ? 'weekly' : 'monthly',
      priority: isHome ? 1 : landingPaths.includes(path) ? 0.9 : 0.8,
      alternates: {
        languages: {
          en: enUrl(path),
          'x-default': enUrl(path),
        },
      },
    });
  }

  for (const post of getBlogPosts(defaultLocale)) {
    const path = `/blog/${post.slug}`;
    entries.push({
      url: enUrl(path),
      lastModified: new Date(post.dateModified ?? post.datePublished),
      changeFrequency: 'monthly',
      priority: 0.6,
      alternates: {
        languages: {
          en: enUrl(path),
          'x-default': enUrl(path),
        },
      },
    });
  }

  return entries;
}
