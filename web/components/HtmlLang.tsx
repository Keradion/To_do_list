'use client';

import { useEffect } from 'react';
import type { Locale } from '@/lib/i18n';

export function HtmlLang({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale;
    document.body.dataset.lang = locale;
  }, [locale]);

  return null;
}
