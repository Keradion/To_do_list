import Link from 'next/link';
import type { Dictionary } from '@/content/dictionaries';
import { localePath, type Locale } from '@/lib/i18n';
import { siteConfig } from '@/lib/site';

export function PartnersPage({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary['partners'];
}) {
  return (
    <main className="partners">
      <div className="partners__inner">
        <header className="partners__header">
          <p className="partners__eyebrow">{dict.eyebrow}</p>
          <h1 className="partners__title">
            {dict.titleBefore}
            <span className="accent">{dict.titleAccent}</span>
          </h1>
          <p className="partners__credential">
            <img
              className="partners__credential-flag"
              src="/assets/flags/ethiopia.svg"
              alt=""
              width={21}
              height={15}
            />
            <span>{dict.credential}</span>
          </p>
          {dict.lede.map((p) => (
            <p className="partners__lede" key={p.slice(0, 40)}>
              {p}
            </p>
          ))}
        </header>

        <section className="partners__section" aria-labelledby="partners-audience-title">
          <h2 id="partners-audience-title" className="partners__section-title">
            {dict.audienceTitle}
          </h2>
          <ul className="partners__audience">
            {dict.audience.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="partners__text">{dict.audienceText}</p>
        </section>

        <section className="partners__section" aria-labelledby="partners-opportunity-title">
          <h2 id="partners-opportunity-title" className="partners__section-title">
            {dict.challengesTitle}
          </h2>
          <ul className="partners__list">
            {dict.challenges.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="partners__text">
            <strong>How Lingua helps:</strong> {dict.helps.replace(/^How Lingua helps:\s*/i, '')}
          </p>
        </section>

        <section className="partners__section" aria-labelledby="partners-brings-title">
          <h2 id="partners-brings-title" className="partners__section-title">
            {dict.bringsTitle}
          </h2>
          <ul className="partners__list">
            {dict.brings.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="partners__section" aria-labelledby="partners-benefits-title">
          <h2 id="partners-benefits-title" className="partners__section-title">
            {dict.whyTitle}
          </h2>
          <ul className="partners__list">
            {dict.why.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="partners__section" aria-labelledby="partners-steps-title">
          <h2 id="partners-steps-title" className="partners__section-title">
            {dict.stepsTitle}
          </h2>
          <ol className="partners__steps">
            {dict.steps.map((step, i) => (
              <li className="partners__step" key={step.title}>
                <span className="partners__step-num" aria-hidden="true">
                  {i + 1}
                </span>
                <div className="partners__step-body">
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <aside className="partners__cta" aria-labelledby="partners-cta-title">
          <h2 id="partners-cta-title" className="partners__cta-title">
            {dict.ctaTitle}
          </h2>
          <p className="partners__cta-text">{dict.ctaText}</p>
          <div className="partners__cta-actions">
            <a
              href={siteConfig.telegram}
              className="btn btn--teal"
              target="_blank"
              rel="noopener noreferrer"
            >
              {dict.ctaTelegram}
            </a>
            <Link href={`${localePath(locale, '/')}#programs`} className="btn btn--outline">
              {dict.ctaPrograms}
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
