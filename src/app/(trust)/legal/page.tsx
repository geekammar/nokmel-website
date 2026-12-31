import type { Metadata } from 'next';
import { LegalTabs } from '@/components/pages/LegalTabs';
import { PageHero } from '@/components/sections/Hero';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { OFFICIAL_LEGAL_CONTACT } from '@/content/legal-publication';

export const metadata: Metadata = {
  title: 'القانونية والثقة | Nokmel',
  description: 'سياسة الخصوصية والشروط والأحكام وحذف البيانات والأمان والثقة.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/legal' },
};

export default function LegalHub() {
  return <>
    <PageHero title="القانونية والثقة" lead="سياسات نكمّل وإرشادات حماية بياناتك وحقوقك." />
    <Section spacing="compact">
      <Container className="flex max-w-3xl flex-col gap-6">
        <p lang="en" dir="ltr" className="text-text-secondary">Legal & Trust — Nokmel policies, your data and your rights. All documents are available in Arabic and English.</p>
        <LegalTabs current="/legal" />
        <a href={`mailto:${OFFICIAL_LEGAL_CONTACT}`} dir="ltr" className="text-action-secondary underline">{OFFICIAL_LEGAL_CONTACT}</a>
      </Container>
    </Section>
  </>;
}
