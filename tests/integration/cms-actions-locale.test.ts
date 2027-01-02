import { afterAll, beforeAll, beforeEach, describe, expect, test, vi } from 'vitest';

vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
vi.mock('@/lib/owner', () => ({ getOwnerSession: vi.fn() }));

import { revalidatePath } from 'next/cache';
import {
  composePageContent,
  defaultSectionPayloads,
  extractPageValues,
  type CmsLocale,
} from '@/content/cms/registry';
import { getPublicPageBundle } from '@/lib/cms/public-page';
import { getPublishedPageBundle } from '@/lib/cms/service';
import { getOwnerSession } from '@/lib/owner';
import { getDb } from '@/lib/db';
import {
  discardDraftAction,
  getPublicationReviewAction,
  publishContentAction,
  saveDraftAction,
  saveSeoDraftAction,
} from '@/app/(admin)/admin/content/actions';
import { applyMigrations, emptyDatabase, getDisposablePostgres } from './helpers';

const pg = await getDisposablePostgres();

const mockedOwner = vi.mocked(getOwnerSession);
const mockedRevalidate = vi.mocked(revalidatePath);

const ownerSession = {
  user: { id: 'owner', email: 'owner@integration.test', name: 'Owner' },
  session: { id: 'session', expiresAt: new Date(Date.now() + 60_000) },
} as never;


function featureValues(locale: CmsLocale, heroTitle?: string) {
  const content = composePageContent('features', defaultSectionPayloads('features', locale), undefined, locale);
  const values = extractPageValues('features', content);
  if (heroTitle) (values.hero as Record<string, unknown>).title = heroTitle;
  return values;
}

function legalValues(title: string) {
  const content = composePageContent('privacy', defaultSectionPayloads('privacy', 'ar'), undefined, 'ar');
  const values = extractPageValues('privacy', content);
  ((values.legal as Record<string, unknown>).sections as { heading: string }[])[0].heading = title;
  values.publication = {
    approved: true,
    effectiveDate: '2026-01-01',
    responsibleParty: 'Nokmel',
  };
  return values;
}

function seoValues(title: string) {
  return {
    title,
    description: 'وصف تجريبي لبيانات SEO في اختبار التكامل.',
    socialTitle: title,
    socialDescription: 'وصف اجتماعي تجريبي.',
    socialImage: '',
  };
}

const originalDatabaseUrl = process.env.DATABASE_URL;

beforeAll(async () => {
  await applyMigrations(pg);
  process.env.DATABASE_URL = pg.url;
});

beforeEach(async () => {
  await emptyDatabase(pg);
  vi.clearAllMocks();
  mockedOwner.mockResolvedValue(ownerSession);
});

afterAll(async () => {
  try {
    await getDb().pool.end();
  } catch {
    // The pooled connection may not have been created in this run.
  }
  if (originalDatabaseUrl === undefined) delete process.env.DATABASE_URL;
  else process.env.DATABASE_URL = originalDatabaseUrl;
  await pg.stop();
});

