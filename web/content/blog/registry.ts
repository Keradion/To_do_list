import type { Locale } from '@/lib/i18n';
import { blogEn } from './en';

export type BlogPost = {
  slug: string;
  title: string;
  /** Optional shorter SERP title; defaults to `{title} | Lingua`. */
  metaTitle?: string;
  description: string;
  datePublished: string;
  readingMinutes: number;
  eyebrow: string;
  intro: string;
  sourceLink?: { label: string; href: string };
  sections: {
    heading?: string;
    paragraphs?: string[];
    list?: string[];
    listOrdered?: boolean;
    table?: { headers: string[]; rows: string[][] };
    quote?: string;
    callout?: string;
  }[];
  ctaCard: { title: string; text: string; primary: string; secondary: string };
  related: { label: string; path?: string; href?: string }[];
};

/** English-language blog content. */
export function getBlogPosts(_locale: Locale): BlogPost[] {
  return blogEn;
}

export function getBlogPost(locale: Locale, slug: string): BlogPost | undefined {
  return getBlogPosts(locale).find((p) => p.slug === slug);
}

export function getBlogSlugs(): string[] {
  return blogEn.map((p) => p.slug);
}
