import type { Locale } from '@/lib/i18n';

/** Human-readable month + year that advances automatically (e.g. "August 2026"). */
export function formatMonthYear(locale: Locale, date: Date = new Date()): string {
  return new Intl.DateTimeFormat(locale === 'am' ? 'am-ET' : 'en-US', {
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function monthYearDateTime(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}