describe('content actions locale threading (database)', () => {
  test('a legacy call without a locale saves the Arabic draft', async () => {
    const result = await saveDraftAction({
      pageKey: 'features',
      revision: 0,
      values: featureValues('ar', 'عنوان عربي'),
    });
    expect(result).toMatchObject({ ok: true });
    expect(result.ok && result.data.revision).toBe(1);

    const stored = await pg.pool.query(
      "select locale from content_sections where page_key = 'features' group by locale",
    );
    expect(stored.rows.map((row) => row.locale)).toEqual(['ar']);
  });

  test('a null locale is rejected and writes nothing, not even the Arabic default', async () => {
    const result = await saveDraftAction({
      pageKey: 'features',
      locale: null as unknown as string,
      revision: 0,
      values: featureValues('ar', 'عنوان عربي'),
    });
    expect(result).toMatchObject({ ok: false, code: 'invalid_data' });

    const stored = await pg.pool.query(
      'select count(*)::int as count from content_sections where page_key = $1',
      ['features'],
    );
    expect(stored.rows[0].count).toBe(0);
  });

  test('Arabic and English drafts stay isolated with independent revisions', async () => {
    const ar = await saveDraftAction({
      pageKey: 'features',
      revision: 0,
      values: featureValues('ar', 'عنوان عربي'),
    });
    const en = await saveDraftAction({
      pageKey: 'features',
      locale: 'en',
      revision: 0,
      values: featureValues('en', 'English headline'),
    });
    expect(ar).toMatchObject({ ok: true });
    expect(en).toMatchObject({ ok: true });

    const stale = await saveDraftAction({
      pageKey: 'features',
      locale: 'en',
      revision: 0,
      values: featureValues('en'),
    });
    expect(stale).toMatchObject({ ok: false, code: 'conflict' });
  });

  test('publishing in English affects only the English page', async () => {
    await saveDraftAction({
      pageKey: 'features',
      revision: 0,
      values: featureValues('ar', 'عنوان عربي'),
    });
    const en = await saveDraftAction({
      pageKey: 'features',
      locale: 'en',
      revision: 0,
      values: featureValues('en', 'English headline'),
    });
    if (!en.ok) throw new Error('English draft save failed');

    const published = await publishContentAction({
      pageKey: 'features',
      locale: 'en',
      revision: en.data.revision,
    });
    expect(published).toMatchObject({ ok: true });

    const enBundle = await getPublishedPageBundle('features', 'en', { db: pg.db });
    expect((enBundle.content.hero as { title: string }).title).toBe('English headline');
    const arBundle = await getPublishedPageBundle('features', 'ar', { db: pg.db });
    const arDefault = composePageContent('features', defaultSectionPayloads('features', 'ar'), undefined, 'ar');
    expect((arBundle.content.hero as { title: string }).title).toBe(
      (arDefault.hero as { title: string }).title,
    );

    expect(mockedRevalidate).toHaveBeenCalledWith('/en/features');
    expect(mockedRevalidate).not.toHaveBeenCalledWith('/features');
  });

  test('discarding the English draft keeps the Arabic draft untouched', async () => {
    await saveDraftAction({
      pageKey: 'features',
      revision: 0,
      values: featureValues('ar', 'عنوان عربي'),
    });
    const en = await saveDraftAction({
      pageKey: 'features',
      locale: 'en',
      revision: 0,
      values: featureValues('en', 'English headline'),
    });
    if (!en.ok) throw new Error('English draft save failed');

    const discarded = await discardDraftAction({
      pageKey: 'features',
      locale: 'en',
      revision: en.data.revision,
    });
    expect(discarded).toMatchObject({ ok: true, data: { hasDraft: false } });

    const enEditor = await getPublicationReviewAction({
      pageKey: 'features',
      locale: 'en',
      revision: discarded.ok ? discarded.data.revision : 0,
    });
    expect(enEditor).toMatchObject({ ok: false, code: 'no_draft' });

    const arRows = await pg.pool.query(
      "select draft_payload from content_sections where page_key = 'features' and locale = 'ar'",
    );
    expect(arRows.rows.length).toBeGreaterThan(0);
    expect(arRows.rows.every((row) => row.draft_payload !== null)).toBe(true);
  });

  test('English SEO drafts are stored per locale and never leak into Arabic', async () => {
    const en = await saveSeoDraftAction({
      pageKey: 'features',
      locale: 'en',
      revision: 0,
      values: seoValues('Features | Nokmel English'),
    });
    expect(en).toMatchObject({ ok: true });

    const arRows = await pg.pool.query(
      "select draft_payload from content_sections where page_key = 'features' and locale = 'ar' and section_key = 'seo'",
    );
    expect(arRows.rows.length).toBe(0);
  });

  test('an independent legal draft under en is rejected', async () => {
    const result = await saveDraftAction({
      pageKey: 'privacy',
      locale: 'en',
      revision: 0,
      values: legalValues('عنوان غير مصرّح'),
    });
    expect(result).toMatchObject({ ok: false, code: 'invalid_data' });

    const enRows = await pg.pool.query(
      "select count(*)::int as count from content_sections where page_key = 'privacy' and locale = 'en'",
    );
    expect(enRows.rows[0].count).toBe(0);
  });

  test('the shared legal document publishes once and serves both display locales', async () => {
    const saved = await saveDraftAction({
      pageKey: 'privacy',
      revision: 0,
      values: legalValues('قسم معتمد جديد'),
    });
    expect(saved).toMatchObject({ ok: true });
    if (!saved.ok) throw new Error('legal draft save failed');

    const review = await getPublicationReviewAction({
      pageKey: 'privacy',
      revision: saved.data.revision,
    });
    expect(review).toMatchObject({ ok: true });

    const published = await publishContentAction({
      pageKey: 'privacy',
      revision: saved.data.revision,
    });
    expect(published).toMatchObject({ ok: true });

    const arBundle = await getPublicPageBundle('privacy', 'ar', { db: pg.db });
    const enBundle = await getPublicPageBundle('privacy', 'en', { db: pg.db });
    const arSections = (arBundle.content.page as { sections: { heading: string }[] }).sections;
    const enSections = (enBundle.content.page as { sections: { heading: string }[] }).sections;
    expect(arSections[0].heading).toBe('قسم معتمد جديد');
    expect(enSections[0].heading).toBe('قسم معتمد جديد');

    expect(mockedRevalidate).toHaveBeenCalledWith('/privacy');
    expect(mockedRevalidate).toHaveBeenCalledWith('/en/privacy');
  });

  test('an unauthenticated caller cannot save a draft', async () => {
    mockedOwner.mockResolvedValue(null);
    const result = await saveDraftAction({
      pageKey: 'features',
      locale: 'en',
      revision: 0,
      values: featureValues('en'),
    });
    expect(result).toMatchObject({ ok: false, code: 'unauthorized' });
  });
});
