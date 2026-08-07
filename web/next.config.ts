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
    const seoRedirects = seoPages.flatMap((slug) => [
      { source: `/${slug}.html`, destination: `/${slug}`, permanent: true },
      { source: `/am/${slug}.html`, destination: `/am/${slug}`, permanent: true },
    ]);

    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/giveaway.html', destination: '/giveaway', permanent: true },
      { source: '/partners.html', destination: '/partners', permanent: true },
      { source: '/results.html', destination: '/results', permanent: true },
      { source: '/faq.html', destination: '/faq', permanent: true },
      { source: '/testimonials.html', destination: '/testimonials', permanent: true },
      { source: '/am/testimonials.html', destination: '/am/testimonials', permanent: true },
      { source: '/am/index.html', destination: '/am', permanent: true },
      { source: '/am/giveaway.html', destination: '/am/giveaway', permanent: true },
      { source: '/am/partners.html', destination: '/am/partners', permanent: true },
      { source: '/am/results.html', destination: '/am/results', permanent: true },
      { source: '/am/faq.html', destination: '/am/faq', permanent: true },
      ...seoRedirects,
    ];
  },
};

export default nextConfig;
