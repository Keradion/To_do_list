import Image from 'next/image';
import Link from 'next/link';
import type { Dictionary } from '@/content/dictionaries';
import { localePath, type Locale } from '@/lib/i18n';
import { siteConfig, partnerNetwork } from '@/lib/site';

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary['hero'] }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__pattern" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />

      <div className="hero__inner">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            <span className="hero__badge-text">
              {dict.badge}{' '}
              <span className="hero__badge-place">
                {dict.badgePlace}
                <img
                  className="hero__badge-flag"
                  src="/assets/flags/ethiopia.svg"
                  alt=""
                  width={21}
                  height={15}
                />
              </span>
            </span>
          </div>

          <h1 id="hero-title" className="hero__title">
            {dict.titleBefore}
            <span className="accent">{dict.titleAccent}</span>
            {dict.titleAfter}
          </h1>

          <p className="hero__subtitle">{dict.subtitle}</p>

          <div className="hero__actions">
            <div className="hero__cta-primary">
              <a href={`tel:${siteConfig.business.phoneHref}`} className="btn btn--teal">
                Call now
              </a>
            </div>
          </div>

          {dict.proof ? (
            <p className="hero__proof">
              {partnerNetwork.profileUrl ? (
                <a
                  href={partnerNetwork.profileUrl}
                  className="hero__link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {dict.proof}
                </a>
              ) : (
                dict.proof
              )}
            </p>
          ) : null}

          <div className="hero__trust">
            {dict.stats.map((stat) => (
              <div className="hero__stat" key={stat.strong}>
                <strong>{stat.strong}</strong>
                <span>
                  {'href' in stat && typeof (stat as { href?: string }).href === 'string' ? (
                    <a href={(stat as { href: string }).href} className="hero__link">
                      {stat.text}
                    </a>
                  ) : (
                    stat.text
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>

        <aside className="hero__visual" aria-label={dict.examsAria}>
          <div className="hero__exams">
            <a href="#programs" className="hero__exam hero__exam--featured">
              <Image
                className="hero__exam-logo hero__exam-logo--det"
                src="/assets/logos/duolingo.png"
                alt="Duolingo English Test"
                width={320}
                height={53}
                priority
              />
            </a>
            <div className="hero__exams-row">
              <a href="#programs" className="hero__exam">
                <Image
                  className="hero__exam-logo"
                  src="/assets/logos/toefl.svg"
                  alt="TOEFL iBT"
                  width={140}
                  height={40}
                />
              </a>
              <a href="#programs" className="hero__exam">
                <Image
                  className="hero__exam-logo"
                  src="/assets/logos/ielts.svg"
                  alt="IELTS"
                  width={140}
                  height={40}
                />
              </a>
            </div>
          </div>
          <p className="hero__float">
            <a href="#results" className="hero__float-link">
              {dict.pathLink}
            </a>
          </p>
        </aside>
      </div>
    </section>
  );
}
