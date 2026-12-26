import Link from 'next/link';
import type { Dictionary } from '@/content/dictionaries';
import { JsonLd } from '@/components/schema/JsonLd';
import { packageOfferSchema } from '@/components/schema/schemas';
import { localePath, type Locale } from '@/lib/i18n';
import { siteConfig, detPricing } from '@/lib/site';

const optionAmounts: Record<string, number> = {
  'test-only': detPricing.testOnlyEtb,
  'test-center': detPricing.packageEtb,
};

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
          {dict.subtitle ? <p className="package__subtitle">{dict.subtitle}</p> : null}
        </header>

        <div className="package__options" role="group" aria-label={dict.pricesAria}>
          {dict.options.map((option) => (
            <div
              key={option.id}
              className={`package__option${option.id === 'test-center' ? ' package__option--featured' : ''}`}
            >
              <p className="package__option-tag">{option.tag}</p>
              <h3 className="package__option-name">{option.name}</h3>
              <p className="package__price">
                <span className="package__amount">{optionAmounts[option.id].toLocaleString('en-US')}</span>
                <span className="package__currency">{dict.currency}</span>
              </p>
              <p className="package__option-note">{option.note}</p>
              <ul className="package__includes">
                {option.features
                  .split(';')
                  .map((s) => s.trim())
                  .filter(Boolean)
                  .map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>

        <aside className="package__guarantee" aria-label={dict.guaranteeTitle}>
          <strong>{dict.guaranteeTitle}</strong>
          <p>{dict.guaranteeText}</p>
        </aside>

        <div className="package__actions">
          <a href={`tel:${siteConfig.business.phoneHref}`} className="btn btn--teal">
            Call now
          </a>
          <Link href={localePath(locale, '/duolingo-english-test-price-ethiopia')} className="package__more">
            {dict.moreLink}
          </Link>
        </div>
      </div>
    </section>
  );
}
