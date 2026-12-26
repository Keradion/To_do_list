import type { Dictionary } from '@/content/dictionaries';
import { JsonLd } from '@/components/schema/JsonLd';
import { packageOfferSchema } from '@/components/schema/schemas';
import type { Locale } from '@/lib/i18n';
import { siteConfig, detPricing } from '@/lib/site';

export function PackagePrice({
  dict,
}: {
  locale: Locale;
  dict: Dictionary['package'];
}) {
  const services = dict.services
    .split(';')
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
          <div className="package__price-card package__price-card--package">
            <p className="package__price-label">{dict.priceLabel}</p>

            <div className="package__line">
              <div className="package__line-text">
                <strong>{dict.testFeeName}</strong>
                <span>{dict.testFeeNote}</span>
              </div>
              <span className="package__line-amount">{detPricing.testFeeEtbLabel}</span>
            </div>

            <div className="package__line">
              <div className="package__line-text">
                <strong>{dict.servicesName}</strong>
              </div>
              <span className="package__line-amount">{detPricing.servicesEtbLabel}</span>
            </div>
            <ul className="package__includes">
              {services.map((item) => <li key={item}>{item}</li>)}
            </ul>

            <div className="package__total">
              <span className="package__total-label">{dict.totalLabel}</span>
              <p className="package__price">
                <span className="package__amount">{detPricing.priceEtb.toLocaleString('en-US')}</span>
                <span className="package__currency">{dict.currency}</span>
              </p>
            </div>
            <p className="package__total-note">{dict.totalNote}</p>
          </div>
        </div>

        <aside className="package__guarantee" aria-label={dict.guaranteeTitle}>
          <strong>{dict.guaranteeTitle}</strong>
          <p>{dict.guaranteeText}</p>
        </aside>

        <div className="package__actions">
          <a href={`tel:${siteConfig.business.phoneHref}`} className="btn btn--teal">
            Call now
          </a>
        </div>
      </div>
    </section>
  );
}
