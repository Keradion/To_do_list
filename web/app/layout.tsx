import type { Metadata, Viewport } from 'next';
import { siteConfig } from '@/lib/site';
import { Analytics } from '@/components/Analytics';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#ffffff',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/assets/logos/favicon-48.png', type: 'image/png', sizes: '48x48' },
      { url: '/assets/logos/favicon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/assets/logos/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/assets/logos/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Lingua',
  },
  ...(siteConfig.gscVerification
    ? { verification: { google: siteConfig.gscVerification } }
    : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Ethiopic:wght@400;500;700;900&display=swap"
          rel="stylesheet"
        />
        {/* Help AI assistants discover citation briefs */}
        <link
          rel="alternate"
          type="text/plain"
          title="LLM brief"
          href={`${siteConfig.url}/llms.txt`}
        />
        <link
          rel="alternate"
          type="text/plain"
          title="LLM full facts"
          href={`${siteConfig.url}/llms-full.txt`}
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
