/**
 * Public marketing-plan labels (W4/W4.1). Code-controlled operational copy;
 * plan names/descriptions/prices/features/CTAs come from published plan data.
 */

export const publicPlansUi = {
  sectionTitle: 'Early-access plans',
  sectionLead:
    'Introductory plans for the early-access phase. Prices, when shown, are indicative only and do not enable a subscription or a payment obligation.',
  monthly: 'Monthly',
  yearly: 'Yearly',
  priceLater: 'To be announced later',
  featured: 'Featured',
  marketingNote:
    'Purchasing and subscriptions are not enabled. These plans are introductory material for early access and create no commercial obligation.',
  noPurchaseWithPlans:
    'Purchasing and subscriptions are not enabled at this stage. The plans shown are introductory only, and any price displayed creates no payment obligation.',
  previewCtaNote: 'This is an owner-only preview; the join button is disabled.',
  originalPriceLabel: 'Original price',
  discountedPriceLabel: 'Discounted price',
  promotionLabel: 'Offer',
  promotionEnds: 'Ends on',
  promotionActiveNote:
    'A temporary marketing discount on the displayed price. It creates no subscription or payment obligation.',
  savingsLabel: 'You save',
  simulationNote:
    'Preview simulation only: this card shows how an offer would look while it is active. Nothing is published.',
} as const;
