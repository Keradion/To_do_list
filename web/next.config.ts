import type { NextConfig } from 'next';

const seoPages = [
  'duolingo-english-test-ethiopia',
  'duolingo-test-center-addis-ababa',
  'duolingo-english-test-price-ethiopia',
  'duolingo-test-preparation',
  'duolingo-test-materials',
  'ielts-in-ethiopia',
  'toefl-in-ethiopia',
  'duolingo-vs-ielts',
  'duolingo-vs-toefl',
];

const llmLinkHeader =
  '</llms.txt>; rel="alternate"; type="text/plain"; title="llms.txt", </llms-full.txt>; rel="alternate"; type="text/plain"; title="llms-full.txt"';

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [{ key: 'Link', value: llmLinkHeader }],
      },
    ];
  },
  async redirects() {
    const seoRedirects = seoPages.map((slug) => ({
      source: `/${slug}.html`,
      destination: `/${slug}`,
      permanent: true,
    }));

    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/results.html', destination: '/results', permanent: true },
      { source: '/faq.html', destination: '/faq', permanent: true },
      { source: '/testimonials.html', destination: '/testimonials', permanent: true },
      { source: '/partners', destination: '/', permanent: true },
      { source: '/partners.html', destination: '/', permanent: true },
      { source: '/giveaway', destination: '/', permanent: true },
      { source: '/giveaway.html', destination: '/', permanent: true },
      // Student portal was removed; send old bookmarks home.
      ...['/login', '/register', '/dashboard', '/services', '/admin', '/admin/:path*'].map((source) => ({
        source,
        destination: '/',
        permanent: true,
      })),
      ...seoRedirects,
    ];
  },
};

export default nextConfig;
