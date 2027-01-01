import { z } from 'zod';
import { capabilityItemSchema, ctaLinkSchema } from '../schema';

export const featuresContentSchema = z.object({
  hero: z.object({
    title: z.string().min(1),
    lead: z.string().min(1),
    statusNote: z.string().min(1),
  }),
  workflows: z.object({
    title: z.string().min(1),
    lead: z.string().min(1),
    items: z.array(capabilityItemSchema).min(1),
  }),
  planned: z.object({
    title: z.string().min(1),
    lead: z.string().min(1),
    items: z.array(capabilityItemSchema).min(1),
  }),
  cta: z.object({
    title: z.string().min(1),
    body: z.string().min(1),
    primaryCta: ctaLinkSchema,
  }),
});

export type FeaturesContent = z.infer<typeof featuresContentSchema>;

export const features: FeaturesContent = featuresContentSchema.parse({
  hero: {
    title: 'Features',
    lead: 'We describe Nokmel through merchants’ daily workflows: where effort is lost today, and how the product aims to reduce it — rather than technical checklists.',
    statusNote:
      'Nokmel is in early access. Everything on this page describes product direction and planned capabilities — there is no purchase page and no commercial subscriptions at this stage.',
  },
  workflows: {
    title: 'Features through your workflow',
    lead: 'Four core workflows we aim to cover in the current direction (Telegram first).',
    items: [
      {
        status: 'direction',
        groupTitle: 'Within the current direction — Telegram first',
        title: 'Order intake',
        body: 'Your customers send their orders through Telegram, and the goal is for orders to arrive organized in one place instead of scattered chats.',
      },
      {
        status: 'direction',
        groupTitle: 'Within the current direction — Telegram first',
        title: 'Product and price management',
        body: 'Your store’s products and prices in one catalog, easy to share with customers inside the conversation instead of retyping them every time.',
      },
      {
        status: 'direction',
        groupTitle: 'Within the current direction — Telegram first',
        title: 'Order follow-up after submission',
        body: 'Confirm the order and update its status for the customer from the same path, reducing manual mistakes and building customer trust in your store.',
      },
      {
        status: 'direction',
        groupTitle: 'Within the current direction — Telegram first',
        title: 'A clear picture of store status',
        body: 'A focused view of open orders and products, without jumping between scattered tools and notes.',
      },
    ],
  },
  planned: {
    title: 'Planned for later phases',
    lead: 'Capabilities beyond the first phase — we do not promise their availability before the Telegram-first experience is complete.',
    items: [
      {
        status: 'planned',
        groupTitle: 'Planned for later phases',
        title: 'Additional chat channels',
        body: 'Extending support to other channels alongside Telegram, according to early-access phase priorities.',
      },
      {
        status: 'planned',
        groupTitle: 'Planned for later phases',
        title: 'Reports and dashboards',
        body: 'Insight into your store performance, order flow, and metrics that matter to merchants.',
      },
      {
        status: 'planned',
        groupTitle: 'Planned for later phases',
        title: 'Merchant tool connections',
        body: 'Integrations with tools store owners already use — to be studied based on the priorities of merchants taking part in early access.',
      },
    ],
  },
  cta: {
    title: 'Ready to try the early direction with us?',
    body: 'Register your interest in early access and tell us about your store, and we will review your request and contact you about it when needed.',
    primaryCta: { label: 'Request early access', href: '/join' },
  },
});
