import { z } from 'zod';
import { ctaLinkSchema, joinFieldSchema } from '../schema';

export const joinContentSchema = z.object({
  hero: z.object({
    title: z.string().min(1),
    lead: z.string().min(1),
  }),
  formTitle: z.string().min(1),
  fields: z.array(joinFieldSchema).length(4),
  disabledNotice: z.object({
    title: z.string().min(1),
    body: z.string().min(1),
  }),
  submit: z.object({
    label: z.string().min(1),
    hint: z.string().min(1),
  }),
  privacyNote: z.object({
    label: z.string().min(1),
    body: z.string().min(1),
    link: ctaLinkSchema,
  }),
});

export type JoinContent = z.infer<typeof joinContentSchema>;

export const join: JoinContent = joinContentSchema.parse({
  hero: {
    title: 'Request early access',
    lead: 'Register your interest in early access to Nokmel — the phase where we build the product with early merchants.',
  },
  formTitle: 'Early-access request details',
  fields: [
    {
      id: 'join-name',
      name: 'name',
      label: 'Full name',
      type: 'text',
      required: true,
      autoComplete: 'name',
      placeholder: 'Enter your name',
    },
    {
      id: 'join-phone',
      name: 'phone',
      label: 'Phone number',
      type: 'tel',
      required: true,
      autoComplete: 'tel',
      placeholder: 'e.g. 0500000000',
    },
    {
      id: 'join-email',
      name: 'email',
      label: 'Email (optional)',
      type: 'email',
      required: false,
      autoComplete: 'email',
      placeholder: 'name@example.com',
    },
    {
      id: 'join-activity',
      name: 'businessActivity',
      label: 'Business activity (optional)',
      type: 'textarea',
      required: false,
      placeholder: 'Briefly describe what you sell and where you run your store',
    },
  ],
  disabledNotice: {
    title: 'Request intake is not available yet',
    body: 'We are preparing secure intake and storage of early-access requests. At this stage, the fields below are shown for preview only and are disabled — we will not ask you to submit your data, and no information will be transferred.',
  },
  submit: {
    label: 'Request early access',
    hint: 'The submit button will be enabled once request intake becomes available in a later phase.',
  },
  privacyNote: {
    label: 'Your privacy',
    body: 'We do not collect any data at this time. The final privacy policy text will explain how request data is handled once intake is enabled.',
    link: { label: 'Read the draft privacy policy', href: '/privacy' },
  },
});
