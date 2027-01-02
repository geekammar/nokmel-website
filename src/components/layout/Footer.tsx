import { AnalyticsPreferences } from '@/components/analytics/AnalyticsPreferences';
import { Logo } from '@/components/brand/Logo';
import { Container } from '@/components/ui/Container';
import type { Locale } from '@/i18n/config';
import { publicUi } from '@/i18n/public-ui';
import { loadPublicSettings } from '@/lib/settings/service';
import { resolvePublicContact } from '@/lib/settings/public-contact';
import { publicSettingsChannels } from '@/lib/settings/model';

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <a
        href={href}
        className="inline-flex min-h-[2.5rem] items-center text-sm text-text-secondary hover:text-text-primary lg:min-h-control"
      >
        {label}
      </a>
    </li>
  );
}

function externalProps(href: string): { target?: '_blank'; rel?: 'noopener noreferrer' } {
  return href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}

export async function Footer({
  analyticsAvailable = false,
  locale = 'ar',
}: {
  analyticsAvailable?: boolean;
  locale?: Locale;
}) {
  const ar = publicUi(locale);
  const channelNames = { email: 'Email', phone: 'Phone', telegram: 'Telegram', whatsapp: 'WhatsApp', instagram: 'Instagram', facebook: 'Facebook', x: 'X' };
  const result = await loadPublicSettings();
  const channels = publicSettingsChannels(resolvePublicContact(result.settings));
  return (
    <footer data-theme="dark" className="border-t border-border-subtle bg-page text-text-primary">
      <Container className="py-5 sm:py-6 lg:py-10">
        <div className="grid grid-cols-1 gap-y-4 sm:gap-y-5 lg:grid-cols-[1.6fr_1fr_1fr] lg:gap-x-12 lg:gap-y-8">
          <div className="flex flex-col gap-2.5 lg:col-span-1">
            <Logo variant="dark-surface" size={36} withWordmark wordmarkLang={locale} />
            <p className="max-w-sm text-sm leading-relaxed text-text-secondary">
              {ar.footer.description}
            </p>
            <p className="text-sm font-semibold text-brand-highlight">{ar.footer.tagline}</p>
          </div>
          <nav aria-label={ar.nav.footerExplore}>
            <h2 className="sr-only text-sm font-bold lg:not-sr-only">{ar.footer.exploreTitle}</h2>
            <ul className="mt-0 grid list-none grid-cols-2 gap-x-4 p-0 sm:grid-cols-3 lg:mt-2 lg:flex lg:flex-col">
              {ar.footer.explore.map((item) => (
                <FooterLink key={item.href} {...item} />
              ))}
            </ul>
          </nav>
          <nav aria-label={ar.footer.legalTitle} className="hidden lg:block">
            <h2 className="text-sm font-bold">{ar.footer.legalTitle}</h2>
            <ul className="mt-2 flex list-none flex-col p-0">
              {ar.footer.legal.map((item) => (
                <FooterLink key={item.href} {...item} />
              ))}
            </ul>
          </nav>
        </div>

        {channels.length > 0 ? (
          <nav
            aria-label={ar.footer.contactTitle}
            data-testid="footer-contact"
            className="mt-3 border-t border-border-subtle pt-2"
          >
            <ul className="mt-1.5 flex list-none flex-wrap gap-x-5 gap-y-0 p-0 text-sm">
              {channels.map((channel) => (
                <li key={channel.type}>
                  <a
                    href={channel.href}
                    className="inline-flex min-h-[2.5rem] items-center break-all text-text-secondary hover:text-text-primary lg:min-h-control"
                    {...externalProps(channel.href)}
                  >
                    {channel.type === 'email' ? channel.value : locale === 'en' ? channelNames[channel.type] : channel.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        <div className="mt-5 flex flex-col gap-2 border-t border-border-subtle pt-4 lg:mt-8 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:pt-6">
          <AnalyticsPreferences locale={locale} available={analyticsAvailable} />
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <nav aria-label={ar.footer.legalTitle} className="lg:hidden">
              <ul className="flex list-none flex-wrap items-center gap-x-5 p-0">
                {ar.footer.legal.map((item) => (
                  <FooterLink key={item.href} {...item} />
                ))}
              </ul>
            </nav>
            <p className="text-sm text-text-secondary">{ar.footer.rights}</p>
          </div>
        </div>
        <p className="mt-2 text-xs leading-5 text-text-secondary">
          {ar.footer.earlyAccessNote}
        </p>
      </Container>
    </footer>
  );
}
