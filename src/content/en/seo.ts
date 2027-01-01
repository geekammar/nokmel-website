import { contact } from '@/content/en/contact';
import { features } from '@/content/en/features';
import { home } from '@/content/en/home';
import { join } from '@/content/en/join';
import { englishLegal } from '@/content/en/legal';
import { pricing } from '@/content/en/pricing';
import type { CmsPageKey } from '@/content/cms/registry';

export type SeoPageDefaults = {
  title: string;
  description: string;
};

export const SEO_PAGE_DEFAULTS: Record<CmsPageKey, SeoPageDefaults> = {
  home: {
    title: 'Nokmel — Your store in the chat. Your orders managed in one place.',
    description: home.hero.subheadline,
  },
  features: {
    title: 'Features — Nokmel',
    description: features.hero.lead,
  },
  pricing: {
    title: 'Pricing — Nokmel',
    description: pricing.hero.lead,
  },
  join: {
    title: 'Request early access — Nokmel',
    description: join.hero.lead,
  },
  contact: {
    title: 'Contact us — Nokmel',
    description: contact.hero.lead,
  },
  privacy: {
    title: 'Privacy policy — Nokmel',
    description: englishLegal.privacy.intro,
  },
  terms: {
    title: 'Terms and conditions — Nokmel',
    description: englishLegal.terms.intro,
  },
  'data-deletion': { title: 'Data deletion — Nokmel', description: 'How to request deletion of data associated with Nokmel.' },
  security: { title: 'Security & trust — Nokmel', description: 'Principles for safe use and reporting a security issue.' },
};
