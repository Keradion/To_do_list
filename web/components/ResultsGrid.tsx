'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import type { Dictionary } from '@/content/dictionaries';
import { allResults, formatViewAllLabel, type ResultItem } from '@/lib/results';
import { localePath, type Locale } from '@/lib/i18n';
import { siteConfig } from '@/lib/site';

export function ResultsGrid({
  locale,
  dict,
  items,
  showMore = false,
  pageMode = false,
  totalCount = allResults.length,
}: {
  locale: Locale;
  dict: Dictionary['results'];
  items: ResultItem[];
  showMore?: boolean;
  pageMode?: boolean;
  totalCount?: number;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [preview, setPreview] = useState<{ src: string; caption: string } | null>(null);

  const remaining = Math.max(0, totalCount - items.length);
  const showViewAll = showMore && remaining > 0;
  const viewAllLabel = formatViewAllLabel(dict.viewMore, totalCount);

  const open = (item: ResultItem) => {
    const caption = locale === 'am' ? item.captionAm : item.captionEn;
    const src = `/assets/results/${item.image}.jpg`;
    setPreview({ src, caption });
    dialogRef.current?.showModal();
  };

  const close = () => {
    dialogRef.current?.close();
    setPreview(null);
  };

  return (
    <section
      id={pageMode ? undefined : 'results'}
      className={`results${pageMode ? ' results--page' : ''}`}
      aria-labelledby="results-title"
    >
      <div className="results__inner">
        <header className="results__header">
          {pageMode ? (
            <p className="results__label">
              <Link href={localePath(locale, '/')}>{dict.back}</Link>
            </p>
          ) : (
            <p className="results__label">{dict.label}</p>
          )}
          {!pageMode ? <p className="results__verified">{dict.verified}</p> : null}
          <h2 id="results-title" className="results__title">
            {pageMode ? dict.pageTitleBefore : dict.titleBefore}
            <span className="accent">
              {pageMode ? dict.pageTitleAccent : dict.titleAccent}
            </span>
            {pageMode ? dict.pageTitleAfter : dict.titleAfter}
          </h2>
          <p className="results__subtitle">{dict.subtitle}</p>
        </header>

        <ul className="results__grid">
          {items.map((item) => {
            const date = locale === 'am' ? item.dateAm : item.dateEn;
            return (
              <li key={item.id}>
                <article className="results__card">
                  <button
                    type="button"
                    className="results__media"
                    aria-label={`View ${item.name} certificate, score ${item.score}`}
                    onClick={() => open(item)}
                  >
                    <picture>
                      <source
                        srcSet={`/assets/results/${item.image}.webp`}
                        type="image/webp"
                      />
                      <img
                        className="results__img"
                        src={`/assets/results/${item.image}.jpg`}
                        alt={`Official DET certificate showing overall score ${item.score}`}
                        width={612}
                        height={333}
                        loading="lazy"
                      />
                    </picture>
                    <span className="results__zoom" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                        <path
                          d="M20 20l-3.5-3.5M11 8v6M8 11h6"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                      {dict.view}
                    </span>
                  </button>
                  <div className="results__body">
                    <div className="results__score-row">
                      <p className="results__score">
                        {item.score}
                        <span>/160</span>
                      </p>
                      <p className="results__cefr">{item.cefr}</p>
                    </div>
                    <p className="results__level">{item.level}</p>
                    <div className="results__meta">
                      <span className="results__name">{item.name}</span>
                      <span className="results__dot" aria-hidden="true" />
                      <span className="results__exam">{item.exam}</span>
                      <span className="results__dot" aria-hidden="true" />
                      <span>{date}</span>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        <p className="results__note">{dict.note}</p>

        <div className="results__cta">
          {showViewAll ? (
            <Link
              href={localePath(locale, '/results')}
              className="btn btn--teal"
              aria-label={viewAllLabel}
            >
              {viewAllLabel}
            </Link>
          ) : null}
          <a
            href={siteConfig.telegram}
            className={`btn ${showViewAll ? 'btn--outline' : 'btn--teal'}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {dict.book}
          </a>
        </div>
      </div>

      <dialog
        className="results-dialog"
        ref={dialogRef}
        aria-label="Certificate preview"
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
      >
        <div className="results-dialog__inner">
          <button
            type="button"
            className="results-dialog__close"
            aria-label={dict.dialogClose}
            onClick={close}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
          {preview ? (
            <>
              <img
                className="results-dialog__img"
                src={preview.src}
                alt={preview.caption}
                width={1224}
                height={665}
              />
              <p className="results-dialog__caption">{preview.caption}</p>
            </>
          ) : null}
        </div>
      </dialog>
    </section>
  );
}
