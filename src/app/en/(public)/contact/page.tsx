import type { Metadata } from 'next';
import { ContactView } from '@/components/pages/ContactView';
import { getPublicPageBundle } from '@/lib/cms/public-page';
import { pageMetadataForSeo } from '@/lib/seo';
import { resolvePublicContact } from '@/lib/settings/public-contact';
import { publicSettingsChannels } from '@/lib/settings/model';
import { loadPublicSettings } from '@/lib/settings/service';

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getPublicPageBundle('contact', 'en');
  return pageMetadataForSeo('contact', bundle.seo, 'en');
}

export default async function ContactPage() {
  const [bundle, settings] = await Promise.all([
    getPublicPageBundle('contact', 'en'),
    loadPublicSettings(),
  ]);
  return (
    <ContactView locale="en"
      content={bundle.content}
      channels={publicSettingsChannels(resolvePublicContact(settings.settings))}
    />
  );
}
