import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { LegalPageView } from '@/components/pages/LegalPageView';
import { TrustPageView } from '@/components/pages/TrustPageView';
import { buildSectionPayloads, composePageContent, defaultSectionPayloads, extractPageValues, LEGAL_PAGE_KEYS, type LegalPageContent, type ManagedTrustContent } from '@/content/cms/registry';

describe('legal publication states', () => {
  for (const key of LEGAL_PAGE_KEYS) {
    it(`fails closed for legacy ${key} and round-trips approval separately`, () => {
      const legacy = defaultSectionPayloads(key);
      delete legacy.publication;
      const draft = composePageContent(key, legacy);
      const initial = extractPageValues(key, draft);
      expect(initial.publication.approved).toBe(false);
      const render = (content: typeof draft) =>
        key === 'privacy' || key === 'terms'
          ? renderToStaticMarkup(<LegalPageView content={content as LegalPageContent} />)
          : renderToStaticMarkup(<TrustPageView content={content as ManagedTrustContent} contactEmail={null} />);
      expect(render(draft)).toMatch(/قيد الإعداد|إرشادات أولية/);
      const invalid = structuredClone(initial);
      invalid.publication.approved = true;
      expect(() => composePageContent(key, buildSectionPayloads(key, invalid))).toThrow();
      initial.publication = { approved: true, effectiveDate: '2026-12-31', responsibleParty: 'Test owner' };
      const published = composePageContent(key, buildSectionPayloads(key, initial));
      expect(render(published)).not.toMatch(/قيد الإعداد|إرشادات أولية/);
      expect(render(published)).toContain('2026-12-31');
      expect(render(published)).toContain('Test owner');
      expect(render(published)).toContain('lang="en"');
    });
  }
  it('retains legacy Arabic legal overrides when new sections are missing', () => {
    const legacy = defaultSectionPayloads('privacy');
    delete legacy.publication;
    delete legacy.en;
    legacy.legal = { ...legacy.legal, intro: 'Existing published introduction' };
    const result = composePageContent('privacy', legacy);
    expect(result.page.intro).toBe('Existing published introduction');
    expect(result.publication.approved).toBe(false);
    expect(result.en.title).toBeTruthy();
  });
});
