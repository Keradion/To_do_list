import type { Dictionary } from '@/content/dictionaries';
import { siteConfig } from '@/lib/site';

const icons: Record<string, string> = {
  purchase: '/assets/icons/service-purchase.svg',
  room: '/assets/icons/service-room.svg',
};

export function Services({ dict }: { dict: Dictionary['services'] }) {
  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="services__inner">
        <header className="services__header">
          <p className="services__label">{dict.label}</p>
          <h2 id="services-title" className="services__title">
            {dict.titleBefore}
            <span className="accent">{dict.titleAccent}</span>
            {dict.titleAfter}
          </h2>
          <p className="services__subtitle">{dict.subtitle}</p>
        </header>

        <div className="services__grid">
          {dict.cards.map((card) => (
            <article
              key={card.kind}
              className={`services__card services__card--${card.kind}`}
            >
              <div
                className={`services__visual${card.kind === 'prep' ? ' services__visual--prep' : ''}`}
                aria-hidden={card.kind !== 'prep' ? true : undefined}
              >
                {card.kind === 'prep' ? (
                  <img
                    className="services__det-logo"
                    src="/assets/logos/duolingo.png"
                    alt="Duolingo English Test logo"
                    width={180}
                    height={30}
                  />
                ) : (
                  <img
                    className="services__icon"
                    src={icons[card.kind]}
                    alt=""
                    width={88}
                    height={88}
                  />
                )}
              </div>
              <div className="services__body">
                <span className="services__badge">{card.badge}</span>
                <h3 className="services__name">{card.name}</h3>
                {'hook' in card && card.hook ? (
                  <p className="services__hook">{card.hook}</p>
                ) : null}
                {'speedFast' in card && card.speedFast ? (
                  <p className="services__speed" aria-label={card.speedAria}>
                    <span className="services__speed-fast">
                      <strong>{card.speedFast}</strong> {card.speedFastLabel}
                    </span>
                    <span className="services__speed-vs">{card.speedVs}</span>
                    <span className="services__speed-std">
                      <strong>{card.speedStd}</strong> {card.speedStdLabel}
                    </span>
                  </p>
                ) : null}
                <p className="services__desc">{card.desc}</p>
                <ul className="services__features">
                  {card.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="services__cta">
          <div className="services__cta-primary">
            <a
              href={siteConfig.telegram}
              className="btn btn--teal"
              target="_blank"
              rel="noopener noreferrer"
            >
              {dict.cta}
            </a>
            {dict.ctaNote ? <p className="services__cta-note">{dict.ctaNote}</p> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
