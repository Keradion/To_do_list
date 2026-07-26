'use client';

import { useEffect, useState } from 'react';
import type { Dictionary } from '@/content/dictionaries';
import { siteConfig } from '@/lib/site';

const STORAGE_KEY = 'lingua-peer-card-dismissed';
const DISMISS_DAYS = 14;
const SCROLL_TRIGGER = 420;

function isDismissed() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const until = Number(raw);
    if (!Number.isFinite(until)) return false;
    if (Date.now() > until) {
      localStorage.removeItem(STORAGE_KEY);
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function persistDismiss() {
  try {
    const until = Date.now() + DISMISS_DAYS * 24 * 60 * 60 * 1000;
    localStorage.setItem(STORAGE_KEY, String(until));
  } catch {
    /* ignore */
  }
}

export function PeerCard({ dict }: { dict: Dictionary['peer'] }) {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    if (isDismissed()) return;
    setMounted(true);

    const onScroll = () => {
      if (window.scrollY < SCROLL_TRIGGER) return;
      window.removeEventListener('scroll', onScroll);
      setHidden(false);
      requestAnimationFrame(() => setVisible(true));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const hide = () => {
    persistDismiss();
    setClosing(true);
    setVisible(false);
    window.setTimeout(() => {
      setHidden(true);
      setClosing(false);
      setMounted(false);
    }, 450);
  };

  if (!mounted || hidden) return null;

  return (
    <aside
      className={`peer-card${visible ? ' is-visible' : ''}${closing ? ' is-closing' : ''}`}
      role="dialog"
      aria-labelledby="peer-card-title"
      aria-describedby="peer-card-text"
      aria-hidden={!visible}
    >
      <button
        type="button"
        className="peer-card__close"
        aria-label={dict.close}
        onClick={hide}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6 6l12 12M18 6L6 18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>
      <p className="peer-card__eyebrow">
        <span className="peer-card__eyebrow-dot" aria-hidden="true" />
        {dict.eyebrow}
      </p>
      <h2 id="peer-card-title" className="peer-card__title">
        {dict.titleBefore}
        <span className="accent">{dict.titleAccent}</span>
      </h2>
      <p id="peer-card-text" className="peer-card__text">
        {dict.text}
      </p>
      <ul className="peer-card__steps" aria-label="What peers can help with">
        {dict.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ul>
      <div className="peer-card__actions">
        <a
          href={siteConfig.telegramSupport}
          className="btn btn--teal"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => persistDismiss()}
        >
          {dict.cta}
        </a>
        <button type="button" className="peer-card__dismiss" onClick={hide}>
          {dict.dismiss}
        </button>
      </div>
    </aside>
  );
}
