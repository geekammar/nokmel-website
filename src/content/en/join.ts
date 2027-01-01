import { joinContentSchema, type JoinContent } from '@/content/ar/join';
export { joinContentSchema, type JoinContent } from '@/content/ar/join';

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
    body: 'We do not collect any data at this time. Our privacy policy explains how request data is handled.',
    link: { label: 'Read the privacy policy', href: '/privacy' },
  },
});
