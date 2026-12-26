'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Dictionary } from '@/content/dictionaries';
import { localePath, type Locale } from '@/lib/i18n';
import { siteConfig } from '@/lib/site';

export function ProgramsSlider({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary['programs'];
}) {
  const [current, setCurrent] = useState(0);
  const slides = dict.slides;
  const priceHref = localePath(locale, '/duolingo-english-test-price-ethiopia');

  useEffect(() => {
    const id = window.setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [slides.length]);

  const goTo = (index: number) => {
    setCurrent((index + slides.length) % slides.length);
  };

  return (
    <section id="programs" className="programs" aria-labelledby="programs-title">
      <div className="programs__inner">
        <header className="programs__header">
          <p className="programs__label">{dict.label}</p>
          <h2 id="programs-title" className="programs__title">
            {dict.title}
          </h2>
          <p className="programs__subtitle">{dict.subtitle}</p>
        </header>

        <div
          className="programs__slider"
          onMouseEnter={() => {}}
          onFocus={() => {}}
        >
          <div className="programs__viewport">
            <div
              className="programs__track"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {slides.map((slide, i) => (
                <article
                  key={slide.exam}
                  className="programs__slide"
                  aria-hidden={i !== current}
                  inert={i !== current}
                >
                  <div className={`programs__card programs__card--${slide.statusKind}`}>
                    <div className="programs__logo-wrap">
                      <img
                        className="programs__logo"
                        src={slide.logo}
                        alt={slide.logoAlt}
                        width={220}
                        height={56}
                      />
                    </div>
                    <div className="programs__content">
                      <div className="programs__heading-row">
                        <h3 className={`programs__exam programs__exam--${slide.examClass}`}>
                          {slide.exam}
                        </h3>
                        <span
                          className={`programs__status programs__status--${slide.statusKind}`}
                        >
                          {slide.status}
                        </span>
                      </div>
                      <p className="programs__desc">{slide.desc}</p>
                      <div className="programs__tags">
                        {slide.tags.map((tag) => (
                          <span className="programs__tag" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                      {slide.actions === 'active' ? (
                        <div className="programs__actions">
                          <Link href={priceHref} className="btn btn--teal">
                            {dict.viewPrice}
                          </Link>
                          <a
                            href={siteConfig.telegram}
                            className="btn btn--outline"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {dict.book}
                          </a>
                        </div>
                      ) : null}
                      {slide.actions === 'interest' ? (
                        <a
                          href={siteConfig.telegram}
                          className="btn btn--outline"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {dict.interest}
                        </a>
                      ) : null}
                      {slide.actions === 'planned' ? (
                        <span className="btn btn--disabled" aria-disabled="true">
                          {dict.planned}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="programs__controls">
            <button
              className="programs__arrow"
              type="button"
              aria-label={dict.prev}
              onClick={() => goTo(current - 1)}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M12.5 15L7.5 10L12.5 5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div className="programs__dots" role="tablist" aria-label={dict.select}>
              {slides.map((slide, i) => (
                <button
                  key={slide.exam}
                  className={`programs__dot${i === current ? ' is-active' : ''}`}
                  type="button"
                  role="tab"
                  aria-selected={i === current}
                  aria-label={slide.exam}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>

            <button
              className="programs__arrow"
              type="button"
              aria-label={dict.next}
              onClick={() => goTo(current + 1)}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M7.5 15L12.5 10L7.5 5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
