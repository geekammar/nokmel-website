import type { Metadata } from 'next';
import { TrustPageView } from '@/components/pages/TrustPageView';
import { deletionContent } from '@/content/trust';
import { pageMetadata } from '@/lib/seo';
import { loadPublicSettings } from '@/lib/settings/service';

export function generateMetadata(): Metadata {
  return {
    ...pageMetadata({ title: `${deletionContent.ar.title} — نكمّل`, description: 'إرشادات طلب حذف البيانات المرتبطة بحساب أو متجر أو محادثة عبر نكمّل.', path: deletionContent.path }),
    // Draft guidance is directly accessible but deliberately excluded from indexing.
    robots: { index: false, follow: false },
  };
}

export default async function TrustPage() {
  const { settings } = await loadPublicSettings();
  return <TrustPageView content={deletionContent} contactEmail={settings.contactEmail} />;
}
