import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { getBlogPosts, type BlogTopic } from '@/content/blog/registry';
import { isLocale, localePath, type Locale } from '@/lib/i18n';
import { detPricing } from '@/lib/site';
import { buildMetadata } from '@/lib/seo';

const topics: { id: BlogTopic; title: string; intro: string }[] = [
  {
    id: 'prepare',
    title: 'Prepare for the Duolingo English Test',
    intro:
      'How the one-hour adaptive test works, how to prepare for it from Ethiopia, and what your score means on the CEFR scale. Start here if you are taking the test for the first time.',
  },
  {
    id: 'universities',
    title: 'University score requirements',
    intro:
      'Which universities accept the Duolingo English Test and the scores they ask for. Our university guides are based on official admissions pages, checked in December 2026.',
  },
  {
    id: 'study-abroad',
    title: 'Study abroad from Ethiopia',
    intro:
      'A step-by-step plan for Ethiopian students, from your university shortlist and English test to applications, visas and travel.',
  },
];

const guides = [
  {
    path: '/duolingo-english-test-price-ethiopia',
    label: 'Duolingo English Test price in Ethiopia',
    text: `${detPricing.testOnlyLabel} for the official test, paid in dollars for you.`,
  },
  {
    path: '/duolingo-english-test-ethiopia',
    label: 'How to take the Duolingo English Test in Ethiopia',
    text: 'Every step, from booking to sending your result.',
  },
  {
    path: '/duolingo-test-center-addis-ababa',
    label: 'Duolingo English Test center in Addis Ababa',
    text: 'A prepared room in Bole with backup power and reliable internet.',
  },
  {
    path: '/duolingo-test-preparation',
    label: 'Duolingo English Test preparation',
    text: '1:1 coaching on the question types that cost you points.',
  },
  {
    path: '/duolingo-test-materials',
    label: 'Duolingo English Test practice materials',
    text: 'Free official practice and a weekly study plan.',
  },
  {
    path: '/duolingo-vs-ielts-vs-toefl-ethiopia',
    label: 'Duolingo vs IELTS vs TOEFL in Ethiopia',
    text: 'Price, format and which test to take.',
  },
  {
    path: '/faq',
    label: 'Duolingo English Test FAQ',
    text: 'Quick answers about price, results and booking.',
  },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) return {};
  const locale = localeParam as Locale;
  return buildMetadata({
    title: 'Duolingo English Test Blog for Ethiopian Students | Lingua',
    description:
      'Duolingo English Test guides for Ethiopian students: preparation, scores, universities in the USA, Canada, and Europe, test format, and study abroad.',
    path: '/blog',
    locale,
  });
}

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const posts = getBlogPosts(locale);

  return (
    <>
      <Breadcrumbs
        items={[
          { name: 'Home', url: localePath(locale, '/') },
          { name: 'Blog', url: localePath(locale, '/blog') },
        ]}
      />
      <main className="blog">
        <div className="blog__index-inner">
          <header className="blog__index-header">
            <p className="blog__eyebrow">Lingua blog</p>
            <h1 className="blog__index-title">Duolingo English Test Guides for Ethiopian Students</h1>
            <p className="blog__index-subtitle">
              Clear guidance on Duolingo English Test preparation, scores, university requirements and
              study abroad, written by the Lingua team in Addis Ababa from our work with students
              since 2022.
            </p>
          </header>
          {topics.map((topic) => {
            const topicPosts = posts.filter((p) => p.topic === topic.id);
            if (topicPosts.length === 0) return null;
            return (
              <section
                key={topic.id}
                className="blog__topic"
                aria-labelledby={`topic-${topic.id}`}
              >
                <h2 id={`topic-${topic.id}`} className="blog__topic-title">
                  {topic.title}
                </h2>
                <p className="blog__topic-intro">{topic.intro}</p>
                <div className="blog__grid">
                  {topicPosts.map((post) => (
                    <Link
                      key={post.slug}
                      href={localePath(locale, `/blog/${post.slug}`)}
                      className="blog__card"
                    >
                      <time dateTime={post.dateModified ?? post.datePublished}>
                        {post.dateModified ?? post.datePublished}
                      </time>
                      <h3>{post.title}</h3>
                      <p>{post.description}</p>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
          <section className="blog__topic" aria-labelledby="topic-guides">
            <h2 id="topic-guides" className="blog__topic-title">
              More Duolingo English Test guides
            </h2>
            <ul className="blog__guides">
              {guides.map((g) => (
                <li key={g.path}>
                  <Link href={localePath(locale, g.path)}>{g.label}</Link>
                  {g.text}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </>
  );
}
