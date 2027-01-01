import { LegalDocumentHeader, LegalContents } from './LegalDocumentHeader';
import Link from 'next/link';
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
}: {
  content: LegalPageContent;
  current?: string;
  intakeEnabled?: boolean;
  contactEmail?: string | null;
}) {
  return (
    <>
      <LegalDocumentHeader title={content.page.title} intro={content.page.intro} />

      <Section spacing="compact" className="!pt-4">
        <Container className="flex max-w-3xl flex-col gap-5">
          {content.publication.approved ? <LegalPublicationDetails publication={content.publication} /> : <p
            role="note"
            className="rounded-card border-s-4 border-status-warning bg-surface p-4 text-sm font-semibold"
          >
            <span className="block">{content.draftStatus.label}</span>
            <span className="mt-1 block font-normal leading-relaxed text-text-secondary">
              {content.draftStatus.body}
            </span>
          </p>}
          {intakeEnabled ? (
            <p
              role="note"
              data-testid="privacy-intake-operational-note"
              className="rounded-card border-s-4 border-status-info bg-surface p-4 text-sm leading-relaxed text-text-secondary"
            >
              <span className="block font-semibold text-text-primary">
                {publicJoinUi.privacyOperationalTitle}
              </span>
              <span className="mt-1 block">{publicJoinUi.privacyOperationalBody}</span>
            </p>
          ) : null}
          <LegalContents sections={content.page.sections} />
          {content.page.sections.map((section, index) => (
            <section id={`section-${index + 1}`} key={section.heading} className="scroll-mt-24 flex flex-col gap-2 border-t border-border-subtle pt-5">
              <h2 className="text-xl font-bold">{section.heading}</h2>
              <p className="leading-relaxed text-text-secondary">{section.body}</p>
            </section>
          ))}
          <section lang="en" dir="ltr" className="flex flex-col gap-4 border-t border-border-subtle pt-7">
            <h2 className="text-2xl font-bold">{content.en.title}</h2>
            <p className="leading-relaxed text-text-secondary">{content.en.intro}</p>
            {content.en.sections.map((section) => (
              <section key={section.heading} className="flex flex-col gap-2 border-t border-border-subtle pt-6">
                <h3 className="text-lg font-bold">{section.heading}</h3>
                <p className="leading-relaxed text-text-secondary">{section.body}</p>
              </section>
            ))}
          </section>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border-subtle pt-4 text-sm">
            {contactEmail ? <a className="min-h-control inline-flex items-center break-all text-action-secondary underline" dir="ltr" href={`mailto:${contactEmail}?subject=${current === '/terms' ? 'Terms%20inquiry' : 'Privacy%20request'}`}>{contactEmail}</a> : null}
            <Link className="inline-flex min-h-control items-center text-action-secondary underline" href="/contact">تواصل معنا</Link>
            {current !== '/terms' && <Link className="inline-flex min-h-control items-center text-action-secondary underline" href="/data-deletion">طلب حذف البيانات</Link>}
          </div>
        </Container>
      </Section>
    </>
  );
}
