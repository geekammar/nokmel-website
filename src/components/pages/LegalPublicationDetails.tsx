import { officialLegalPublication, type LegalPublication } from '@/content/legal-publication';
import type { Locale } from '@/i18n/config';

export function LegalPublicationDetails({ publication, locale }: { publication?: LegalPublication; locale?: Locale }) {
  if (!publication?.approved) return null;
  const party = locale === 'en' && publication.responsibleParty === officialLegalPublication.responsibleParty ? 'Nokmel — operated by its owner' : publication.responsibleParty;
  return (
    <div className="flex flex-col gap-2 text-sm leading-relaxed text-text-secondary">
      <p>{locale === 'en' ? 'Effective date' : locale === 'ar' ? 'تاريخ السريان' : <>تاريخ السريان / <span lang="en">Effective date</span></>}: <time dir="ltr" dateTime={publication.effectiveDate}>{publication.effectiveDate}</time></p>
      <p>{locale === 'en' ? 'Responsible party' : locale === 'ar' ? 'الجهة المسؤولة' : <>الجهة المسؤولة / <span lang="en">Responsible party</span></>}: <bdi>{party}</bdi></p>
    </div>
  );
}
