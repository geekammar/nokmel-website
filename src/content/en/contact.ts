import { z } from 'zod';
import { ctaLinkSchema } from '../schema';

export const contactContentSchema = z.object({
  hero: z.object({
    title: z.string().min(1),
    lead: z.string().min(1),
  }),
  channelsTitle: z.string().min(1),
  channels: z.array(
    z.object({
      type: z.enum(['email', 'telegram', 'other']),
      label: z.string().min(1),
      value: z.string().min(1),
      href: z.string().min(1),
    }),
  ),
  emptyNote: z.string().min(1),
  joinSuggestion: z.object({
    title: z.string().min(1),
    body: z.string().min(1),
    primaryCta: ctaLinkSchema,
  }),
});

export type ContactContent = z.infer<typeof contactContentSchema>;

export const contact: ContactContent = contactContentSchema.parse({
  hero: {
    title: 'Contact us',
    lead: 'Write to us with questions about Nokmel, or privacy and support requests.',
  },
  channelsTitle: 'Contact channels',
  channels: [],
  emptyNote:
    'Official contact channels have not been designated yet. Once approved by the site owner, they will be published here (an email address or an approved official account). Avoid any contact method that does not appear on this page.',
  joinSuggestion: {
    title: 'Want to try Nokmel early?',
    body: 'If your goal is early access, the fastest path is the request form rather than the contact page.',
    primaryCta: { label: 'Request early access', href: '/join' },
  },
});
