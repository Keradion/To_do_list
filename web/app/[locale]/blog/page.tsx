import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { getBlogPosts } from '@/content/blog/registry';
import { isLocale, localePath, type Locale } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) return {};
  const locale = localeParam as Locale;
  return buildMetadata({
    title: 'Blog — Duolingo English Test guides | Lingua Ethiopia',
    description:
      'Guides for Ethiopian students on Duolingo English Test prep, scores, universities, format, and study-abroad checklists.',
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
            <h1 className="blog__index-title">Duolingo English Test guides for Ethiopia</h1>
            <p className="blog__index-subtitle">
              Practical articles on prep, scores, universities, and study-abroad logistics — written for
              students in Addis Ababa.
            </p>
          </header>
          <div className="blog__grid">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={localePath(locale, `/blog/${post.slug}`)}
                className="blog__card"
              >
                <time dateTime={post.datePublished}>{post.datePublished}</time>
                <h2>{post.title}</h2>
                <p>{post.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
