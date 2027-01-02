import type { Metadata } from 'next';
import { PricingView } from '@/components/pages/PricingView';
import { getPublicPageBundle } from '@/lib/cms/public-page';
import { getPublicPlans } from '@/lib/plans/service';
import { pageMetadataForSeo } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getPublicPageBundle('pricing', 'en');
  return pageMetadataForSeo('pricing', bundle.seo, 'en');
}

export default async function PricingPage() {
  const [bundle, plansResult] = await Promise.all([
    getPublicPageBundle('pricing', 'en'),
    getPublicPlans(),
  ]);
  return <PricingView locale="en" content={bundle.content} plans={plansResult.plans} />;
}
