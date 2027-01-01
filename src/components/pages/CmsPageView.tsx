import { ContactView } from '@/components/pages/ContactView';
import { FeaturesView } from '@/components/pages/FeaturesView';
import { HomeView } from '@/components/pages/HomeView';
import { JoinView } from '@/components/pages/JoinView';
import { TrustPageView } from '@/components/pages/TrustPageView';
import { LegalPageView } from '@/components/pages/LegalPageView';
import { PricingView } from '@/components/pages/PricingView';
import type { ContactContent } from '@/content/ar/contact';
import type { FeaturesContent } from '@/content/ar/features';
import type { HomeContent } from '@/content/ar/home';
import type { JoinContent } from '@/content/ar/join';
import type { PricingContent } from '@/content/ar/pricing';
import type { CmsPageContent, CmsPageKey, LegalPageContent, ManagedTrustContent } from '@/content/cms/registry';

/**
 * Renders the same public page views used by the live routes. Only the
 * owner-authorized preview route uses this switch; public routes call the
 * typed views directly.
 */
export function CmsPageView({
  pageKey,
  content,
  contactEmail = null,
}: {
  pageKey: CmsPageKey;
  content: CmsPageContent[CmsPageKey];
  contactEmail?: string | null;
}) {
  switch (pageKey) {
    case 'home':
      return <HomeView content={content as HomeContent} />;
    case 'features':
      return <FeaturesView content={content as FeaturesContent} />;
    case 'pricing':
      return <PricingView content={content as PricingContent} plans={[]} />;
    case 'join':
      return <JoinView content={content as JoinContent} preview />;
    case 'contact':
      return <ContactView content={content as ContactContent} />;
    case 'privacy':
    case 'terms':
      return <LegalPageView current={`/${pageKey}`} content={content as LegalPageContent} contactEmail={contactEmail} />;
    case 'data-deletion':
    case 'security':
      return <TrustPageView content={content as ManagedTrustContent} contactEmail={contactEmail} />;
  }
}
