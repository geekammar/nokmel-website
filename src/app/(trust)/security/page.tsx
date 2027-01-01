import { resolvePublicContact } from '@/lib/settings/public-contact';
import { loadPublicSettings } from '@/lib/settings/service';
import type { Metadata } from 'next';
import { TrustPageView } from '@/components/pages/TrustPageView';
import { getPublicPageBundle } from '@/lib/cms/public-page';
import { pageMetadataForSeo } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPublicPageBundle('security');
  return pageMetadataForSeo('security', seo);
}

export default async function TrustPage() {
  const [{ content }, { settings }] = await Promise.all([getPublicPageBundle('security'), loadPublicSettings()]);
  return <TrustPageView locale="ar" content={content} contactEmail={resolvePublicContact(settings).contactEmail} />;
}
