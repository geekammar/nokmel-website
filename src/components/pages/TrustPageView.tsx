import { LegalDocumentHeader, LegalContents } from './LegalDocumentHeader';
import type { Locale } from '@/i18n/config';
import { localizedHref } from '@/i18n/public-ui';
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

export function TrustPageView({ content, contactEmail, locale }: {
  content: TrustContent & { publication?: LegalPublication };
  contactEmail: string | null;
  locale?: Locale;
}) {
  const doc = locale === 'en' ? content.en : content.ar;
  const english = locale === 'en';
  return (
    <>
      <LegalDocumentHeader title={doc.title} intro={doc.intro} locale={locale} />
      <Section spacing="compact" className="!pt-4">
        <Container className="flex max-w-3xl flex-col gap-7">
          {content.publication?.approved ? <LegalPublicationDetails publication={content.publication} locale={locale} /> : <p role="note" className="rounded-card border-s-4 border-status-warning bg-surface p-4 text-sm leading-relaxed">
            {english ? 'Preliminary guidance — pending approval.' : 'إرشادات أولية — مراجعة إجراءات الخصوصية والتواصل جارية قبل اعتماد تكامل Meta.'}
          </p>}
          <LegalContents sections={doc.sections} locale={locale} />
          <Sections content={doc} />
          {!locale && <section lang="en" dir="ltr" className="flex flex-col gap-4 border-t border-border-subtle pt-7">
            <h2 className="text-2xl font-bold">{content.en.title}</h2>
            <p className="leading-relaxed text-text-secondary">{content.en.intro}</p>
            <Sections content={content.en} level="h3" />
          </section>}
          <section className="flex flex-col gap-2 border-t border-border-subtle pt-4 text-sm">
            <h2 className="font-semibold">{content.path === '/data-deletion' ? (english ? 'Request data deletion' : 'إرسال طلب حذف البيانات') : (english ? 'Report a security concern' : 'الإبلاغ عن مشكلة أمنية')}</h2>
            {contactEmail ? (
              <a className="break-all font-semibold text-action-secondary underline underline-offset-4" href={`mailto:${contactEmail}?subject=${encodeURIComponent(content.emailSubject)}`} dir="ltr">{contactEmail}</a>
            ) : (
              <div role="note" className="flex flex-col gap-2 text-text-secondary">
                {!english && <p>بريد التواصل المخصص غير مُهيّأ حاليًا. تحقّق من وسائل التواصل الرسمية المتاحة.</p>}
                {locale !== "ar" && <p lang="en" dir="ltr">A contact email has not yet been configured. Check the available official contact channels.</p>}
              </div>
            )}
            <a className="font-medium text-action-secondary underline underline-offset-4" href={localizedHref("/contact", locale ?? "ar")}>{english ? "Contact" : "تواصل معنا"}</a>
          </section>
        </Container>
      </Section>
    </>
  );
}
