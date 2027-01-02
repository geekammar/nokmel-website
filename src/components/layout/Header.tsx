import { Logo } from '@/components/brand/Logo';
import { MobileMenu } from '@/components/layout/MobileMenu';
import { DesktopNavLinks } from '@/components/layout/NavLinks';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import type { Locale } from '@/i18n/config';
import { publicUi, localizedHref } from '@/i18n/public-ui';
import { LanguageSwitch } from './LanguageSwitch';
import { site } from '@/lib/site';

export function Header({ locale = 'ar' }: { locale?: Locale }) {
  const ar = publicUi(locale);
  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-surface">
      <Container className="relative flex min-h-16 items-center justify-between gap-x-2 py-2">
        <a href={localizedHref("/", locale)} aria-label={ar.nav.home} className="inline-flex items-center">
          <Logo variant="primary" size={28} withWordmark wordmarkLang={locale} />
        </a>
        <nav aria-label={ar.nav.primary} className="hidden lg:block">
          <DesktopNavLinks items={ar.nav.items} />
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden lg:block"><LanguageSwitch locale={locale} /></div>
          <Button href={localizedHref("/join", locale)} size="md" className="whitespace-nowrap px-4 text-sm sm:px-5 sm:text-base">
            {locale === 'en' ? 'Join' : site.ctaLabel}
          </Button>
          <MobileMenu
            items={ar.nav.items}
            locale={locale}
            labels={{ open: ar.nav.menu, close: ar.nav.closeMenu, panel: ar.nav.mobile }}
          />
        </div>
      </Container>
    </header>
  );
}
