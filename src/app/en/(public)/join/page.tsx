import type { Metadata } from 'next';
import { PublicJoinPage } from '@/components/pages/PublicJoinPage';
import { getPublicPageBundle } from '@/lib/cms/public-page';
import { pageMetadataForSeo } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getPublicPageBundle('join', 'en');
  return pageMetadataForSeo('join', bundle.seo, 'en');
}
export default function JoinPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <PublicJoinPage searchParams={searchParams} locale="en" />;
}
