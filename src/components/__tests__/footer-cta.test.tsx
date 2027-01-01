import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it } from 'vitest';
import { Footer } from '@/components/layout/Footer';
import { CtaBand } from '@/components/sections/Hero';
import { ar } from '@/i18n/messages/ar';

const originalDatabaseUrl = process.env.DATABASE_URL;

afterEach(() => {
  if (originalDatabaseUrl === undefined) delete process.env.DATABASE_URL;
  else process.env.DATABASE_URL = originalDatabaseUrl;
});

describe('final CTA', () => {
  it('keeps both actions and 44px touch targets while allowing long CMS text to wrap', () => {
    const longTitle = 'جاهز تخلّي بزنسك يكمل مع فريقك وعملائك في كل مكان؟';
    const longBody =
      'سجّل اهتمامك بالانضمام المبكر، وسنراجع طلبك للتواصل معك بشأن الخطوة التالية. يمكن أن يمتد هذا النص ليشرح الفكرة بهدوء ووضوح دون أن يدفع الأزرار خارج الشاشة أو يقطع أي كلمة.';
    const html = renderToStaticMarkup(
      <CtaBand
        title={longTitle}
        body={longBody}
        primary={{ label: 'اطلب الانضمام', href: '/join' }}
        secondary={{ label: 'استعرض الميزات', href: '/features' }}
      />,
    );

    expect(html).toContain('data-testid="final-cta-section"');
    expect(html).toContain('data-testid="final-cta-actions"');
    expect(html).toContain(`href="/join"`);
    expect(html).toContain(`href="/features"`);
    expect(html).toContain(longTitle);
    expect(html).toContain(longBody);
    expect(html.match(/min-h-control/g)?.length).toBeGreaterThanOrEqual(2);
    expect(html).not.toMatch(/height:\s*\d+px/);
  });
});

describe('shared footer', () => {
  it('keeps all navigation and legal links, rights and early-access status without contact settings', async () => {
    delete process.env.DATABASE_URL;
    const html = renderToStaticMarkup(await Footer({ analyticsAvailable: false }));

    for (const item of ar.footer.explore) {
      expect(html, item.label).toContain(`href="${item.href}"`);
      expect(html, item.label).toContain(item.label);
    }
    for (const item of ar.footer.legal) {
      expect(html, item.label).toContain(`href="${item.href}"`);
      expect(html, item.label).toContain(item.label);
    }
    expect(html).toContain(ar.footer.description);
    expect(html).toContain(ar.footer.tagline);
    expect(html).toContain(ar.footer.rights);
    expect(html).toContain(ar.footer.earlyAccessNote);
    expect(html).toContain('data-theme="dark"');
    expect(html).toContain('aria-label="روابط الاستكشاف"');
    expect(html).toContain('aria-label="القانونية"');
    expect(html).toContain('min-h-[2.5rem]');
    expect(html).toContain('data-testid="footer-contact"');
    expect(html).toContain('mailto:support@nokmel.tech');
    expect(html).not.toContain('href="/privacy"');
    expect(html).not.toContain('href="/terms"');
  });
});
