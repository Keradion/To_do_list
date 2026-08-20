import Link from 'next/link';
import type { Dictionary } from '@/content/dictionaries';
import { localePath, type Locale } from '@/lib/i18n';
import { siteConfig, partnerNetwork } from '@/lib/site';

export function Footer({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary['footer'];
}) {
  const b = siteConfig.business;
  return (
    <footer className="footer">
      <div className="footer__inner">
        <Link href={localePath(locale, '/')} className="logo" aria-label="Lingua home">
          <img
            className="logo__img"
            src="/assets/logos/lingua-nav.svg"
            alt="Lingua"
            width={148}
            height={38}
          />
        </Link>
        <p className="footer__tagline">{dict.tagline}</p>
        <p className="footer__partner-network">{partnerNetwork.statement}</p>
        <address className="footer__nap">
          <span className="footer__nap-line">
            <strong>{siteConfig.name}</strong> · {b.streetAddress}, {b.locality}, {b.countryName}
          </span>
          <span className="footer__nap-line">
            {b.phone ? (
              <>
                <a href={`tel:${b.phoneHref}`}>{b.phone}</a>
                <span aria-hidden="true"> · </span>
              </>
            ) : null}
            <a href={`mailto:${b.email}`}>{b.email}</a>
            <span aria-hidden="true"> · </span>
            <a href={siteConfig.telegram} target="_blank" rel="noopener noreferrer">
              {siteConfig.telegramHandle}
            </a>
            <span aria-hidden="true"> · </span>
            <a href={siteConfig.telegramChannel} target="_blank" rel="noopener noreferrer">
              {siteConfig.telegramChannelHandle}
            </a>
          </span>
        </address>
        <p className="footer__partner">
          {dict.partnerPrompt}{' '}
          <Link href={localePath(locale, '/partners')}>{dict.partnerLink}</Link>
          <span aria-hidden="true"> · </span>
          <Link href="/sitemap.xml">Sitemap</Link>
        </p>
      </div>
    </footer>
  );
}
