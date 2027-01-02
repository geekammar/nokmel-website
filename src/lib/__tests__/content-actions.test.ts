import { beforeEach, describe, expect, test, vi } from 'vitest';

vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
vi.mock('@/lib/owner', () => ({ getOwnerSession: vi.fn() }));
vi.mock('@/lib/cms/service', () => ({
  discardPageDraft: vi.fn(),
  getEditorPageData: vi.fn(),
  getPublicationReview: vi.fn(),
  publishPageContent: vi.fn(),
  savePageDraft: vi.fn(),
  saveSeoDraft: vi.fn(),
}));

import { revalidatePath } from 'next/cache';
import {
  CmsConflictError,
  CmsNoDraftError,
  CmsValidationError,
} from '@/lib/cms/errors';
import {
  discardPageDraft,
  getEditorPageData,
  getPublicationReview,
  publishPageContent,
  savePageDraft,
  saveSeoDraft,
} from '@/lib/cms/service';
import { getOwnerSession } from '@/lib/owner';
import {
  discardDraftAction,
  getPublicationReviewAction,
  publishContentAction,
  saveDraftAction,
  saveSeoDraftAction,
} from '@/app/(admin)/admin/content/actions';

const mockedOwner = vi.mocked(getOwnerSession);
const mockedSave = vi.mocked(savePageDraft);
const mockedSaveSeo = vi.mocked(saveSeoDraft);
const mockedReview = vi.mocked(getPublicationReview);
const mockedPublish = vi.mocked(publishPageContent);
const mockedDiscard = vi.mocked(discardPageDraft);
const mockedEditorData = vi.mocked(getEditorPageData);
const mockedRevalidate = vi.mocked(revalidatePath);

function ownerSession() {
  return {
    user: { id: 'owner', email: 'owner@example.test', name: 'Owner' },
    session: { id: 'session', expiresAt: new Date() },
  } as never;
}

describe('content action authorization', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('an unauthenticated caller is rejected by every content action', async () => {
    mockedOwner.mockResolvedValue(null);

    const results = [
      await saveDraftAction({ pageKey: 'features', locale: 'en', revision: 0, values: {} }),
      await saveSeoDraftAction({ pageKey: 'features', locale: 'en', revision: 0, values: {} }),
      await getPublicationReviewAction({ pageKey: 'features', locale: 'en', revision: 0 }),
      await publishContentAction({ pageKey: 'features', locale: 'en', revision: 1 }),
      await discardDraftAction({ pageKey: 'features', locale: 'en', revision: 1 }),
    ];

    for (const result of results) {
      expect(result).toMatchObject({ ok: false, code: 'unauthorized' });
    }
    expect(mockedOwner).toHaveBeenCalledTimes(5);
    expect(mockedSave).not.toHaveBeenCalled();
    expect(mockedSaveSeo).not.toHaveBeenCalled();
    expect(mockedReview).not.toHaveBeenCalled();
    expect(mockedPublish).not.toHaveBeenCalled();
    expect(mockedDiscard).not.toHaveBeenCalled();
    expect(mockedEditorData).not.toHaveBeenCalled();
    expect(mockedRevalidate).not.toHaveBeenCalled();
  });

  test('an unauthenticated caller cannot save a draft in any locale', async () => {
    mockedOwner.mockResolvedValue(null);
    for (const locale of [undefined, 'ar', 'en']) {
      const result = await saveDraftAction({
        pageKey: 'features',
        locale,
        revision: 0,
        values: {},
      });
      expect(result).toMatchObject({ ok: false, code: 'unauthorized' });
    }
    expect(mockedSave).not.toHaveBeenCalled();
  });

  test('an authenticated owner reaches the service', async () => {
    mockedOwner.mockResolvedValue(ownerSession());
    mockedSave.mockResolvedValue({
      revision: 1,
      publishedRevision: null,
      values: {},
      faqItems: null,
      hasDraft: true,
      hasPublished: false,
      lastPublishedAt: null,
    });
    const result = await saveDraftAction({ pageKey: 'features', revision: 0, values: {} });
    expect(result).toEqual({ ok: true, data: expect.objectContaining({ revision: 1 }) });
    expect(mockedOwner).toHaveBeenCalledTimes(1);
  });
});

