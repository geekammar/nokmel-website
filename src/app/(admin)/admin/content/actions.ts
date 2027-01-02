'use server';

import { revalidatePath } from 'next/cache';
import { ZodError } from 'zod';
import {
  DEFAULT_CMS_LOCALE,
  assertCmsLocale,
  assertCmsPageKey,
  getPageDefinition,
  isLegalCmsPage,
  type CmsLocale,
  type CmsPageKey,
} from '@/content/cms/registry';
import { adminContentUi } from '@/content/ar/admin-content';
import { ConfigError } from '@/lib/config-error';
import {
  CmsConflictError,
  CmsNoChangesError,
  CmsNoDraftError,
  CmsNotMigratedError,
  CmsStorageError,
  CmsValidationError,
} from '@/lib/cms/errors';
import {
  discardPageDraft,
  getEditorPageData,
  getPublicationReview,
  publishPageContent,
  savePageDraft,
  saveSeoDraft,
  type PublicationReviewResult,
  type PublishResult,
  type SaveDraftResult,
  type SaveSeoResult,
} from '@/lib/cms/service';
import { getOwnerSession } from '@/lib/owner';
import { publicPath } from '@/i18n/routes';

/**
 * Owner-only content mutations (W3.2).
 *
 * Server actions are POST-only and Next.js keeps its server-action origin/CSRF
 * checks enabled. Every action independently re-checks the owner session on
 * the server; the admin layout is not treated as the authorization boundary.
 * The content locale is also resolved on the server: callers may pass `ar` or
 * `en`, omitted/legacy inputs keep the Arabic default, and nothing about the
 * locale, page key or revision is trusted without re-validation.
 * Legal pages are one shared bilingual document stored under the default
 * storage locale only; the service rejects independent legal drafts under `en`.
 * Errors are mapped to controlled Arabic messages without SQL/stack details.
 */

export type ContentActionFailure = {
  ok: false;
  code:
    | 'unauthorized'
    | 'conflict'
    | 'validation'
    | 'no_draft'
    | 'no_changes'
    | 'storage'
    | 'invalid_data'
    | 'unexpected';
  message: string;
};

export type ContentActionSuccess<T> = { ok: true; data: T };
export type ContentActionResult<T> = ContentActionSuccess<T> | ContentActionFailure;

function failure(code: ContentActionFailure['code'], message: string): ContentActionFailure {
  return { ok: false, code, message };
}

function mapError(operation: string, error: unknown): ContentActionFailure {
  if (error instanceof CmsConflictError) {
    return failure('conflict', adminContentUi.messages.conflict);
  }
  if (error instanceof CmsNoDraftError) {
    return failure('no_draft', adminContentUi.messages.noDraft);
  }
  if (error instanceof CmsNoChangesError) {
    return failure('no_changes', adminContentUi.messages.noChanges);
  }
  if (error instanceof CmsNotMigratedError) {
    return failure('storage', adminContentUi.messages.storage);
  }
  if (error instanceof CmsValidationError) {
    return failure('invalid_data', adminContentUi.messages.invalidData);
  }
  if (error instanceof ZodError) {
    return failure('validation', adminContentUi.messages.validation);
  }
  if (error instanceof CmsStorageError || error instanceof ConfigError) {
    return failure('storage', adminContentUi.messages.storage);
  }
  console.error('[cms] content action failed', {
    operation,
    error: error instanceof Error ? error.name : 'unknown',
  });
  return failure('unexpected', adminContentUi.messages.unexpected);
}

async function ensureOwner(): Promise<ContentActionFailure | null> {
  try {
    const owner = await getOwnerSession();
    if (!owner) return failure('unauthorized', adminContentUi.messages.unauthorized);
    return null;
  } catch (error) {
    console.error('[cms] owner session check failed', {
      error: error instanceof Error ? error.name : 'unknown',
    });
    return failure('unexpected', adminContentUi.messages.unexpected);
  }
}

function revalidatePaths(paths: string[]): void {
  try {
    for (const path of paths) revalidatePath(path);
  } catch (error) {
    console.error('[cms] post-publish revalidation failed', {
      error: error instanceof Error ? error.name : 'unknown',
    });
  }
}

