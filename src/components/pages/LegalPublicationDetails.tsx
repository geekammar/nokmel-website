import type { LegalPublication } from '@/content/legal-publication';

export function LegalPublicationDetails({ publication }: { publication?: LegalPublication }) {
  if (!publication?.approved) return null;
  return (
    <div className="flex flex-col gap-2 text-sm leading-relaxed text-text-secondary">
      <p>تاريخ السريان / <span lang="en">Effective date</span>: <time dir="ltr" dateTime={publication.effectiveDate}>{publication.effectiveDate}</time></p>
      <p>الجهة المسؤولة / <span lang="en">Responsible party</span>: {publication.responsibleParty}</p>
    </div>
  );
}
