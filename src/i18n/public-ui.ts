import type { Locale } from './config';
import { ar } from './messages/ar';
import { en } from './messages/en';
import { isPublicPagePath, publicPath, type PublicPagePath } from './routes';

// During the draft, only routes whose English implementation exists are linked.
export const localizedLegalPaths: readonly PublicPagePath[] = ['/legal', '/privacy', '/terms', '/data-deletion', '/security'];
export function localizedHref(href: string, locale: Locale): string {
  return isPublicPagePath(href) && localizedLegalPaths.includes(href) ? publicPath(href, locale) : href;
}

export function publicUi(locale: Locale) {
  const m = locale === 'en' ? en : ar;
  const localize = (items: readonly { href: string; label: string }[]) =>
    items.map(item => ({ ...item, href: localizedHref(item.href, locale) }));
  return { ...m, nav: { ...m.nav, items: localize(m.nav.items) },
    footer: { ...m.footer, explore: localize(m.footer.explore), legal: localize(m.footer.legal) } };
}
