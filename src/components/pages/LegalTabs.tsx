import Link from 'next/link';

export const legalLinks = [
  { href: '/privacy', ar: 'سياسة الخصوصية', en: 'Privacy policy' },
  { href: '/terms', ar: 'الشروط والأحكام', en: 'Terms & conditions' },
  { href: '/data-deletion', ar: 'حذف البيانات', en: 'Data deletion' },
  { href: '/security', ar: 'الأمان والثقة', en: 'Security & trust' },
] as const;

export function LegalTabs({ current }: { current?: string }) {
  return <nav aria-label="القانونية والثقة / Legal & Trust" className="flex flex-col gap-3">
    {current !== '/legal' && <Link href="/legal" className="font-semibold text-action-secondary underline">المركز القانوني والثقة / Legal & Trust</Link>}
    <ul className="grid list-none grid-cols-2 gap-2 p-0 sm:grid-cols-4">
      {legalLinks.map(({ href, ar, en }) => <li key={href}>
        <Link href={href} aria-current={current === href ? 'page' : undefined}
          className={`flex h-full min-h-control flex-col justify-center rounded-card border border-border-subtle p-3 text-sm font-semibold ${current === href ? 'bg-action-primary-bg text-white' : 'bg-surface text-text-primary'}`}>
          <span>{ar}</span><span lang="en" dir="ltr" className="mt-1 text-xs font-normal">{en}</span>
        </Link>
      </li>)}
    </ul>
  </nav>;
}
