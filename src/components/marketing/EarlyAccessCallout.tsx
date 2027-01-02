import { localizedHref } from '@/i18n/public-ui';
import type { Locale } from '@/i18n/config';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import type { HomeContent } from '@/content/ar/home';

export function EarlyAccessCallout({
  content, locale = 'ar',
}: {
  content: HomeContent['pricingTeaser'];
  locale?: Locale;
}) {
  return (
    <Section tone="surface" spacing="compact" className="max-sm:!py-6">
      <Container>
        <div className="rounded-card border border-border-subtle bg-page p-5 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold sm:text-3xl">{content.title}</h2>
            <p className="mt-2 leading-relaxed text-text-secondary">{content.body}</p>
          </div>
          <div className="mt-4 flex flex-row flex-wrap items-center gap-3 lg:mt-0 lg:shrink-0 lg:flex-col lg:items-end">
            <Button href={localizedHref(content.primaryCta.href, locale)} size="lg">
              {content.primaryCta.label}
            </Button>
            <TextLink
              href={localizedHref(content.secondaryCta.href, locale)}
              className="inline-flex min-h-control items-center"
            >
              {content.secondaryCta.label}
            </TextLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
