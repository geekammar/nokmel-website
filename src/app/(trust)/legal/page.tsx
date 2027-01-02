import type { Metadata } from 'next';
import { LegalTabs } from '@/components/pages/LegalTabs';
import { PageHero } from '@/components/sections/Hero';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';

export const metadata: Metadata = {
  title: 'القانونية والثقة | Nokmel',
  description: 'سياسة الخصوصية والشروط والأحكام وحذف البيانات والأمان والثقة.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/legal', languages: { ar: '/legal', en: '/en/legal', 'x-default': '/legal' } },
};

export default function LegalHub() {
  return <>
    <PageHero title="القانونية والثقة" lead="سياسات نكمّل وإرشادات حماية بياناتك وحقوقك." />
    <Section spacing="compact">
      <Container className="flex max-w-3xl flex-col gap-6">
        <LegalTabs />
      </Container>
    </Section>
  </>;
}
