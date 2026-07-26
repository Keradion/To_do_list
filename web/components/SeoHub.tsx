import Link from 'next/link';
import { localePath, type Locale } from '@/lib/i18n';

const links = [
  { href: '/duolingo-english-test-ethiopia', label: 'Duolingo English Test in Ethiopia' },
  { href: '/duolingo-test-center-addis-ababa', label: 'DET test center — Addis Ababa' },
  { href: '/duolingo-english-test-price-ethiopia', label: 'DET price in Ethiopia' },
  { href: '/duolingo-test-preparation', label: 'DET preparation' },
  { href: '/duolingo-test-materials', label: 'DET materials & practice' },
  { href: '/duolingo-vs-ielts', label: 'Duolingo vs IELTS' },
  { href: '/duolingo-vs-toefl', label: 'Duolingo vs TOEFL' },
  { href: '/ielts-in-ethiopia', label: 'IELTS in Ethiopia' },
  { href: '/toefl-in-ethiopia', label: 'TOEFL in Ethiopia' },
  { href: '/blog', label: 'DET guides & blog' },
];

export function SeoHub({ locale }: { locale: Locale }) {
  return (
    <section className="landing" aria-labelledby="seo-hub-title" style={{ paddingTop: 0 }}>
      <div className="landing__inner">
        <header className="landing__section" style={{ marginTop: 0 }}>
          <p className="landing__eyebrow">Guides</p>
          <h2 id="seo-hub-title" className="landing__section-title">
            Explore Duolingo English Test resources
          </h2>
          <p>
            Deep guides for students searching for Duolingo English Test prep, price, test centers,
            and comparisons in Ethiopia.
          </p>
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
