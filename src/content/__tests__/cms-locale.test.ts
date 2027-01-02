import { describe, expect, test } from 'vitest';
import {
  CMS_LOCALES,
  DEFAULT_FAQ_ITEMS,
  DEFAULT_CMS_LOCALE,
  assertCmsLocale,
  composePageContent,
  defaultFaqItems,
  defaultSectionPayloads,
  extractPageValues,
} from '@/content/cms/registry';
import { getPageSeoDefaults, resolveEffectiveSeo, seoFormValuesFromStored } from '@/content/cms/seo';

describe('CMS locale-aware defaults (WEBSITE-CMS-I18N-01)', () => {
  test('supports exactly ar and en with ar as the default', () => {
    expect(CMS_LOCALES).toEqual(['ar', 'en']);
    expect(DEFAULT_CMS_LOCALE).toBe('ar');
    expect(assertCmsLocale('ar')).toBe('ar');
    expect(assertCmsLocale('en')).toBe('en');
    expect(() => assertCmsLocale('fr')).toThrow();
    expect(() => assertCmsLocale(42)).toThrow();
  });

  test('keeps the Arabic defaults as the implicit locale', () => {
    expect(defaultSectionPayloads('home')).toEqual(defaultSectionPayloads('home', 'ar'));
    expect(defaultFaqItems()).toEqual(DEFAULT_FAQ_ITEMS);
    const content = composePageContent('home', defaultSectionPayloads('home'));
    expect(content.hero.headline).toBe('متجرك في المحادثة. وإدارة طلباتك في مكان واحد.');
  });

  test('serves the English defaults without changing the Arabic ones', () => {
    const english = defaultSectionPayloads('home', 'en');
    const arabic = defaultSectionPayloads('home', 'ar');
    expect((english.hero as { headline: string }).headline).toBe(
      'Your store in the chat. Your orders managed in one place.',
    );
    expect((arabic.hero as { headline: string }).headline).toBe('متجرك في المحادثة. وإدارة طلباتك في مكان واحد.');
    expect((english.capabilities as { items: { groupTitle: string }[] }).items[0].groupTitle).not.toBe(
      (arabic.capabilities as { items: { groupTitle: string }[] }).items[0].groupTitle,
    );
  });

  test('keeps default FAQ ids distinct between locales while preserving Arabic ids', () => {
    const arabic = defaultFaqItems('ar');
    const english = defaultFaqItems('en');
    expect(arabic.map((item) => item.id)).toEqual(DEFAULT_FAQ_ITEMS.map((item) => item.id));
    expect(english.map((item) => item.id)).not.toEqual(arabic.map((item) => item.id));
    expect(new Set(english.map((item) => item.id)).size).toBe(english.length);
    expect(english[0].question).not.toBe(arabic[0].question);
  });

  test('serves SEO defaults per locale', () => {
    for (const pageKey of ['home', 'features', 'pricing', 'join', 'contact'] as const) {
      expect(getPageSeoDefaults(pageKey, 'en').title).not.toBe(getPageSeoDefaults(pageKey, 'ar').title);
    }
    expect(resolveEffectiveSeo('home', null, 'en').title).toBe(getPageSeoDefaults('home', 'en').title);
    expect(resolveEffectiveSeo('home', null).title).toBe(getPageSeoDefaults('home', 'ar').title);
    expect(seoFormValuesFromStored('home', null, 'en').title).toBe(getPageSeoDefaults('home', 'en').title);
  });

  test('composes English pages through the shared Zod schemas and invariants', () => {
    const content = composePageContent('features', defaultSectionPayloads('features', 'en'), undefined, 'en');
    expect(content.hero.title).toBe('Features');
    expect(() =>
      composePageContent('home', defaultSectionPayloads('home', 'en'), undefined, 'en'),
    ).not.toThrow();
  });

  test('keeps legal pages bilingual with one shared publication for both storage locales', () => {
    for (const pageKey of ['privacy', 'terms', 'data-deletion', 'security'] as const) {
      expect(defaultSectionPayloads(pageKey, 'ar')).toEqual(defaultSectionPayloads(pageKey, 'en'));
    }
    expect(composePageContent('privacy', defaultSectionPayloads('privacy', 'en'), undefined, 'en')).toEqual(
      composePageContent('privacy', defaultSectionPayloads('privacy', 'ar'), undefined, 'ar'),
    );
  });

  test('round-trips English editor values through the same schemas', () => {
    const values = extractPageValues('home', composePageContent('home', defaultSectionPayloads('home', 'en'), undefined, 'en'));
    expect(() => composePageContent('home', defaultSectionPayloads('home', 'en'), undefined, 'en')).not.toThrow();
    expect((values.hero as { headline: string }).headline).toContain('Your store in the chat');
  });
});
