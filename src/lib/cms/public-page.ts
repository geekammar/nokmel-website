import { cache } from 'react';
import {
  DEFAULT_CMS_LOCALE,
  assertCmsLocale,
  composePageContent,
  defaultSectionPayloads,
  isLegalCmsPage,
  type CmsLocale,
  type CmsPageKey,
} from '@/content/cms/registry';
import { officialLegalPublication } from '@/content/legal-publication';
import { resolveEffectiveSeo } from '@/content/cms/seo';
import { getPublishedPageBundle, type PublishedPageBundle } from '@/lib/cms/service';
import type { Db } from '@/lib/db/types';

// Never expose legacy or unapproved legal drafts. An approved CMS publication
// remains authoritative; otherwise use the owner-authorized bilingual baseline.
export function resolvePublicLegalBundle(
  pageKey: CmsPageKey,
  bundle: PublishedPageBundle,
): PublishedPageBundle {
  if (!['privacy', 'terms', 'data-deletion', 'security'].includes(pageKey)) return bundle;
  if ('publication' in bundle.content && bundle.content.publication.approved) return bundle;
  return {
    content: composePageContent(pageKey, { ...defaultSectionPayloads(pageKey), publication: officialLegalPublication }),
    seo: resolveEffectiveSeo(pageKey, null),
  };
}

export type PublicPageReadOptions = { db?: Db };

/**
 * Frontend read API: published content + effective SEO for a page in the
 * requested CMS locale. The requested locale must be `ar` or `en`; legal pages
 * are one shared bilingual document stored (and published) under the default
 * storage locale, so both display locales read the same approved publication
 * and the document itself carries both languages. Omitting the locale keeps
 * the Arabic default, matching all existing call sites. `options.db` exists
 * for tests and server contexts that pass an explicit connection; per-request
 * caching is keyed by (pageKey, locale) only.
 */
export function getPublicPageBundle<K extends CmsPageKey>(
  pageKey: K,
  locale: CmsLocale = DEFAULT_CMS_LOCALE,
  options: PublicPageReadOptions = {},
): Promise<PublishedPageBundle<K>> {
  return cachedBundle(pageKey, assertCmsLocale(locale), options.db) as Promise<PublishedPageBundle<K>>;
}

const cachedBundle = cache(
  async (
    pageKey: CmsPageKey,
    locale: CmsLocale,
    db: Db | undefined,
  ): Promise<PublishedPageBundle<CmsPageKey>> => {
    const storageLocale = isLegalCmsPage(pageKey) ? DEFAULT_CMS_LOCALE : locale;
    return resolvePublicLegalBundle(pageKey, await getPublishedPageBundle(pageKey, storageLocale, { db }));
  },
);
