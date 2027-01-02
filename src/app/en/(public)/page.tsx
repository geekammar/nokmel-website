import type { Metadata } from 'next';
import { HomeView } from '@/components/pages/HomeView';
import { getPublicPageBundle } from '@/lib/cms/public-page';
import { pageMetadataForSeo } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getPublicPageBundle('home', 'en');
  return pageMetadataForSeo('home', bundle.seo, 'en');
}

export default async function HomePage() {
  const { content } = await getPublicPageBundle('home', 'en');
  return <HomeView locale="en" content={content} />;
}
