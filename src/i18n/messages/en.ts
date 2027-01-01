export const en = {
  common: {
    skipLink: 'Skip to content',
    main: 'Main content',
  },
  nav: {
    primary: 'Primary navigation',
    mobile: 'Mobile navigation menu',
    home: 'Nokmel — Home',
    menu: 'Menu',
    closeMenu: 'Close menu',
    footerExplore: 'Explore links',
    items: [
      { href: '/', label: 'Home' },
      { href: '/features', label: 'Features' },
      { href: '/pricing', label: 'Pricing' },
      { href: '/contact', label: 'Contact us' },
      { href: '/legal', label: 'Legal center' },
    ],
  },
  footer: {
    description:
      'Nokmel is a commerce platform that helps store owners manage their stores and business operations through conversation channels.',
    exploreTitle: 'Navigation',
    explore: [
      { href: '/', label: 'Home' },
      { href: '/features', label: 'Features' },
      { href: '/pricing', label: 'Pricing' },
      { href: '/join', label: 'Request early access' },
      { href: '/contact', label: 'Contact us' },
    ],
    legalTitle: 'Legal',
    legal: [
      { href: '/legal', label: 'Legal & trust center' },
    ],
    tagline: 'Keep your business moving.',
    contactTitle: 'Contact us',
    earlyAccessNote: 'Nokmel is in early access — commercial purchasing is not enabled yet.',
    rights: '© 2026 Nokmel. All rights reserved.',
  },
} as const;

export type Messages = typeof en;
