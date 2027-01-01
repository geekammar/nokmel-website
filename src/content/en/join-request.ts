/**
 * Public join-form operational copy (W4). Code-controlled state messages keep
 * the form truthful regardless of stored CMS marketing copy.
 */

export const publicJoinUi = {
  enabledNotice: {
    title: 'Early-access request intake is enabled',
    body: 'Submit your details to join early access. There is no payment and no subscription at this stage, and we will use your details to review your request and contact you about it.',
  },
  disabledNoticeTitle: 'Early-access request intake is currently disabled',
  disabledNoticeBody:
    'The form is disabled and does not send any data. The submit button will appear once request intake is enabled from site administration.',
  disabledSubmitHint: 'The submit button will be enabled once request intake is turned on.',
  previewTitle: 'Form preview',
  previewBody:
    'This is an owner-only preview. The form is disabled in preview and does not create early-access requests.',
  noPurchaseNote: 'There is no payment or subscription at this stage.',
  storageUnavailableTitle: 'Request intake is temporarily unavailable',
  storageUnavailableBody:
    'Request intake could not be prepared right now. The form is disabled and no data will be sent. Please try again later.',
  submitEnabled: 'Submit early-access request',
  submitHint: 'No payment or subscription. We will use your details only to contact you about the early-access request.',
  submitting: 'Submitting your request…',
  successTitle: 'Your request has been received',
  successBody:
    'Your early-access request was recorded successfully. We will review it and use the contact details you provided to reach you about it when needed. There is no payment or subscription.',
  successReset: 'Submit another request',
  privacyEnabled:
    'We collect only the data you submit in this form: your name, phone number, email, business activity and plan when provided, for the purpose of reviewing your early-access request and contacting you about it. Review the privacy policy before submitting.',
  privacyDisabled:
    'The form is currently disabled and does not send any data. The draft privacy policy explains the intended approach to request data once intake is enabled.',
  privacyLink: 'Read the draft privacy policy',
  privacyOperationalTitle: 'Operational note: early-access request intake is enabled',
  privacyOperationalBody:
    'At this stage the site collects the data you submit in the join form (your name, phone number, email, business activity and plan when provided) solely to review your early-access request and contact you about it. The final privacy policy and retention requirements require owner approval before commercial launch.',
  requestedPlanUnavailable:
    'The requested plan is currently unavailable. You can continue your early-access request without selecting a plan.',
  optionalPlan: 'Plan you are interested in (optional)',
  noPlan: 'No plan selected',
  selectedPlanTitle: 'Selected plan',
  selectedPlanChange: 'You can change or clear the plan from the form.',
  countryLabel: 'Country code (optional if you enter an international number)',
  countryPlaceholder: 'Choose a country code',
  phoneHint:
    'You can enter an international number starting with +, or choose a country code and enter the local number. Both Arabic and English digits are accepted.',
  optionalEmail: 'Email (optional)',
  errors: {
    generic: 'The request could not be submitted. Your request was not received. Check your connection and try again.',
    intakeDisabled:
      'Early-access request intake is currently disabled, and nothing was sent. Reload the page to see the current status.',
    rateLimited: 'Too many attempts in a short time. Your request was not received. Try again in about {seconds} seconds.',
    planUnavailable:
      'The selected plan is no longer available for early access. You can continue without a plan or choose another one.',
    planChanged:
      'The selected offer changed after you opened the form. Review the current offer and confirm it, or continue without a plan.',
    planContinueWithout: 'Continue without a plan',
    planConfirmCurrent: 'Confirm the current offer and resubmit',
    network: 'Could not reach the server. Your request was not received. Please try again.',
    validation: 'Check the highlighted fields and try again.',
    payloadTooLarge: 'The submitted data exceeds the allowed size. Shorten the text and try again.',
  },
} as const;
