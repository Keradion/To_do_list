import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site';

/** Explicit allow for major AI search / fetch crawlers (retrieval, not only training). */
const aiAgents = [
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  'Google-Extended',
  'ClaudeBot',
  'anthropic-ai',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'meta-externalagent',
  'Applebot-Extended',
  'Bytespider',
  'CCBot',
  'Amazonbot',
  'cohere-ai',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      ...aiAgents.map((userAgent) => ({ userAgent, allow: '/' as const })),
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
