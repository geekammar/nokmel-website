import { resolvePublicContact } from '@/lib/settings/public-contact';
import { loadPublicSettings } from '@/lib/settings/service';
import type { Metadata } from 'next';
import { LegalPageView } from '@/components/pages/LegalPageView';
import { getPublicPageBundle } from '@/lib/cms/public-page';
import { isJoinIntakeEnabled } from '@/lib/join/intake-gate';
import { pageMetadataForSeo } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getPublicPageBundle('privacy');
  return pageMetadataForSeo('privacy', bundle.seo, 'en', bundle.content.en);
}

export default async function PrivacyPage() {
  const [{ content }, { settings }] = await Promise.all([getPublicPageBundle('privacy'), loadPublicSettings()]);
  return <LegalPageView locale="en" current="/privacy" content={content} contactEmail={resolvePublicContact(settings).contactEmail} intakeEnabled={isJoinIntakeEnabled()} />;
}
