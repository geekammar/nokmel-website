import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';


// These public trust routes deliberately never mount the public analytics tag.
export const dynamic = 'force-dynamic';

export default function TrustLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <a href="#main-content" className="skip-link rounded-control bg-action-primary-bg px-4 py-2 text-sm font-semibold" style={{ color: 'var(--action-primary-fg)' }}>Skip to content</a>
      <Header locale="en" />
      <main id="main-content" className="flex-1">{children}</main>
      <Footer locale="en" analyticsAvailable={false} />
    </>
  );
}
