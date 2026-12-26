import Link from 'next/link';
import type { Dictionary } from '@/content/dictionaries';
import {
  allTestimonials,
  formatViewAllLabel,
  googleReviewsUrl,
  testimonialsAggregate,
  type Testimonial,
} from '@/lib/testimonials';
import { localePath, type Locale } from '@/lib/i18n';
import { siteConfig } from '@/lib/site';

function Stars({ rating, label }: { rating: number; label: string }) {
  return (
    <p className="testimonials__stars" role="img" aria-label={label.replace('{n}', String(rating))}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < rating ? 'is-on' : ''} aria-hidden="true">
          ★
        </span>
      ))}
    </p>
  );
}

export function TestimonialsGrid({
  locale,
  dict,
  items,
  showMore = false,
  pageMode = false,
  totalCount = allTestimonials.length,
}: {
  locale: Locale;
  dict: Dictionary['testimonials'];
  items: Testimonial[];
  showMore?: boolean;
  pageMode?: boolean;
  totalCount?: number;
}) {
  const remaining = Math.max(0, totalCount - items.length);
  const showViewAll = showMore && remaining > 0;
  const viewAllLabel = formatViewAllLabel(dict.viewMore, totalCount);

  /** On the standalone page this heading is the page h1. */
  const Heading = pageMode ? 'h1' : 'h2';

  return (
    <section
      id={pageMode ? undefined : 'testimonials'}
      className={`testimonials${pageMode ? ' testimonials--page' : ''}`}
      aria-labelledby="testimonials-title"
    >
      <div className="testimonials__inner">
        <header className={pageMode ? 'testimonials__page-header' : 'testimonials__header'}>
          {pageMode ? (
            <p className="testimonials__label">
              <Link href={localePath(locale, '/')}>{dict.back}</Link>
            </p>
          ) : (
            <p className="testimonials__label">{dict.label}</p>
          )}
          <p className="testimonials__verified">
            <span className="testimonials__rating-num">{dict.ratingValue}</span>
            <span aria-hidden="true"> · </span>
            {formatViewAllLabel(
              dict.reviewCountLabel,
              testimonialsAggregate.reviewCount
            )}
            <span aria-hidden="true"> · </span>
            {dict.verified}
          </p>
          <Heading id="testimonials-title" className="testimonials__title">
            {pageMode ? dict.pageTitleBefore : dict.titleBefore}
            <span className="accent">
              {pageMode ? dict.pageTitleAccent : dict.titleAccent}
            </span>
            {pageMode ? dict.pageTitleAfter : dict.titleAfter}
          </Heading>
          <p className="testimonials__subtitle">{dict.subtitle}</p>
        </header>

        <ul className="testimonials__grid">
          {items.map((item) => {
            const quote = item.quoteEn;
            return (
              <li key={item.id}>
                <article className="testimonials__card">
                  {item.featured ? (
                    <p className="testimonials__badge">{dict.topReview}</p>
                  ) : null}
                  <Stars rating={item.rating} label={dict.starsAria} />
                  {typeof item.score === 'number' ? (
                    <p className="testimonials__score">
                      {dict.scoreLabel} <strong>{item.score}</strong>
                      <span>/160</span>
                    </p>
                  ) : null}
                  <blockquote className="testimonials__quote">
                    <p>“{quote}”</p>
                  </blockquote>
                  <p className="testimonials__name">{item.name}</p>
                </article>
              </li>
            );
          })}
        </ul>

        <div className="testimonials__cta">
          {showViewAll ? (
            <Link
              href={localePath(locale, '/testimonials')}
              className="btn btn--teal"
              aria-label={viewAllLabel}
            >
              {viewAllLabel}
            </Link>
          ) : null}
          <a
            href={googleReviewsUrl}
            className={`btn ${showViewAll || pageMode ? 'btn--outline' : 'btn--teal'}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {dict.googleCta}
          </a>
          {pageMode ? (
            <a
              href={siteConfig.telegram}
              className="btn btn--teal"
              target="_blank"
              rel="noopener noreferrer"
            >
              {dict.book}
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