describe('content action locale contract', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockedOwner.mockResolvedValue(ownerSession());
  });

  test('legacy calls without a locale keep the Arabic default', async () => {
    mockedSave.mockResolvedValue({
      revision: 1,
      publishedRevision: null,
      values: {},
      faqItems: null,
      hasDraft: true,
      hasPublished: false,
      lastPublishedAt: null,
    });
    await saveDraftAction({ pageKey: 'features', revision: 0, values: {} });
    expect(mockedSave).toHaveBeenCalledWith(
      expect.objectContaining({ pageKey: 'features', locale: 'ar', expectedRevision: 0 }),
    );
  });

  test('only an explicit ar or en locale reaches the service', async () => {
    mockedSave.mockResolvedValue({
      revision: 1,
      publishedRevision: null,
      values: {},
      faqItems: null,
      hasDraft: true,
      hasPublished: false,
      lastPublishedAt: null,
    });
    await saveDraftAction({ pageKey: 'features', locale: 'en', revision: 0, values: {} });
    expect(mockedSave).toHaveBeenLastCalledWith(
      expect.objectContaining({ pageKey: 'features', locale: 'en', expectedRevision: 0 }),
    );
    await saveDraftAction({ pageKey: 'features', locale: 'ar', revision: 0, values: {} });
    expect(mockedSave).toHaveBeenLastCalledWith(
      expect.objectContaining({ locale: 'ar', expectedRevision: 0 }),
    );
    expect(mockedSave).toHaveBeenCalledTimes(2);
  });

  test('each action threads an explicit locale to the service', async () => {
    mockedSaveSeo.mockResolvedValue({
      revision: 1,
      publishedRevision: null,
      seo: {} as never,
      hasDraft: true,
      hasPublished: false,
      lastPublishedAt: null,
    });
    mockedReview.mockResolvedValue({} as never);
    mockedDiscard.mockResolvedValue({
      revision: 2,
      hasDraft: false,
      hasPublished: true,
      lastPublishedAt: '2026-01-01T00:00:00.000Z',
    });
    mockedEditorData.mockResolvedValue({
      status: 'ok',
      data: { values: {}, faqItems: null, seo: {} } as never,
    });

    await saveSeoDraftAction({ pageKey: 'features', locale: 'en', revision: 0, values: {} });
    await getPublicationReviewAction({ pageKey: 'features', locale: 'en', revision: 0 });
    await discardDraftAction({ pageKey: 'features', locale: 'en', revision: 1 });

    expect(mockedSaveSeo).toHaveBeenCalledWith(
      expect.objectContaining({ pageKey: 'features', locale: 'en' }),
    );
    expect(mockedReview).toHaveBeenCalledWith(
      expect.objectContaining({ pageKey: 'features', locale: 'en' }),
    );
    expect(mockedDiscard).toHaveBeenCalledWith(
      expect.objectContaining({ pageKey: 'features', locale: 'en' }),
    );
    expect(mockedEditorData).toHaveBeenCalledWith('features', 'en');
  });

  test('invalid locale values fail closed without touching the service', async () => {
    const invalidLocales = [null, '', '   ', 'fr', 'EN', 'arabic', '..', 42, true, ['en'], {}];
    for (const locale of invalidLocales) {
      const result = await saveDraftAction({
        pageKey: 'features',
        locale: locale as string,
        revision: 0,
        values: {},
      });
      expect(result).toMatchObject({ ok: false, code: 'invalid_data' });
    }
    expect(mockedSave).not.toHaveBeenCalled();

    for (const locale of [null, '', 'fr', 42]) {
      const publish = await publishContentAction({
        pageKey: 'features',
        locale: locale as string,
        revision: 1,
      });
      expect(publish).toMatchObject({ ok: false, code: 'invalid_data' });
    }
    expect(mockedPublish).not.toHaveBeenCalled();

    const seo = await saveSeoDraftAction({
      pageKey: 'features',
      locale: null as unknown as string,
      revision: 0,
      values: {},
    });
    expect(seo).toMatchObject({ ok: false, code: 'invalid_data' });
    const review = await getPublicationReviewAction({
      pageKey: 'features',
      locale: null as unknown as string,
      revision: 0,
    });
    expect(review).toMatchObject({ ok: false, code: 'invalid_data' });
    const discard = await discardDraftAction({
      pageKey: 'features',
      locale: null as unknown as string,
      revision: 1,
    });
    expect(discard).toMatchObject({ ok: false, code: 'invalid_data' });
    expect(mockedSaveSeo).not.toHaveBeenCalled();
    expect(mockedReview).not.toHaveBeenCalled();
    expect(mockedDiscard).not.toHaveBeenCalled();
    expect(mockedEditorData).not.toHaveBeenCalled();
    expect(mockedRevalidate).not.toHaveBeenCalled();
  });

  test('an unknown page key fails closed without touching the service', async () => {
    const result = await saveDraftAction({
      pageKey: 'not-a-page',
      locale: 'en',
      revision: 0,
      values: {},
    });
    expect(result).toMatchObject({ ok: false, code: 'invalid_data' });
    expect(mockedSave).not.toHaveBeenCalled();
  });
});

