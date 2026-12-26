import Link from 'next/link';
import { Breadcrumbs, type Crumb } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/schema/JsonLd';
import { faqSchema } from '@/components/schema/schemas';
import { localePath, type Locale } from '@/lib/i18n';
import { siteConfig } from '@/lib/site';

export type LandingSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  table?: { headers: string[]; rows: string[][] };
  callout?: string;
};

export type LandingStat = { strong: string; label: string };
export type LandingFaq = { q: string; a: string };
export type LandingRelated = { label: string; path: string };

export type LandingContent = {
  eyebrow: string;
  title: string;
  /** Optional SERP title; defaults to `{title} | Lingua`. */
  metaTitle?: string;
  /** Optional SERP description; defaults to first 158 chars of lede. */
  metaDescription?: string;
  lede: string;
  keywords?: string[];
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  breadcrumbs: Crumb[];
  stats?: LandingStat[];
  sections: LandingSection[];
  faq?: { title: string; items: LandingFaq[] };
  ctaCard?: { title: string; text: string; primary: string; secondary?: string };
  related?: { title: string; items: LandingRelated[] };
  schema?: unknown[];
};

function resolveHref(locale: Locale, href: string) {
  if (href.startsWith('http') || href.startsWith('#')) return href;
  if (href.includes('#')) {
    const [path, hash] = href.split('#');
    return `${localePath(locale, path || '/')}#${hash}`;
  }
  return localePath(locale, href);
}

export function LandingPage({
  locale,
  content,
}: {
  locale: Locale;
  content: LandingContent;
}) {
  return (
    <>
      {content.schema?.map((s, i) => (
        <JsonLd key={i} data={s} />
      ))}
      {content.faq && content.faq.items.length > 0 ? (
        <JsonLd data={faqSchema(content.faq.items)} />
      ) : null}

      <Breadcrumbs items={content.breadcrumbs} />

      <main className="landing">
        <div className="landing__inner">
          <p className="landing__eyebrow">{content.eyebrow}</p>
          <h1 className="landing__title">{content.title}</h1>

          {content.stats && content.stats.length > 0 ? (
            <dl className="landing__facts" aria-label="Package snapshot">
              {content.stats.map((s) => (
                <div className="landing__fact" key={`${s.label}-${s.strong}`}>
                  <dt>{s.label}</dt>
                  <dd>{s.strong}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          {content.lede ? <p className="landing__lede">{content.lede}</p> : null}

          <div className="landing__actions">
            <a href={`tel:${siteConfig.business.phoneHref}`} className="btn btn--teal">
              Call now
            </a>
          </div>

          <LandingSections sections={content.sections} />

          {content.faq ? <LandingFaqList faq={content.faq} /> : null}

          {content.ctaCard ? (
            <aside className="landing__cta-card">
              <h2>{content.ctaCard.title}</h2>
              <p>{content.ctaCard.text}</p>
              <div className="landing__cta-card-actions">
                <a href={`tel:${siteConfig.business.phoneHref}`} className="btn btn--teal">
                  Call now
                </a>
              </div>
            </aside>
          ) : null}

          {content.related && content.related.items.length > 0 ? (
            <LandingRelatedList locale={locale} related={content.related} />
          ) : null}
        </div>
      </main>
    </>
  );
}

/** Content sections in the landing layout; also used below the results grid. */
export function LandingSections({ sections }: { sections: LandingSection[] }) {
  return (
    <>
      {sections.map((section, idx) => (
        <section className="landing__section" key={idx}>
          <h2 className="landing__section-title">{section.heading}</h2>
          {section.paragraphs?.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {section.list ? (
            <ul className="landing__list">
              {section.list.map((li) => (
                <li key={li}>{li}</li>
              ))}
            </ul>
          ) : null}
          {section.table ? (
            <div className="table-scroll">
              <table className="landing__table">
                <thead>
                  <tr>
                    {section.table.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row, i) => (
                    <tr key={i}>
                      {row.map((cell, j) => (
                        <td key={j}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
          {section.callout ? (
            <p className="landing__callout">{section.callout}</p>
          ) : null}
        </section>
      ))}
    </>
  );
}

export function LandingFaqList({ faq }: { faq: { title: string; items: LandingFaq[] } }) {
  return (
    <section className="landing__faq">
      <h2 className="landing__faq-title">{faq.title}</h2>
      <div className="faq__list">
        {faq.items.map((item) => (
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
    </section>
  );
}

export function LandingRelatedList({
  locale,
  related,
}: {
  locale: Locale;
  related: { title: string; items: LandingRelated[] };
}) {
  return (
    <section className="landing__related">
      <h2>{related.title}</h2>
      <ul className="landing__related-list">
        {related.items.map((r) => (
          <li key={r.path}>
            <Link href={localePath(locale, r.path)}>{r.label}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
