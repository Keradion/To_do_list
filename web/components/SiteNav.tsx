'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { Dictionary } from '@/content/dictionaries';
import { localePath, switchLocalePath, type Locale } from '@/lib/i18n';
import { siteConfig } from '@/lib/site';
import { InfoBar } from '@/components/InfoBar';

type NavDict = Dictionary['nav'];

export function SiteNav({ locale, dict }: { locale: Locale; dict: NavDict }) {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const home = localePath(locale, '/');
  const partners = localePath(locale, '/partners');
  const results = localePath(locale, '/results');
  const testimonials = localePath(locale, '/testimonials');

  const isHome =
    pathname === home ||
    pathname === `/${locale}` ||
    (locale === 'en' && (pathname === '/' || pathname === '/en'));

  const servicesHref = isHome ? '#services' : `${home}#services`;
  const programsHref = isHome ? '#programs' : `${home}#programs`;
  const giveawayHref = isHome ? '#free-det' : `${home}#free-det`;
  const resultsHref = isHome ? '#results' : results;
  const testimonialsHref = isHome ? '#testimonials' : testimonials;
  const contactHref = siteConfig.telegram;

  const enHref = switchLocalePath(locale, 'en', pathname);
  const amHref = switchLocalePath(locale, 'am', pathname);

  const close = () => setOpen(false);

  useEffect(() => {
    document.body.classList.toggle('nav-open', open);
    return () => document.body.classList.remove('nav-open');
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="nav">
      <InfoBar />
      <div className="nav__inner">
        <Link href={home} className="logo" aria-label={dict.homeAria} onClick={close}>
          <img
            className="logo__img"
            src="/assets/logos/lingua-nav.svg"
            alt="Lingua"
            width={148}
            height={38}
          />
        </Link>

        <nav aria-label={dict.ariaMain}>
          <ul className="nav__links">
            <li>
              <a href={servicesHref}>{dict.services}</a>
            </li>
            <li>
              <a href={programsHref}>{dict.programs}</a>
            </li>
            <li>
              <Link href={resultsHref}>{dict.results}</Link>
            </li>
            <li>
              <Link href={testimonialsHref}>{dict.testimonials}</Link>
            </li>
            <li>
              <a href={giveawayHref}>{dict.giveaway}</a>
            </li>
            <li>
              <Link href={partners}>{dict.partners}</Link>
            </li>
          </ul>
        </nav>

        <div className="nav__actions">
          <div className="lang-switch" aria-label={dict.ariaLang}>
            <Link
              href={enHref}
              className={`lang-switch__link${locale === 'en' ? ' is-active' : ''}`}
              lang="en"
              hrefLang="en"
              aria-current={locale === 'en' ? 'page' : undefined}
            >
              EN
            </Link>
            <Link
              href={amHref}
              className={`lang-switch__link${locale === 'am' ? ' is-active' : ''}`}
              lang="am"
              hrefLang="am"
              aria-current={locale === 'am' ? 'page' : undefined}
            >
              አማ
            </Link>
          </div>
          <a
            href={contactHref}
            className="btn btn--teal nav__cta--desktop"
            target="_blank"
            rel="noopener noreferrer"
          >
            {dict.book}
          </a>
        </div>

        <button
          className="nav__toggle"
          type="button"
          aria-label={dict.openMenu}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <nav
        id="mobile-nav"
        className={`nav__mobile${open ? ' is-open' : ''}`}
        aria-label={dict.ariaMobile}
      >
        <a href={servicesHref} onClick={close}>
          {dict.services}
        </a>
        <a href={programsHref} onClick={close}>
          {dict.programs}
        </a>
        <Link href={resultsHref} onClick={close}>
          {dict.results}
        </Link>
        <Link href={testimonialsHref} onClick={close}>
          {dict.testimonials}
        </Link>
        <a href={giveawayHref} onClick={close}>
          {dict.giveaway}
        </a>
        <Link href={partners} onClick={close}>
          {dict.partners}
        </Link>
        <div className="lang-switch" aria-label={dict.ariaLang}>
          <Link
            href={enHref}
            className={`lang-switch__link${locale === 'en' ? ' is-active' : ''}`}
            lang="en"
            hrefLang="en"
            onClick={close}
          >
            EN
          </Link>
          <Link
            href={amHref}
            className={`lang-switch__link${locale === 'am' ? ' is-active' : ''}`}
            lang="am"
            hrefLang="am"
            onClick={close}
          >
            አማ
          </Link>
        </div>
        <a
          href={contactHref}
          className="btn btn--teal"
          target="_blank"
          rel="noopener noreferrer"
          onClick={close}
        >
          {dict.book}
        </a>
      </nav>
    </header>
  );
}
