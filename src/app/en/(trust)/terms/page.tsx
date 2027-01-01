import { resolvePublicContact } from '@/lib/settings/public-contact';
import { loadPublicSettings } from '@/lib/settings/service';
import type { Metadata } from 'next';
import { LegalPageView } from '@/components/pages/LegalPageView';
import { getPublicPageBundle } from '@/lib/cms/public-page';
import { pageMetadataForSeo } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getPublicPageBundle('terms');
  return pageMetadataForSeo('terms', bundle.seo, 'en', bundle.content.en);
}

export default async function TermsPage() {
  const [{ content }, { settings }] = await Promise.all([getPublicPageBundle('terms'), loadPublicSettings()]);
  return <LegalPageView locale="en" current="/terms" content={content} contactEmail={resolvePublicContact(settings).contactEmail} />;
}
