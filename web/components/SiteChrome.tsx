import type { ReactNode } from 'react';
import type { Dictionary } from '@/content/dictionaries';
import type { Locale } from '@/lib/i18n';
import { SiteNav } from '@/components/SiteNav';
import { Footer } from '@/components/Footer';
import { FloatingContact } from '@/components/FloatingContact';

export function SiteChrome({
  locale,
  dict,
  children,
}: {
  locale: Locale;
  dict: Dictionary;
  children: ReactNode;
}) {
  return (
    <>
      <SiteNav locale={locale} dict={dict.nav} />
      {children}
      <Footer locale={locale} dict={dict.footer} />
      <FloatingContact />
    </>
  );
}
