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
  // Icons come from app/favicon.ico, app/icon.svg and app/apple-icon.png (Lingua mark).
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
        {/* Body and heading weights are needed for first paint */}
        <link rel="preload" href="/assets/fonts/Aeonik-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/assets/fonts/Aeonik-Bold.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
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
