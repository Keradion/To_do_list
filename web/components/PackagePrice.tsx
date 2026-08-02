import Link from 'next/link';
import type { Dictionary } from '@/content/dictionaries';
import { JsonLd } from '@/components/schema/JsonLd';
import { packageOfferSchema } from '@/components/schema/schemas';
import { localePath, type Locale } from '@/lib/i18n';
import { siteConfig } from '@/lib/site';

export function PackagePrice({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary['package'];
}) {
  return (
    <section
      id="det-price"
      className="package"
      aria-labelledby="package-title"
    >
      <JsonLd data={packageOfferSchema()} />

      <div className="package__inner">
        <header className="package__header">
          <p className="package__label">{dict.label}</p>
          <h2 id="package-title" className="package__title">
            {dict.title}
          </h2>
          <p className="package__subtitle">{dict.subtitle}</p>
        </header>

        <div className="package__prices" role="group" aria-label={dict.pricesAria}>
          <div className="package__price-card package__price-card--package">
            <p className="package__price-label">{dict.packagePriceLabel}</p>
            <p className="package__price">
              <span className="package__amount">{dict.packagePrice}</span>
              <span className="package__currency">{dict.packageCurrency}</span>
            </p>
          </div>
          <div className="package__price-card package__price-card--test">
            <p className="package__price-label">{dict.testPriceLabel}</p>
            <p className="package__price package__price--test">
              <span className="package__amount package__amount--test">{dict.testPrice}</span>
              <span className="package__currency">{dict.testCurrency}</span>
            </p>
          </div>
        </div>

        <p className="package__includes-label">{dict.includesLabel}</p>
        <p className="package__includes">{dict.includes}</p>

        <div className="package__actions">
          <a
            href={siteConfig.telegram}
            className="btn btn--teal"
            target="_blank"
            rel="noopener noreferrer"
          >
            {dict.cta}
          </a>
          <Link
            href={localePath(locale, '/duolingo-english-test-price-ethiopia')}
            className="package__more"
          >
            {dict.moreLink}
          </Link>
        </div>
      </div>
    </section>
  );
}
