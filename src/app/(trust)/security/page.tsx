import type { Metadata } from 'next';
import { TrustPageView } from '@/components/pages/TrustPageView';
import { securityContent } from '@/content/trust';
import { pageMetadata } from '@/lib/seo';
import { loadPublicSettings } from '@/lib/settings/service';

export function generateMetadata(): Metadata {
  return {
    ...pageMetadata({ title: `${securityContent.ar.title} — نكمّل`, description: 'مبادئ حماية الحساب والبيانات والإبلاغ عن المشكلات الأمنية في نكمّل.', path: securityContent.path }),
    // Draft guidance is directly accessible but deliberately excluded from indexing.
    robots: { index: false, follow: false },
  };
}

export default async function TrustPage() {
  const { settings } = await loadPublicSettings();
  return <TrustPageView content={securityContent} contactEmail={settings.contactEmail} />;
}
