import type { Locale } from '@/i18n/config';
import { ProductVisual } from '@/components/marketing/product-visual/ProductVisual';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import type { HomeContent } from '@/content/ar/home';
import { HeroContent } from './HeroContent';
import styles from './ProductHero.module.css';

export function ProductHero({
  content,
  showcaseVisible,
  locale = 'ar',
}: {
  content: HomeContent;
  showcaseVisible: boolean;
  locale?: Locale;
}) {
  return (
    <Section
      data-testid="product-hero-section"
      className={`${styles.hero} ${showcaseVisible ? '' : styles.textOnlySection} max-sm:!pt-6 !pb-0`}
      spacing="compact"
    >
      <span className={styles.heroShapeOne} aria-hidden="true" />
      <span className={styles.heroShapeTwo} aria-hidden="true" />
      <Container
        className={`${styles.grid} ${showcaseVisible ? styles.withVisual : styles.textOnly}`}
        data-testid="product-hero"
        data-layout={showcaseVisible ? 'two-column' : 'text-only'}
      >
        <HeroContent hero={content.hero} locale={locale} />
        {showcaseVisible ? (
          <div className={styles.visual}>
            <ProductVisual locale={locale} />
          </div>
        ) : null}
      </Container>
    </Section>
  );
}
