'use client';

import { useEffect, useState } from 'react';
import { formatMonthYear, monthYearDateTime, type } from '@/lib/date-display';
import type { Locale } from '@/lib/i18n';

type Props = {
  locale: Locale;
  className?: string;
};

/**
 * Shows the current calendar month + year (e.g. August 2026)
 * and refreshes so the label advances each month without a redeploy.
 */
export function LiveMonthYear({ locale, className }: Props) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 60 * 60 * 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <time className={className} dateTime={monthYearDateTime(now)}>
      {formatMonthYear(locale, now)}
    </time>
  );
}
