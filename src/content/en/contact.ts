import { contactContentSchema, type ContactContent } from '@/content/ar/contact';
export { contactContentSchema, type ContactContent } from '@/content/ar/contact';

export const contact: ContactContent = contactContentSchema.parse({
  hero: {
    title: 'Contact us',
    lead: 'Write to us with questions about Nokmel, or privacy and support requests.',
  },
  channelsTitle: 'Contact channels',
  channels: [],
  emptyNote:
    'If a contact channel is temporarily unavailable, please use the official support email listed on the legal pages.',
  joinSuggestion: {
    title: 'Want to try Nokmel early?',
    body: 'If your goal is early access, the fastest path is the request form rather than the contact page.',
    primaryCta: { label: 'Request early access', href: '/join' },
  },
});
