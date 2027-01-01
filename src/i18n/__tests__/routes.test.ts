import { describe, expect, it } from 'vitest';
import { PUBLIC_PAGE_PATHS, parsePublicPath, publicPath, switchPublicLocale } from '../routes';

describe('public locale URLs', () => {
  it('keeps existing Arabic URLs and maps each public page both ways', () => {
    for (const path of PUBLIC_PAGE_PATHS) {
      expect(publicPath(path, 'ar')).toBe(path);
      const english = publicPath(path, 'en');
      expect(parsePublicPath(english)).toEqual({ path, locale: 'en' });
      expect(switchPublicLocale(english, 'ar')).toBe(path);
      expect(switchPublicLocale(path, 'en')).toBe(english);
    }
  });
  it('preserves join parameters and policy anchors', () => {
    expect(switchPublicLocale('/join?plan=starter#form', 'en')).toBe('/en/join?plan=starter#form');
    expect(switchPublicLocale('/en/privacy#section-2', 'ar')).toBe('/privacy#section-2');
  });
  it('never localizes private or unknown endpoints and external URLs', () => {
    for (const path of ['/admin', '/api/auth', '/en/admin', '/english', '//example.com', 'https://example.com', '/en/nope']) {
      expect(switchPublicLocale(path, 'en')).toBeNull();
    }
  });
});