describe('content action revalidation scope', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockedOwner.mockResolvedValue(ownerSession());
    mockedPublish.mockResolvedValue({
      revision: 1,
      publishedRevision: 1,
      publishedAt: '2026-01-01T00:00:00.000Z',
      hasDraft: false,
      hasPublished: true,
      lastPublishedAt: '2026-01-01T00:00:00.000Z',
    });
  });

  test('an English marketing publish revalidates only the English path', async () => {
    const result = await publishContentAction({ pageKey: 'features', locale: 'en', revision: 1 });
    expect(result.ok).toBe(true);
    expect(mockedRevalidate).toHaveBeenCalledWith('/en/features');
    expect(mockedRevalidate).toHaveBeenCalledWith('/admin/content/features');
    expect(mockedRevalidate).not.toHaveBeenCalledWith('/features');
  });

  test('an Arabic publish revalidates only the Arabic path', async () => {
    await publishContentAction({ pageKey: 'features', revision: 1 });
    expect(mockedRevalidate).toHaveBeenCalledWith('/features');
    expect(mockedRevalidate).not.toHaveBeenCalledWith('/en/features');
  });

  test('the English home publish revalidates /en, not /', async () => {
    await publishContentAction({ pageKey: 'home', locale: 'en', revision: 1 });
    expect(mockedRevalidate).toHaveBeenCalledWith('/en');
    expect(mockedRevalidate).not.toHaveBeenCalledWith('/');
    expect(mockedRevalidate).toHaveBeenCalledWith('/admin/content/home');
  });

  test('a shared legal publish revalidates both display locales', async () => {
    await publishContentAction({ pageKey: 'privacy', revision: 1 });
    expect(mockedRevalidate).toHaveBeenCalledWith('/privacy');
    expect(mockedRevalidate).toHaveBeenCalledWith('/en/privacy');
    expect(mockedRevalidate).toHaveBeenCalledWith('/admin/content/privacy');
  });
});

describe('content action failure mapping', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockedOwner.mockResolvedValue(ownerSession());
  });

  test('conflict, missing draft and validation errors map to controlled codes', async () => {
    mockedPublish.mockRejectedValue(new CmsConflictError());
    expect(await publishContentAction({ pageKey: 'features', revision: 1 })).toMatchObject({
      ok: false,
      code: 'conflict',
    });

    mockedPublish.mockRejectedValue(new CmsNoDraftError());
    expect(await publishContentAction({ pageKey: 'features', revision: 1 })).toMatchObject({
      ok: false,
      code: 'no_draft',
    });

    mockedSave.mockRejectedValue(new CmsValidationError('المحتوى غير صالح.'));
    expect(await saveDraftAction({ pageKey: 'features', revision: 0, values: {} })).toMatchObject({
      ok: false,
      code: 'invalid_data',
    });
    expect(mockedRevalidate).not.toHaveBeenCalled();
  });
});
