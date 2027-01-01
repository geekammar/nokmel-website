import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { TrustPageView } from '@/components/pages/TrustPageView';
import { deletionContent, securityContent } from '@/content/trust';

describe('trust pages', () => {
  for (const content of [deletionContent, securityContent]) {
    it(`renders bilingual guidance and an honest missing-contact state for ${content.path}`, () => {
      const html = renderToStaticMarkup(<TrustPageView content={content} contactEmail={null} />);
      expect(html).toContain(content.ar.title);
      // React escapes ampersands in rendered HTML; test the actual encoded heading.
      expect(html).toContain(content.en.title.replaceAll('&', '&amp;'));
      expect(html).toContain('lang="en"');
      expect(html).toContain('dir="ltr"');
      expect(html).toContain('href="/contact"');
      expect(html).toContain('href="/legal"');
      expect(html).not.toContain('href="/privacy"');
      expect(html).not.toContain('href="/terms"');
      expect(html).not.toContain('mailto:');
      expect(html).toContain('A contact email has not yet been configured');
    });
    it(`uses the configured contact without claiming automatic deletion for ${content.path}`, () => {
      const html = renderToStaticMarkup(<TrustPageView content={content} contactEmail="privacy@example.test" />);
      expect(html).toContain('mailto:privacy@example.test?subject=');
      expect(html).toContain(encodeURIComponent(content.emailSubject));
      expect(html).not.toContain('A contact email has not yet been configured');
    });
  }
});
