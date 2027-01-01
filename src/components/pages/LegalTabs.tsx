import Link from 'next/link';

export const legalLinks = [
  { href: '/privacy', ar: 'سياسة الخصوصية', en: 'Privacy policy', description: 'كيف نجمع البيانات ونستخدمها ونحميها.' },
  { href: '/terms', ar: 'الشروط والأحكام', en: 'Terms & conditions', description: 'شروط استخدام نكمّل ومسؤوليات الأطراف.' },
  { href: '/data-deletion', ar: 'حذف البيانات', en: 'Data deletion', description: 'خطوات تقديم طلب حذف بياناتك الشخصية.' },
  { href: '/security', ar: 'الأمان والثقة', en: 'Security & trust', description: 'مبادئ الأمان والإبلاغ عن المشكلات.' },
] as const;

export function LegalBackLink() {
  return <nav aria-label="المسار القانوني">
    <Link href="/legal" className="inline-flex min-h-control items-center gap-2 text-sm font-semibold text-action-secondary underline-offset-4 hover:underline">
      <span aria-hidden="true">›</span> المركز القانوني والثقة
    </Link>
  </nav>;
}

export function LegalTabs() {
  return <nav aria-label="القانونية والثقة">
    <ul className="grid list-none gap-3 p-0 sm:grid-cols-2">
      {legalLinks.map(({ href, ar, description }) => <li key={href}>
        <Link href={href} className="flex h-full min-h-control items-center justify-between gap-3 rounded-card border border-border-subtle bg-surface p-4 text-text-primary hover:border-border-interactive">
          <span className="flex min-w-0 flex-col gap-1"><span className="text-lg font-semibold">{ar}</span><span className="text-sm leading-relaxed text-text-secondary">{description}</span></span>
          <span aria-hidden="true" className="text-xl text-action-secondary">‹</span>
        </Link>
      </li>)}
    </ul>
  </nav>;
}
