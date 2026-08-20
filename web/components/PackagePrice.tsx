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
  const includes = dict.includes
    .split(/[;፤]/)
    .map((s) => s.trim())
    .filter(Boolean);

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
          {dict.subtitle ? <p className="package__subtitle">{dict.subtitle}</p> : null}
        </header>

        <div className="package__prices" role="group" aria-label={dict.pricesAria}>
          <div className="package__price-card">
            <p className="package__price-label">{dict.testPurchaseLabel}</p>
            <p className="package__price">
              <span className="package__amount">{dict.testPurchasePrice}</span>
              <span className="package__currency">{dict.currency}</span>
            </p>
          </div>
          <div className="package__price-card package__price-card--package">
            <p className="package__price-label">{dict.testingCenterLabel}</p>
            <p className="package__price">
              <span className="package__amount">{dict.testingCenterPrice}</span>
              <span className="package__currency">{dict.currency}</span>
            </p>
            <div className="package__payment-included">
              <strong>{dict.payAfter}</strong>
            </div>
          </div>
        </div>

        <p className="package__includes-label">{dict.includesLabel}</p>
        <ul className="package__includes">
          {includes.map((item) => <li key={item}>{item}</li>)}
        </ul>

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
