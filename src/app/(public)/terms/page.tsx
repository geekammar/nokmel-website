import type { Metadata } from 'next';
import { LegalPageView } from '@/components/pages/LegalPageView';
import { loadPublicSettings } from '@/lib/settings/service';
import { getPublicPageBundle } from '@/lib/cms/public-page';
import { pageMetadataForSeo } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getPublicPageBundle('terms');
  return pageMetadataForSeo('terms', bundle.seo);
}

export default async function TermsPage() {
  const [{ content }, { settings }] = await Promise.all([getPublicPageBundle('terms'), loadPublicSettings()]);
  return <LegalPageView content={content} contactEmail={settings.contactEmail} />;
}
