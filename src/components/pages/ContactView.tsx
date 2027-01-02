import type { Locale } from '@/i18n/config';
import { localizedHref } from '@/i18n/public-ui';
import { CtaBand, PageHero } from '@/components/sections/Hero';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import type { ContactContent } from '@/content/ar/contact';
import type { PublicChannel } from '@/lib/settings/model';

type ContactChannel = { type: string; label: string; value?: string; href: string };

export function ContactView({
  content,
  channels,
  locale = 'ar',
}: {
  content: ContactContent;
  channels?: PublicChannel[];
  locale?: Locale;
}) {
  const effectiveChannels: ContactChannel[] =
    channels && channels.length > 0 ? channels : content.channels;
  const labels: Record<string, string> = { email: 'Email', phone: 'Phone', telegram: 'Telegram', whatsapp: 'WhatsApp', instagram: 'Instagram', facebook: 'Facebook', x: 'X' };
  const email = effectiveChannels.find((channel) => channel.type === 'email');
  return (
    <>
      <PageHero title={content.hero.title} lead={locale === 'ar' && content.hero.lead === 'هنا ستُنشر وسائل التواصل الرسمية الخاصة بموقع نكمّل.' ? 'راسلنا للاستفسارات المتعلقة بنكمّل أو طلبات الخصوصية والدعم.' : content.hero.lead} />

      <Section spacing="compact">
        <Container className="flex max-w-3xl flex-col gap-6">
          <h2 className="text-xl font-bold sm:text-2xl">{content.channelsTitle}</h2>
          {effectiveChannels.length > 0 ? (
            <ul
              className="flex list-none flex-col divide-y divide-border-subtle rounded-card border border-border-subtle bg-surface px-4"
              data-testid="contact-channels"
            >
              {effectiveChannels.map((channel) => (
                <li key={`${channel.type}-${channel.href}`} className="flex flex-wrap items-center justify-between gap-2 py-3">
                  <span className="text-sm font-semibold text-text-primary">
                    {locale === 'en' ? labels[channel.type] ?? channel.label : channel.label}
                  </span>
                  <a
                    href={channel.href}
                    className="inline-flex min-h-control min-w-0 items-center break-all text-sm font-medium text-action-secondary underline-offset-4 hover:underline"
                    {...(channel.href.startsWith('http')
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    {channel.value ? (
                      <span dir="ltr">{channel.value}</span>
                    ) : (
                      locale === 'en' ? labels[channel.type] ?? channel.label : channel.label
                    )}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p
              role="note"
              className="max-w-2xl rounded-card border-s-4 border-status-warning bg-surface p-4 leading-relaxed text-text-secondary"
            >
              {content.emptyNote}
            </p>
          )}
          {email && <div className="flex flex-col gap-2">
            <h2 className="text-lg font-bold">{locale === 'en' ? 'How can we help?' : 'كيف يمكننا مساعدتك؟'}</h2>
            <a className="inline-flex min-h-control items-center text-action-secondary underline" href={`${email.href}?subject=General%20inquiry`}>{locale === 'en' ? 'General inquiry or support' : 'استفسار عام أو دعم'}</a>
            <a className="inline-flex min-h-control items-center text-action-secondary underline" href={localizedHref("/data-deletion", locale)}>{locale === "en" ? "Privacy and data deletion" : "الخصوصية وحذف البيانات"}</a>
            <a className="inline-flex min-h-control items-center text-action-secondary underline" href={`${email.href}?subject=Security%20report`}>{locale === 'en' ? 'Report a security concern' : 'الإبلاغ عن مشكلة أمنية'}</a>
          </div>}
        </Container>
      </Section>

      <CtaBand locale={locale}
        title={content.joinSuggestion.title}
        body={content.joinSuggestion.body}
        primary={content.joinSuggestion.primaryCta}
      />
    </>
  );
}
