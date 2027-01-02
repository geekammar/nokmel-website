import type { Metadata } from 'next';
import { LegalTabs } from '@/components/pages/LegalTabs';
import { PageHero } from '@/components/sections/Hero';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';

export const metadata: Metadata = {
  title: 'Legal & trust | Nokmel',
  description: 'Privacy policy, terms and conditions, data deletion, security and trust.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/en/legal', languages: { ar: '/legal', en: '/en/legal', 'x-default': '/legal' } },
  openGraph: { locale: 'en_US', title: 'Legal & trust | Nokmel', description: 'Privacy, terms, data deletion and security.', url: '/en/legal' },
};

export default function LegalHub() {
  return <>
    <PageHero title="Legal & trust" lead="Nokmel policies and guidance for protecting your data and rights." />
    <Section spacing="compact">
      <Container className="flex max-w-3xl flex-col gap-6">
        <LegalTabs locale="en" />
      </Container>
    </Section>
  </>;
}
