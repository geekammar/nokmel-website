import type { Locale } from '@/i18n/config';
import { BenefitsGrid } from '@/components/marketing/BenefitsGrid';
import { EarlyAccessCallout } from '@/components/marketing/EarlyAccessCallout';
import { HowItWorks } from '@/components/marketing/HowItWorks';
import { ProductHero } from '@/components/marketing/product-hero/ProductHero';
import { FaqSection } from '@/components/sections/Faq';
import { CtaBand } from '@/components/sections/Hero';
import type { HomeContent } from '@/content/ar/home';

export function HomeView({ content, locale = 'ar' }: { content: HomeContent; locale?: Locale }) {
  return (
    <>
      <ProductHero locale={locale} content={content} showcaseVisible={content.showcase.visible} />
      <BenefitsGrid content={content.capabilities} />
      <HowItWorks content={content.steps} />
      <EarlyAccessCallout locale={locale} content={content.pricingTeaser} />
      <FaqSection locale={locale} title={content.faq.title} items={content.faq.items} />
      <CtaBand locale={locale}
        title={content.finalCta.title}
        body={content.finalCta.body}
        primary={content.finalCta.primaryCta}
        secondary={content.finalCta.secondaryCta}
      />
    </>
  );
}
