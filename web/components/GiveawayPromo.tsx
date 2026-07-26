import Link from 'next/link';
import type { Dictionary } from '@/content/dictionaries';
import { localePath, type Locale } from '@/lib/i18n';

export function GiveawayPromo({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary['giveawayHome'];
}) {
  return (
    <section id="free-det" className="giveaway" aria-labelledby="giveaway-title">
      <div className="giveaway__inner">
        <div className="giveaway__promo">
          <p className="giveaway__label">{dict.label}</p>
          <h2 id="giveaway-title" className="giveaway__title">
            {dict.titleBefore}
            <span className="accent">{dict.titleAccent}</span>
            {dict.titleAfter}
          </h2>
          {dict.paragraphs.map((p) => (
            <p className="giveaway__desc" key={p.slice(0, 24)}>
              {p}
            </p>
          ))}
        </div>

        <aside className="giveaway__guide" aria-labelledby="giveaway-guide-title">
          <h3 id="giveaway-guide-title" className="giveaway__guide-title">
            {dict.guideTitle}
          </h3>
          <p className="giveaway__guide-subtitle">{dict.guideSubtitle}</p>

          <ol className="giveaway__guide-steps">
            {dict.steps.map((step, i) => (
              <li className="giveaway__guide-step" key={step.title}>
                <span className="giveaway__guide-num" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="giveaway__cta-wrap">
            <Link href={localePath(locale, '/giveaway')} className="btn btn--teal">
              {dict.cta}
            </Link>
            <p className="giveaway__cta-note">{dict.note}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
