import Link from 'next/link';
import type { Dictionary } from '@/content/dictionaries';
import { localePath, type Locale } from '@/lib/i18n';

export function PromoBar({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary['promo'];
}) {
  return (
    <aside className="promo-bar" aria-label={dict.aria}>
      <div className="promo-bar__inner">
        <p className="promo-bar__text">
          <img
            className="promo-bar__flag"
            src="/assets/flags/ethiopia.svg"
            alt=""
            width={21}
            height={15}
          />
          <span>
            <strong>{dict.textStrong}</strong>
            {dict.text.replace(dict.textStrong, '')}
          </span>
        </p>
        <Link href={localePath(locale, '/giveaway')} className="promo-bar__cta">
          {dict.cta}
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </aside>
  );
}
