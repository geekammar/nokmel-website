import Link from 'next/link';
import { LegalPublicationDetails } from './LegalPublicationDetails';
import type { LegalPublication } from '@/content/legal-publication';
import { PageHero } from '@/components/sections/Hero';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import type { TrustContent, TrustLanguageContent } from '@/content/trust';

function Sections({ content, level = 'h2' }: { content: TrustLanguageContent; level?: 'h2' | 'h3' }) {
  const Heading = level;
  return (
    <div className="flex flex-col gap-6">
      {content.sections.map(({ heading, body }) => (
        <section key={heading} className="flex flex-col gap-2 border-t border-border-subtle pt-5">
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
      <PageHero title={content.ar.title} lead={content.ar.intro} />
      <Section spacing="compact">
        <Container className="flex max-w-3xl flex-col gap-7">
          {content.publication?.approved ? <LegalPublicationDetails publication={content.publication} /> : <p role="note" className="rounded-card border-s-4 border-status-warning bg-surface p-4 text-sm leading-relaxed">
            إرشادات أولية — مراجعة إجراءات الخصوصية والتواصل جارية قبل اعتماد تكامل Meta.
          </p>}
          <Sections content={content.ar} />
          <section lang="en" dir="ltr" className="flex flex-col gap-4 border-t border-border-subtle pt-7">
            <h2 className="text-2xl font-bold">{content.en.title}</h2>
            <p className="leading-relaxed text-text-secondary">{content.en.intro}</p>
            <Sections content={content.en} level="h3" />
          </section>
          <section className="flex flex-col gap-3 rounded-card border border-border-subtle bg-surface p-5">
            <h2 className="text-xl font-bold">التواصل الرسمي <span lang="en" dir="ltr">/ Contact</span></h2>
            {contactEmail ? (
              <a className="break-all font-semibold text-action-secondary underline underline-offset-4" href={`mailto:${contactEmail}?subject=${encodeURIComponent(content.emailSubject)}`} dir="ltr">{contactEmail}</a>
            ) : (
              <div role="note" className="flex flex-col gap-2 text-text-secondary">
                <p>بريد التواصل المخصص غير مُهيّأ حاليًا. تحقّق من وسائل التواصل الرسمية المتاحة.</p>
                <p lang="en" dir="ltr">A contact email has not yet been configured. Check the available official contact channels.</p>
              </div>
            )}
            <Link className="font-medium text-action-secondary underline underline-offset-4" href="/contact">تواصل معنا / Contact</Link>
          </section>
          <nav aria-label="معلومات قانونية" className="flex flex-wrap gap-4 text-sm font-medium text-action-secondary underline underline-offset-4">
            <Link href="/privacy">سياسة الخصوصية</Link>
            <Link href="/terms">الشروط والأحكام</Link>
            {content.path !== '/data-deletion' && <Link href="/data-deletion">حذف البيانات</Link>}
            {content.path !== '/security' && <Link href="/security">الأمان والثقة</Link>}
          </nav>
        </Container>
      </Section>
    </>
  );
}
