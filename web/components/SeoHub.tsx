import Link from 'next/link';
import { localePath, type Locale } from '@/lib/i18n';

const links = [
  { href: '/duolingo-english-test-ethiopia', label: 'Duolingo English Test in Ethiopia (2026)' },
  { href: '/duolingo-english-test-price-ethiopia', label: 'Duolingo English Test price in Ethiopia' },
  { href: '/duolingo-test-center-addis-ababa', label: 'Duolingo English Test Center' },
  { href: '/duolingo-test-preparation', label: 'DET preparation' },
  { href: '/duolingo-test-materials', label: 'DET materials & practice' },
  { href: '/duolingo-vs-ielts-vs-toefl-ethiopia', label: 'Duolingo vs IELTS vs TOEFL in Ethiopia' },
  { href: '/duolingo-vs-ielts', label: 'Duolingo vs IELTS' },
  { href: '/duolingo-vs-toefl', label: 'Duolingo vs TOEFL' },
  { href: '/ielts-in-ethiopia', label: 'IELTS in Ethiopia' },
  { href: '/toefl-in-ethiopia', label: 'TOEFL exam price in Ethiopia' },
  { href: '/blog/duolingo-english-test-score-chart-cefr', label: 'Duolingo English Test score chart' },
  { href: '/faq', label: 'Duolingo English Test FAQ' },
  { href: '/blog', label: 'DET guides & blog' },
];

const copy = {
  en: {
    eyebrow: 'Guides',
    title: 'Explore Duolingo English Test resources',
    text: 'Guides for Duolingo English Test, Duolingo English Test Center, Duolingo test price in Ethiopia, and exam comparisons.',
  },
};

export function SeoHub({ locale }: { locale: Locale }) {
  const t = copy[locale] || copy.en;
  return (
    <section className="landing landing--hub" aria-labelledby="seo-hub-title">
      <div className="landing__inner">
        <header className="landing__section landing__section--hub">
          <p className="landing__eyebrow">{t.eyebrow}</p>
          <h2 id="seo-hub-title" className="landing__section-title">
            {t.title}
          </h2>
          <p>{t.text}</p>
        </header>
        <ul className="landing__related-list">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={localePath(locale, l.href)}>{l.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
