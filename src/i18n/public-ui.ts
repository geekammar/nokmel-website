import type { Locale } from './config';
import { ar } from './messages/ar';
import { isPublicPagePath, publicPath, type PublicPagePath } from './routes';

// During the draft, only routes whose English implementation exists are linked.
export const localizedLegalPaths: readonly PublicPagePath[] = ['/legal', '/privacy', '/terms', '/data-deletion', '/security'];
export function localizedHref(href: string, locale: Locale): string {
  return isPublicPagePath(href) && localizedLegalPaths.includes(href) ? publicPath(href, locale) : href;
}

const en = {
  common: { skipLink: 'Skip to content', main: 'Main content' },
  nav: {
    primary: 'Main navigation', mobile: 'Mobile navigation', home: 'Nokmel — home',
    menu: 'Open menu', closeMenu: 'Close menu', footerExplore: 'Explore links',
    items: [
      { href: '/', label: 'Home' }, { href: '/features', label: 'Features' },
      { href: '/pricing', label: 'Pricing' }, { href: '/contact', label: 'Contact' },
      { href: '/legal', label: 'Legal & trust' },
    ],
  },
  footer: {
    description: 'Nokmel helps merchants manage their stores and business through conversational channels.',
    exploreTitle: 'Explore',
    explore: [
      { href: '/', label: 'Home' }, { href: '/features', label: 'Features' },
      { href: '/pricing', label: 'Pricing' }, { href: '/join', label: 'Request early access' },
      { href: '/contact', label: 'Contact' },
    ],
    legalTitle: 'Legal', legal: [{ href: '/legal', label: 'Legal & trust' }],
    tagline: 'Keep your business moving.', contactTitle: 'Contact',
    earlyAccessNote: 'Nokmel is in early access — commercial purchases are not enabled yet.',
    rights: '© 2026 Nokmel. All rights reserved.',
  },
};
export function publicUi(locale: Locale) {
  const m = locale === 'en' ? en : ar;
  const localize = (items: readonly { href: string; label: string }[]) =>
    items.map(item => ({ ...item, href: localizedHref(item.href, locale) }));
  return { ...m, nav: { ...m.nav, items: localize(m.nav.items) },
    footer: { ...m.footer, explore: localize(m.footer.explore), legal: localize(m.footer.legal) } };
}
