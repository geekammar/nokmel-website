'use client';

import { usePathname } from 'next/navigation';
import type { Locale } from '@/i18n/config';
import { parsePublicPath, switchPublicLocale } from '@/i18n/routes';
import { localizedLegalPaths } from '@/i18n/public-ui';

export function LanguageSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const parsed = parsePublicPath(pathname);
  if (!parsed || !localizedLegalPaths.includes(parsed.path)) return null;
  const target = locale === 'ar' ? 'en' : 'ar';
  const href = switchPublicLocale(pathname, target);
  if (!href) return null;
  return <a href={href} hrefLang={target} lang={target} dir={target === 'ar' ? 'rtl' : 'ltr'}
    aria-label={target === 'en' ? 'Read in English' : 'اقرأ بالعربية'}
    onClick={(event) => {
      if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
        event.currentTarget.href = href + window.location.search + window.location.hash;
      }
    }}
    className="inline-flex min-h-control items-center justify-center rounded-control border border-border-interactive px-3 text-sm font-semibold text-text-primary hover:bg-page">
    {target === 'en' ? 'English' : 'العربية'}
  </a>;
}