function revalidatePublicPage(pageKey: CmsPageKey, locale: CmsLocale): void {
  const page = getPageDefinition(pageKey);
  const paths = isLegalCmsPage(pageKey)
    ? [publicPath(page.path, 'ar'), publicPath(page.path, 'en')]
    : [publicPath(page.path, locale)];
  paths.push(`/admin/content/${pageKey}`);
  revalidatePaths([...new Set(paths)]);
}

function resolveActionLocale(value: unknown): CmsLocale {
  if (value === undefined || value === null) return DEFAULT_CMS_LOCALE;
  return assertCmsLocale(value);
}

export async function saveDraftAction(input: {
  pageKey: string;
  locale?: string;
  revision: number;
  values: unknown;
  faqItems?: unknown;
}): Promise<ContentActionResult<SaveDraftResult>> {
  const unauthorized = await ensureOwner();
  if (unauthorized) return unauthorized;
  try {
    const data = await savePageDraft({
      pageKey: assertCmsPageKey(input.pageKey),
      locale: resolveActionLocale(input.locale),
      expectedRevision: input.revision,
      values: input.values,
      faqItems: input.faqItems,
    });
    return { ok: true, data };
  } catch (error) {
    return mapError('save-draft', error);
  }
}

export async function saveSeoDraftAction(input: {
  pageKey: string;
  locale?: string;
  revision: number;
  values: unknown;
}): Promise<ContentActionResult<SaveSeoResult>> {
  const unauthorized = await ensureOwner();
  if (unauthorized) return unauthorized;
  try {
    const data = await saveSeoDraft({
      pageKey: assertCmsPageKey(input.pageKey),
      locale: resolveActionLocale(input.locale),
      expectedRevision: input.revision,
      values: input.values,
    });
    return { ok: true, data };
  } catch (error) {
    return mapError('save-seo-draft', error);
  }
}

export async function getPublicationReviewAction(input: {
  pageKey: string;
  locale?: string;
  revision: number;
}): Promise<ContentActionResult<PublicationReviewResult>> {
  const unauthorized = await ensureOwner();
  if (unauthorized) return unauthorized;
  try {
    const data = await getPublicationReview({
      pageKey: assertCmsPageKey(input.pageKey),
      locale: resolveActionLocale(input.locale),
      expectedRevision: input.revision,
    });
    return { ok: true, data };
  } catch (error) {
    return mapError('publication-review', error);
  }
}

export async function publishContentAction(input: {
  pageKey: string;
  locale?: string;
  revision: number;
}): Promise<ContentActionResult<PublishResult>> {
  const unauthorized = await ensureOwner();
  if (unauthorized) return unauthorized;
  try {
    const pageKey = assertCmsPageKey(input.pageKey);
    const locale = resolveActionLocale(input.locale);
    const data = await publishPageContent({
      pageKey,
      locale,
      expectedRevision: input.revision,
    });
    revalidatePublicPage(pageKey, locale);
    return { ok: true, data };
  } catch (error) {
    return mapError('publish', error);
  }
}

export type DiscardActionData = {
  revision: number;
  hasDraft: false;
  hasPublished: boolean;
  lastPublishedAt: string | null;
  values: unknown | null;
  faqItems: unknown | null;
  seo: unknown | null;
};

export async function discardDraftAction(input: {
  pageKey: string;
  locale?: string;
  revision: number;
}): Promise<ContentActionResult<DiscardActionData>> {
  const unauthorized = await ensureOwner();
  if (unauthorized) return unauthorized;
  try {
    const pageKey = assertCmsPageKey(input.pageKey);
    const locale = resolveActionLocale(input.locale);
    const data = await discardPageDraft({
      pageKey,
      locale,
      expectedRevision: input.revision,
    });
    const fresh = await getEditorPageData(pageKey, locale);
    revalidatePaths([`/admin/content/${pageKey}`]);
    return {
      ok: true,
      data: {
        ...data,
        values: fresh.status === 'ok' ? fresh.data.values : null,
        faqItems: fresh.status === 'ok' ? fresh.data.faqItems : null,
        seo: fresh.status === 'ok' ? fresh.data.seo : null,
      },
    };
  } catch (error) {
    return mapError('discard-draft', error);
  }
}
