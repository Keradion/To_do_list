'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import type { Dictionary } from '@/content/dictionaries';
import type { Locale } from '@/lib/i18n';
import { SiteNav } from '@/components/SiteNav';
import { Footer } from '@/components/Footer';
import { FloatingContact } from '@/components/FloatingContact';

const PORTAL_RE = /(?:^|\/)(admin|register|login|dashboard|services)(?:\/|$)/;

export function SiteChrome({
  locale,
  dict,
  children,
}: {
  locale: Locale;
  dict: Dictionary;
  children: ReactNode;
}) {
  const pathname = usePathname() || '/';
  const isPortal = PORTAL_RE.test(pathname);

  if (isPortal) {
    return <>{children}</>;
  }

  return (
    <>
      <SiteNav locale={locale} dict={dict.nav} />
      {children}
      <Footer locale={locale} dict={dict.footer} />
      <FloatingContact />
    </>
  );
}
