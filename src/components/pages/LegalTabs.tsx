import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import { publicPath } from '@/i18n/routes';

export const legalLinks = [
  { href: '/privacy', ar: 'سياسة الخصوصية', en: 'Privacy policy', description: 'كيف نجمع البيانات ونستخدمها ونحميها.', descriptionEn: 'How we collect, use and protect data.' },
  { href: '/terms', ar: 'الشروط والأحكام', en: 'Terms & conditions', description: 'شروط استخدام نكمّل ومسؤوليات الأطراف.', descriptionEn: 'Rules for using Nokmel and each party’s responsibilities.' },
  { href: '/data-deletion', ar: 'حذف البيانات', en: 'Data deletion', description: 'خطوات تقديم طلب حذف بياناتك الشخصية.', descriptionEn: 'How to request deletion of your personal data.' },
  { href: '/security', ar: 'الأمان والثقة', en: 'Security & trust', description: 'مبادئ الأمان والإبلاغ عن المشكلات.', descriptionEn: 'Security principles and how to report a concern.' },
] as const;

export function LegalBackLink({ locale = 'ar' }: { locale?: Locale }) {
  return <nav aria-label={locale === "en" ? "Legal navigation" : "المسار القانوني"}>
    <Link href={publicPath("/legal", locale)} className="inline-flex min-h-control items-center gap-2 text-sm font-semibold text-action-secondary underline-offset-4 hover:underline">
      <span aria-hidden="true">{locale === "en" ? "‹" : "›"}</span> {locale === "en" ? "Legal & trust" : "المركز القانوني والثقة"}
    </Link>
  </nav>;
}

export function LegalTabs({ locale = 'ar' }: { locale?: Locale }) {
  return <nav aria-label={locale === "en" ? "Legal & trust" : "القانونية والثقة"}>
    <ul className="grid list-none gap-3 p-0 sm:grid-cols-2">
      {legalLinks.map(({ href, ar, en, description, descriptionEn }) => <li key={href}>
        <Link href={publicPath(href, locale)} className="flex h-full min-h-control items-center justify-between gap-3 rounded-card border border-border-subtle bg-surface p-4 text-text-primary hover:border-border-interactive">
          <span className="flex min-w-0 flex-col gap-1"><span className="text-lg font-semibold">{locale === 'en' ? en : ar}</span><span className="text-sm leading-relaxed text-text-secondary">{locale === 'en' ? descriptionEn : description}</span></span>
          <span aria-hidden="true" className="text-xl text-action-secondary">{locale === "en" ? "›" : "‹"}</span>
        </Link>
      </li>)}
    </ul>
  </nav>;
}
