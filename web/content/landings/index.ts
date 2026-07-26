import type { LandingContent } from '@/components/LandingPage';
import type { Locale } from '@/lib/i18n';
import { getLandingEn, landingSlugs, type LandingSlug } from './en';

export { landingSlugs, type LandingSlug };

export function isLandingSlug(slug: string): slug is LandingSlug {
  return (landingSlugs as readonly string[]).includes(slug);
}

/** EN content for all locales for now (Amharic held). */
export function getLanding(slug: string, locale: Locale): LandingContent | undefined {
  if (!isLandingSlug(slug)) return undefined;
  return getLandingEn(slug, locale);
}

export function getLandingMeta(slug: LandingSlug): { title: string; description: string } {
  const c = getLandingEn(slug, 'en');
  return { title: c.title, description: c.lede.slice(0, 158) };
}
