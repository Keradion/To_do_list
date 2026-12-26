import Link from 'next/link';
import type { Dictionary } from '@/content/dictionaries';
import { siteConfig } from '@/lib/site';
import { localePath, type Locale } from '@/lib/i18n';
import { JsonLd } from '@/components/schema/JsonLd';
import { faqSchema } from '@/components/schema/schemas';

export function FaqSection({
  locale,
  dict,
  showMore = true,
  asPage = false,
}: {
  locale: Locale;
  dict: Dictionary['faq'];
  showMore?: boolean;
  /** On the standalone /faq page the heading is the page's h1. */
  asPage?: boolean;
}) {
  const Heading = asPage ? 'h1' : 'h2';
  return (
    <section id="faq" className="faq" aria-labelledby="faq-title">
      <JsonLd data={faqSchema(dict.items)} />
      <div className="faq__inner">
        <header className="faq__header">
          <p className="faq__label">{dict.label}</p>
          <Heading id="faq-title" className="faq__title">
            {asPage ? dict.pageTitleBefore : dict.titleBefore}
            <span className="accent">{asPage ? dict.pageTitleAccent : dict.titleAccent}</span>
          </Heading>
          <p className="faq__subtitle">{dict.subtitle}</p>
        </header>

        <div className="faq__list">
          {dict.items.map((item) => (
            <details className="faq__item" key={item.q}>
              <summary className="faq__question">
                <span>{item.q}</span>
                <svg
                  className="faq__chevron"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5 7.5L10 12.5L15 7.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </summary>
              <div className="faq__answer">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>

        {showMore ? (
          <div className="faq__more">
            <Link href={localePath(locale, '/faq')} className="btn btn--outline">
              {dict.more}
            </Link>
          </div>
        ) : null}

        <aside id="contact" className="faq__contact" aria-labelledby="faq-contact-title">
          <h3 id="faq-contact-title" className="faq__contact-title">
            {dict.contactTitle}
          </h3>
          <p className="faq__contact-text">{dict.contactText}</p>
          <div className="faq__contact-actions">
            <a
              href={siteConfig.telegram}
              className="btn btn--teal"
              target="_blank"
              rel="noopener noreferrer"
            >
              {dict.telegram}
            </a>
            <a
              href={`mailto:${siteConfig.business.email}?subject=${encodeURIComponent('Lingua consultation')}`}
              className="btn btn--outline"
            >
              {dict.emailCta || dict.book}
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
