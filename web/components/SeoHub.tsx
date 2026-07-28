import Link from 'next/link';
import { localePath, type Locale } from '@/lib/i18n';

const links = [
  { href: '/duolingo-english-test-ethiopia', label: 'Duolingo English Test in Ethiopia' },
  { href: '/duolingo-test-center-addis-ababa', label: 'DET test center — Addis Ababa' },
  { href: '/duolingo-english-test-price-ethiopia', label: 'DET price in Birr (Ethiopia)' },
  { href: '/duolingo-test-preparation', label: 'DET preparation' },
  { href: '/duolingo-test-materials', label: 'DET materials & practice' },
  { href: '/duolingo-vs-ielts', label: 'Duolingo vs IELTS' },
  { href: '/duolingo-vs-toefl', label: 'Duolingo vs TOEFL' },
  { href: '/ielts-in-ethiopia', label: 'IELTS in Ethiopia' },
  { href: '/toefl-in-ethiopia', label: 'TOEFL in Ethiopia' },
  { href: '/blog', label: 'DET guides & blog' },
];

const copy = {
  en: {
    eyebrow: 'Guides',
    title: 'Explore Duolingo English Test resources',
    text: 'Deep guides for students searching for Duolingo English Test prep, price, test centers, and comparisons in Ethiopia.',
  },
  am: {
    eyebrow: 'መመሪያዎች',
    title: 'የዱኦሊንጎ እንግሊዝኛ ፈተና ሀብቶችን ያስሱ',
    text: 'በኢትዮጵያ ለDET ዝግጅት፣ ዋጋ፣ የፈተና ክፍል እና ንጽጽሮች የሚያገለግሉ ጥልቅ መመሪያዎች።',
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
