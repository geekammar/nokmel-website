import { LegalDocumentHeader, LegalContents } from './LegalDocumentHeader';
import Link from 'next/link';
import { LegalPublicationDetails } from './LegalPublicationDetails';
import type { LegalPublication } from '@/content/legal-publication';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import type { TrustContent, TrustLanguageContent } from '@/content/trust';

function Sections({ content, level = 'h2' }: { content: TrustLanguageContent; level?: 'h2' | 'h3' }) {
  const Heading = level;
  return (
    <div className="flex flex-col gap-6">
      {content.sections.map(({ heading, body }, index) => (
        <section id={level === 'h2' ? `section-${index + 1}` : undefined} key={heading} className="scroll-mt-24 flex flex-col gap-2 border-t border-border-subtle pt-5">
          <Heading className="text-lg font-bold">{heading}</Heading>
          <p className="leading-relaxed text-text-secondary">{body}</p>
        </section>
      ))}
    </div>
  );
}

export function TrustPageView({ content, contactEmail }: {
  content: TrustContent & { publication?: LegalPublication };
  contactEmail: string | null;
}) {
  return (
    <>
      <LegalDocumentHeader title={content.ar.title} intro={content.ar.intro} />
      <Section spacing="compact" className="!pt-4">
        <Container className="flex max-w-3xl flex-col gap-7">
          {content.publication?.approved ? <LegalPublicationDetails publication={content.publication} /> : <p role="note" className="rounded-card border-s-4 border-status-warning bg-surface p-4 text-sm leading-relaxed">
            إرشادات أولية — مراجعة إجراءات الخصوصية والتواصل جارية قبل اعتماد تكامل Meta.
          </p>}
          <LegalContents sections={content.ar.sections} />
          <Sections content={content.ar} />
          <section lang="en" dir="ltr" className="flex flex-col gap-4 border-t border-border-subtle pt-7">
            <h2 className="text-2xl font-bold">{content.en.title}</h2>
            <p className="leading-relaxed text-text-secondary">{content.en.intro}</p>
            <Sections content={content.en} level="h3" />
          </section>
          <section className="flex flex-col gap-2 border-t border-border-subtle pt-4 text-sm">
            <h2 className="font-semibold">{content.path === '/data-deletion' ? 'إرسال طلب حذف البيانات' : 'الإبلاغ عن مشكلة أمنية'}</h2>
            {contactEmail ? (
              <a className="break-all font-semibold text-action-secondary underline underline-offset-4" href={`mailto:${contactEmail}?subject=${encodeURIComponent(content.emailSubject)}`} dir="ltr">{contactEmail}</a>
            ) : (
              <div role="note" className="flex flex-col gap-2 text-text-secondary">
                <p>بريد التواصل المخصص غير مُهيّأ حاليًا. تحقّق من وسائل التواصل الرسمية المتاحة.</p>
                <p lang="en" dir="ltr">A contact email has not yet been configured. Check the available official contact channels.</p>
              </div>
            )}
            <Link className="font-medium text-action-secondary underline underline-offset-4" href="/contact">تواصل معنا</Link>
          </section>
        </Container>
      </Section>
    </>
  );
}
