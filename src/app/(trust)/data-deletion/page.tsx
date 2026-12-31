import { OFFICIAL_LEGAL_CONTACT } from '@/content/legal-publication';
import type { Metadata } from 'next';
import { TrustPageView } from '@/components/pages/TrustPageView';
import { getPublicPageBundle } from '@/lib/cms/public-page';
import { pageMetadataForSeo } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPublicPageBundle('data-deletion');
  return pageMetadataForSeo('data-deletion', seo);
}

export default async function TrustPage() {
  const { content } = await getPublicPageBundle('data-deletion');
  return <TrustPageView content={content} contactEmail={OFFICIAL_LEGAL_CONTACT} />;
}
