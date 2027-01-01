import { LegalDocumentHeader, LegalContents } from './LegalDocumentHeader';
import type { Locale } from '@/i18n/config';
import { localizedHref } from '@/i18n/public-ui';
import { LegalPublicationDetails } from './LegalPublicationDetails';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { publicJoinUi } from '@/content/ar/join-request';
import type { LegalPageContent } from '@/content/cms/registry';

export function LegalPageView({
  content,
  current,
  intakeEnabled = false,
  contactEmail = null,
  locale,
}: {
  content: LegalPageContent;
  current?: string;
  intakeEnabled?: boolean;
  contactEmail?: string | null;
  locale?: Locale;
}) {
  const doc = locale === 'en' ? content.en : content.page;
  const english = locale === 'en';
  return (
    <>
      <LegalDocumentHeader title={doc.title} intro={doc.intro} locale={locale} />

      <Section spacing="compact" className="!pt-4">
        <Container className="flex max-w-3xl flex-col gap-5">
          {content.publication.approved ? <LegalPublicationDetails publication={content.publication} locale={locale} /> : <p
            role="note"
            className="rounded-card border-s-4 border-status-warning bg-surface p-4 text-sm font-semibold"
          >
            <span className="block">{english ? 'Draft — not approved' : content.draftStatus.label}</span>
            <span className="mt-1 block font-normal leading-relaxed text-text-secondary">
              {english ? 'This policy has not been approved for publication.' : content.draftStatus.body}
            </span>
          </p>}
          {intakeEnabled ? (
            <p
              role="note"
              data-testid="privacy-intake-operational-note"
              className="rounded-card border-s-4 border-status-info bg-surface p-4 text-sm leading-relaxed text-text-secondary"
            >
              <span className="block font-semibold text-text-primary">
                {english ? 'Early access requests are open' : publicJoinUi.privacyOperationalTitle}
              </span>
              <span className="mt-1 block">{english ? 'We use the information submitted in the early access form to review your request and contact you about it.' : content.publication.approved ? 'نستخدم البيانات التي ترسلها في نموذج الانضمام لمراجعة طلبك والتواصل معك بشأنه.' : publicJoinUi.privacyOperationalBody}</span>
            </p>
          ) : null}
          <LegalContents sections={doc.sections} locale={locale} />
          {doc.sections.map((section, index) => (
            <section id={`section-${index + 1}`} key={section.heading} className="scroll-mt-24 flex flex-col gap-2 border-t border-border-subtle pt-5">
              <h2 className="text-xl font-bold">{section.heading}</h2>
              <p className="leading-relaxed text-text-secondary">{section.body}</p>
            </section>
          ))}
          {!locale && <section lang="en" dir="ltr" className="flex flex-col gap-4 border-t border-border-subtle pt-7">
            <h2 className="text-2xl font-bold">{content.en.title}</h2>
            <p className="leading-relaxed text-text-secondary">{content.en.intro}</p>
            {content.en.sections.map((section) => (
              <section key={section.heading} className="flex flex-col gap-2 border-t border-border-subtle pt-6">
                <h3 className="text-lg font-bold">{section.heading}</h3>
                <p className="leading-relaxed text-text-secondary">{section.body}</p>
              </section>
            ))}
          </section>}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border-subtle pt-4 text-sm">
            {contactEmail ? <a className="min-h-control inline-flex items-center break-all text-action-secondary underline" dir="ltr" href={`mailto:${contactEmail}?subject=${current === '/terms' ? 'Terms%20inquiry' : 'Privacy%20request'}`}>{contactEmail}</a> : null}
            <a className="inline-flex min-h-control items-center text-action-secondary underline" href={localizedHref("/contact", locale ?? "ar")}>{english ? "Contact" : "تواصل معنا"}</a>
            {current !== '/terms' && <a className="inline-flex min-h-control items-center text-action-secondary underline" href={localizedHref("/data-deletion", locale ?? "ar")}>{english ? "Request data deletion" : "طلب حذف البيانات"}</a>}
          </div>
        </Container>
      </Section>
    </>
  );
}
