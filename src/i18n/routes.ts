import { defaultLocale, type Locale } from './config';

// Keep all existing Arabic URLs stable. English URLs are explicitly prefixed.
// Only public website pages participate: never localize admin/API endpoints.
export const PUBLIC_PAGE_PATHS = [
  '/', '/features', '/pricing', '/join', '/contact',
  '/legal', '/privacy', '/terms', '/data-deletion', '/security',
] as const;

export type PublicPagePath = (typeof PUBLIC_PAGE_PATHS)[number];

export function isPublicPagePath(pathname: string): pathname is PublicPagePath {
  return (PUBLIC_PAGE_PATHS as readonly string[]).includes(pathname);
}

export function parsePublicPath(pathname: string): { locale: Locale; path: PublicPagePath } | null {
  const normalized = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
  const english = normalized === '/en' || normalized.startsWith('/en/');
  const path = english ? normalized.slice(3) || '/' : normalized;
  if (!isPublicPagePath(path)) return null;
  return { locale: english ? 'en' : defaultLocale, path };
}

export function publicPath(path: PublicPagePath, locale: Locale): `/${string}` {
  return locale === 'en' ? (path === '/' ? '/en' : `/en${path}`) : path;
}

/** Only known public pages can be switched; keep query and anchor targets. */
export function switchPublicLocale(href: string, locale: Locale): string | null {
  const match = /^([^?#]+)(.*)$/.exec(href);
  if (!match) return null;
  const result = parsePublicPath(match[1]);
  if (!result) return null;
  return publicPath(result.path, locale) + match[2];
}
