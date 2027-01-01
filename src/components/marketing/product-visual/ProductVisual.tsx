import type { Locale } from '@/i18n/config';
import {
  DEFAULT_MARKET,
  type MarketContext,
} from '@/lib/localization/market-context';
import { DeviceFrame } from './DeviceFrame';
import { MerchantPreview } from './MerchantPreview';
import { TelegramPreview } from './TelegramPreview';
import { buildDemoOrder } from './demo-data';
import styles from './ProductVisual.module.css';

export function ProductVisual({ market = DEFAULT_MARKET, locale = 'ar' }: { market?: MarketContext; locale?: Locale }) {
  const demo = buildDemoOrder(locale === 'en' ? { ...market, locale: 'en-EG' } : market, locale);
  const summary = locale === 'en' ? `Illustrative order journey: a customer browses ${demo.productName} in Telegram, adds ${demo.quantity} to the cart and confirms a cash-on-delivery order totaling ${demo.formattedTotal}. The merchant receives the same order (${demo.orderReference}) and can accept it. All data is fictional.` : `عرض توضيحي لرحلة الطلب: يبدأ العميل المحادثة في تيليجرام، ثم يتصفح المنتج ${demo.productName} بكمية ${demo.quantity} ويضيفه إلى السلة، ويؤكد الطلب بالدفع عند الاستلام بإجمالي ${demo.formattedTotal}. يظهر الطلب نفسه في لوحة التاجر بالمرجع ${demo.orderReference} بحالة ${demo.orderStateLabel} مع إجراء ${demo.merchantActionLabel}. ويظهر طلب سابق بالمرجع ${demo.secondaryOrder.orderReference} بحالة ${demo.secondaryOrder.orderStateLabel}. جميع القيم توضيحية.`;

  return (
    <figure
      dir={locale === "en" ? "ltr" : "rtl"}
      className={styles.figure}
      data-testid="product-visual"
      aria-labelledby="product-visual-summary"
    >
      <p id="product-visual-summary" className="sr-only">
        {summary}
      </p>

      <div className={styles.stage} data-testid="product-visual-stage">
        <span className={styles.stageShape} aria-hidden="true" />
        <div className={styles.devices} data-testid="device-pair">
          <div className={styles.deviceColumn}>
            <div className={styles.deviceA11yWrapper} aria-hidden="true">
              <DeviceFrame variant="telegram">
                <TelegramPreview demo={demo} locale={locale} />
              </DeviceFrame>
            </div>
          </div>

          <div className={styles.flowColumn}>
            <div
              className={styles.flowConnector}
              data-testid="flow-connector"
              data-direction={locale === 'en' ? 'right' : 'left'}
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d={locale === "en" ? "M4 12H19m-5.5-5.5L19 12l-5.5 5.5" : "M20 12H5m5.5-5.5L5 12l5.5 5.5"}
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <div className={styles.deviceColumn}>
            <div className={styles.deviceA11yWrapper} aria-hidden="true">
              <DeviceFrame variant="merchant">
                <MerchantPreview demo={demo} locale={locale} />
              </DeviceFrame>
            </div>
          </div>
        </div>

        <div className={styles.captions}>
          <p className={styles.caption} data-testid="caption-customer">
            <strong>{locale === 'en' ? 'For customers' : 'للعميل'}</strong>
            <span>{locale === 'en' ? 'Browse products and place orders in Telegram.' : 'يتصفح المنتجات ويطلبها من تيليجرام.'}</span>
          </p>
          <span className={styles.captionSpacer} aria-hidden="true" />
          <p className={styles.caption} data-testid="caption-merchant">
            <strong>{locale === 'en' ? 'For merchants' : 'للتاجر'}</strong>
            <span>{locale === 'en' ? 'Receive and manage orders from one dashboard.' : 'يستقبل الطلبات وينظمها ويتابعها من لوحة واحدة.'}</span>
          </p>
        </div>
      </div>

      <figcaption className={styles.disclosure}>
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="6.3" stroke="currentColor" strokeWidth="1.2" />
          <path d="M8 7.2v3.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="8" cy="5" r="0.9" fill="currentColor" />
        </svg>
        {locale === 'en' ? 'Illustration with sample data — not a production screenshot.' : 'عرض توضيحي ببيانات تجريبية — ليس لقطة من واجهة إنتاجية.'}
      </figcaption>
    </figure>
  );
}
