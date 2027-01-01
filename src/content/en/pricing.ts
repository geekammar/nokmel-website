import { z } from 'zod';
import { ctaLinkSchema } from '../schema';

export const pricingContentSchema = z.object({
  hero: z.object({
    title: z.string().min(1),
    lead: z.string().min(1),
  }),
  earlyAccess: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    points: z.array(z.string().min(1)).min(1),
  }),
  transparency: z.object({
    title: z.string().min(1),
    body: z.string().min(1),
  }),
  noPurchase: z.object({
    warning: z.string().min(1),
  }),
  cta: z.object({
    title: z.string().min(1),
    body: z.string().min(1),
    primaryCta: ctaLinkSchema,
    secondaryCta: ctaLinkSchema,
  }),
});

export type PricingContent = z.infer<typeof pricingContentSchema>;

export const pricing: PricingContent = pricingContentSchema.parse({
  hero: {
    title: 'Pricing',
    lead: 'Nokmel is in early access: browse the introductory plans when available — purchasing and subscriptions are not enabled.',
  },
  earlyAccess: {
    title: 'The early-access phase',
    description:
      'During this phase we do not sell subscriptions and we do not collect any payments — we are building the product with early-joining merchants.',
    points: [
      'The early-access request involves no payment at this stage.',
      'Commercial pricing has not been announced yet, and we will not ask for any payment details before that.',
      'What you can do now: request early access and tell us about your business.',
    ],
  },
  transparency: {
    title: 'Transparency before pricing',
    body: 'Before any paid subscription launches, the approved commercial terms, prices and what each subscription includes will be published on this page. Purchasing will not be enabled until this information is published — you will never be asked for payments without knowing them in advance.',
  },
  noPurchase: {
    warning:
      'Purchasing and subscriptions are not enabled at this stage. Any plans shown here are introductory material for early access and create no payment obligation, and we will not ask for any payment details before the approved commercial pricing is announced.',
  },
  cta: {
    title: 'Interested in early access?',
    body: 'No business decision is needed now — register your interest, tell us about your store, and we will contact you.',
    primaryCta: { label: 'Request early access', href: '/join' },
    secondaryCta: { label: 'Contact us', href: '/contact' },
  },
});
