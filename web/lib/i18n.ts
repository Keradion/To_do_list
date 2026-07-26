export const locales = ['en', 'am'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

/** Path without locale prefix. EN has no prefix; AM uses /am. */
export function localePath(locale: Locale, path = '/'): string {
  const normalized = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  if (locale === defaultLocale) {
    return normalized || '/';
  }
  return `/am${normalized || ''}` || '/am';
}

/** Switch locale while keeping the same logical path. */
export function switchLocalePath(currentLocale: Locale, targetLocale: Locale, pathname: string): string {
  let bare = pathname;
  if (bare === '/am' || bare.startsWith('/am/')) {
    bare = bare.slice(3) || '/';
  }
  if (bare.startsWith('/en/') || bare === '/en') {
    bare = bare.slice(3) || '/';
  }
  return localePath(targetLocale, bare);
}

export function getLocaleFromPathname(pathname: string): Locale {
  if (pathname === '/am' || pathname.startsWith('/am/')) return 'am';
  return 'en';
}
