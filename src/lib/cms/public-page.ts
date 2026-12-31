import { cache } from 'react';
import { DEFAULT_CMS_LOCALE, composePageContent, defaultSectionPayloads, type CmsPageKey } from '@/content/cms/registry';
import { officialLegalPublication } from '@/content/legal-publication';
import { resolveEffectiveSeo } from '@/content/cms/seo';
import { getPublishedPageBundle, type PublishedPageBundle } from '@/lib/cms/service';

// Never expose legacy or unapproved legal drafts. An approved CMS publication
// remains authoritative; otherwise use the owner-authorized bilingual baseline.
export function resolvePublicLegalBundle(pageKey: CmsPageKey, bundle: PublishedPageBundle): PublishedPageBundle {
  if (!['privacy', 'terms', 'data-deletion', 'security'].includes(pageKey)) return bundle;
  if ('publication' in bundle.content && bundle.content.publication.approved) return bundle;
  return {
    content: composePageContent(pageKey, { ...defaultSectionPayloads(pageKey), publication: officialLegalPublication }),
    seo: resolveEffectiveSeo(pageKey, null),
  };
}

const cachedBundle = cache(
  async (pageKey: CmsPageKey): Promise<PublishedPageBundle<CmsPageKey>> =>
    resolvePublicLegalBundle(pageKey, await getPublishedPageBundle(pageKey, DEFAULT_CMS_LOCALE)),
);

export function getPublicPageBundle<K extends CmsPageKey>(
  pageKey: K,
): Promise<PublishedPageBundle<K>> {
  return cachedBundle(pageKey) as Promise<PublishedPageBundle<K>>;
}
