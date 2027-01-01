import { z } from 'zod';
import { capabilityItemSchema, ctaLinkSchema, faqItemSchema, textItemSchema } from '../schema';

export const homeContentSchema = z.object({
  hero: z.object({
    title: z.string().min(1),
    eyebrow: z.string().min(1),
    headline: z.string().min(1),
    tagline: z.string().min(1),
    subheadline: z.string().min(1),
    primaryCta: ctaLinkSchema,
    secondaryCta: ctaLinkSchema,
  }),
  showcase: z.object({
    visible: z.boolean().default(false),
    title: z.string().min(1),
    body: z.string().min(1),
    steps: z.array(
      z.object({
        title: z.string().min(1),
        body: z.string().min(1),
      }),
    ).length(3),
    caption: z.string().min(1),
    primaryCta: ctaLinkSchema,
  }),
  problems: z.object({
    title: z.string().min(1),
    lead: z.string().min(1),
    items: z.array(textItemSchema).min(1),
  }),
  capabilities: z.object({
    title: z.string().min(1),
    lead: z.string().min(1),
    items: z.array(capabilityItemSchema).min(2),
  }),
  steps: z.object({
    title: z.string().min(1),
    note: z.string().min(1),
    items: z.array(textItemSchema).length(3),
  }),
  pricingTeaser: z.object({
    title: z.string().min(1),
    body: z.string().min(1),
    primaryCta: ctaLinkSchema,
    secondaryCta: ctaLinkSchema,
  }),
  faq: z.object({
    title: z.string().min(1),
    items: z.array(faqItemSchema).min(1),
  }),
  finalCta: z.object({
    title: z.string().min(1),
    body: z.string().min(1),
    primaryCta: ctaLinkSchema,
    secondaryCta: ctaLinkSchema,
  }),
});

export type HomeContent = z.infer<typeof homeContentSchema>;

const currentTitle = 'Within the current direction — Telegram first';
const plannedTitle = 'Planned for later phases';

export const home: HomeContent = homeContentSchema.parse({
  hero: {
    title: 'Nokmel',
    eyebrow: 'The conversational commerce platform',
    headline: 'Your store in the chat. Your orders managed in one place.',
    tagline: 'Keep your business moving.',
    subheadline:
      'Show your products to customers on Telegram, and receive and organize their orders from a single place.',
    primaryCta: { label: 'Request early access', href: '/join' },
    secondaryCta: { label: 'Explore features', href: '/features' },
  },
  showcase: {
    visible: false,
    title: 'Orders from the conversation, follow-up from one place.',
    body: 'This is how we imagine Nokmel fitting into your business day: the order starts in a Telegram chat, becomes an organized order, and you follow all your orders from one place.',
    steps: [
      {
        title: 'The order in Telegram',
        body: 'The customer sends their order in the chat, naturally.',
      },
      {
        title: 'An organized order',
        body: 'Order details come together in one place instead of scattered messages.',
      },
      {
        title: 'Follow-up from one place',
        body: 'Confirm and update orders for your customers from the same place.',
      },
    ],
    caption: 'A conceptual illustration of the product direction — not a final interface',
    primaryCta: { label: 'Request early access', href: '/join' },
  },
  problems: {
    title: 'Before Nokmel, what does the work look like today?',
    lead: 'Familiar challenges for store owners who run their sales through conversations.',
    items: [
      {
        title: 'Orders lost between messages',
        body: 'Your customers send orders across separate chats, and tracking them by hand means a forgotten order and a frustrated customer.',
      },
      {
        title: 'Information scattered across tools',
        body: 'Your products, prices and customer details are spread across different apps and notes that are hard to look back through.',
      },
      {
        title: 'Time spent on repetition',
        body: 'Retyping the same prices and order details in every chat consumes time that could go into growing your store.',
      },
      {
        title: 'No clear picture of operations',
        body: 'Without one place that brings conversations and orders together, it is hard to know where your store stands and what is still pending.',
      },
    ],
  },
  capabilities: {
    title: 'Why Nokmel?',
    lead: 'Four pillars that make managing sales through conversation simpler, from showing a product to following up on an order.',
    items: [
      {
        status: 'direction',
        groupTitle: currentTitle,
        title: 'A store inside Telegram',
        body: 'Show your products and take orders inside the conversation.',
      },
      {
        status: 'direction',
        groupTitle: currentTitle,
        title: 'Product management',
        body: 'Organize products, prices and availability.',
      },
      {
        status: 'direction',
        groupTitle: currentTitle,
        title: 'Organized orders',
        body: 'Receive orders and review their details from one place.',
      },
      {
        status: 'direction',
        groupTitle: currentTitle,
        title: 'Order follow-up',
        body: 'Accept an order and follow its preparation from your phone.',
      },
      {
        status: 'planned',
        groupTitle: plannedTitle,
        title: 'Additional chat channels',
        body: 'Extending support to other channels alongside Telegram.',
      },
      {
        status: 'planned',
        groupTitle: plannedTitle,
        title: 'Reports and dashboards',
        body: 'Insight into your store performance and order flow.',
      },
    ],
  },
  steps: {
    title: 'How does it work? Three simple steps',
    note: 'A preliminary view of how the product is used — subject to change during the early-access phase.',
    items: [
      {
        title: 'Request early access',
        body: 'You share your store and business details, and we reach out to understand how you work and what matters most to you.',
      },
      {
        title: 'Set up your store in the chat',
        body: 'We add your products and prices and set up order intake on Telegram with you, step by step.',
      },
      {
        title: 'Run your work from one place',
        body: 'Follow orders and their statuses from a single path, and decide faster with less effort.',
      },
    ],
  },
  pricingTeaser: {
    title: 'Early access before any pricing',
    body: 'No commercial pricing has been announced yet, and purchasing is not enabled at this stage. For now, we work with early-joining merchants to build and improve the product.',
    primaryCta: { label: 'Request early access', href: '/join' },
    secondaryCta: { label: 'Pricing details', href: '/pricing' },
  },
  faq: {
    title: 'Frequently asked questions',
    items: [
      {
        question: 'What is Nokmel?',
        answer:
          'A commerce platform that helps store owners manage their stores and business operations through conversation channels, starting with Telegram.',
      },
      {
        question: 'Which channels are currently supported?',
        answer:
          'The current direction is Telegram first. Support for other channels is planned for later phases, and we do not promise it before the first experience is complete.',
      },
      {
        question: 'What does early access mean?',
        answer:
          'It means registering your interest in joining the early merchants we are building the product with. Early access involves no payment and no subscription.',
      },
      {
        question: 'Can I purchase or subscribe now?',
        answer:
          'No — commercial purchasing is not enabled at this stage. We will not ask for any payment details or amounts before the official pricing is announced.',
      },
      {
        question: 'When will the product launch?',
        answer: 'We have not set a launch date yet. We are in an early phase, working with merchants who have applied for early access.',
      },
      {
        question: 'Does the early-access request form work now?',
        answer:
          'You can check the status of early-access request intake on the “Request early access” page. When the form is available, you can submit your request without payment or any subscription commitment.',
      },
    ],
  },
  finalCta: {
    title: 'Ready to keep your business moving?',
    body: 'Register your interest in early access, and we will review your request and contact you about the next step.',
    primaryCta: { label: 'Request early access', href: '/join' },
    secondaryCta: { label: 'Browse features', href: '/features' },
  },
});
