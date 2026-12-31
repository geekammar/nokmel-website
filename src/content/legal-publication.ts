import { z } from 'zod';

// Legacy content has no approval section: the public notice remains visible.
// Approval is part of the same owner-authorized, transactional CMS publication.
export const defaultLegalPublication = {
  approved: false,
  effectiveDate: 'غير محدد',
  responsibleParty: 'غير محدد',
};

export const legalPublicationSchema = z.object({
  approved: z.boolean(),
  effectiveDate: z.string().trim().min(1).max(30),
  responsibleParty: z.string().trim().min(1).max(300),
}).strict().superRefine((value, ctx) => {
  if (!value.approved) return;
  const date = new Date(value.effectiveDate + 'T00:00:00Z');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value.effectiveDate) ||
      !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value.effectiveDate) {
    ctx.addIssue({ code: 'custom', path: ['effectiveDate'], message: 'أدخل تاريخ سريان صالحاً بصيغة YYYY-MM-DD.' });
  }
  if (value.responsibleParty === defaultLegalPublication.responsibleParty) {
    ctx.addIssue({ code: 'custom', path: ['responsibleParty'], message: 'حدّد الجهة المسؤولة قبل الاعتماد.' });
  }
});

export type LegalPublication = z.infer<typeof legalPublicationSchema>;

// Explicitly authorized by the Nokmel owner on 2026-12-31.
export const OFFICIAL_LEGAL_CONTACT = 'support@nokmel.tech';
export const officialLegalPublication: LegalPublication = {
  approved: true,
  effectiveDate: '2026-12-31',
  responsibleParty: 'نكمّل (Nokmel) — يديرها مالكها',
};
