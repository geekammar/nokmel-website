import { PublicSiteLayout } from '@/components/layout/PublicSiteLayout';

export const dynamic = 'force-dynamic';

export default function PublicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <PublicSiteLayout locale="ar" >{children}</PublicSiteLayout>;
}
