import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BlogPostView } from '@/components/BlogPostView';
import { getBlogPost, getBlogSlugs } from '@/content/blog/registry';
import { isLocale, type Locale } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of ['en'] as const) {
    for (const slug of getBlogSlugs()) {
      params.push({ locale, slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam)) return {};
  const locale = localeParam as Locale;
  const post = getBlogPost(locale, slug);
  if (!post) return {};
  return buildMetadata({
    title: post.metaTitle ?? `${post.title} | Lingua`,
    description: post.description,
    path: `/blog/${slug}`,
    locale,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const post = getBlogPost(locale, slug);
  if (!post) notFound();
  return <BlogPostView locale={locale} post={post} />;
}
