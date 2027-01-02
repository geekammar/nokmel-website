import { afterAll, beforeAll, beforeEach, describe, expect, test } from 'vitest';
import {
  DEFAULT_FAQ_ITEMS,
  assertCmsLocale,
  type CmsLocale,
  composePageContent,
  defaultFaqItems,
  defaultSectionPayloads,
  extractPageValues,
} from '@/content/cms/registry';
import { getPageSeoDefaults } from '@/content/cms/seo';
import {
  discardPageDraft,
  getEditorPageData,
  getPublishedPageBundle,
  getPublishedPageContent,
  getPublicationReview,
  publishPageContent,
  savePageDraft,
  saveSeoDraft,
} from '@/lib/cms/service';
import { getPublicPageBundle } from '@/lib/cms/public-page';
import { CmsConflictError, CmsNoDraftError, CmsValidationError } from '@/lib/cms/errors';
import { getDisposablePostgres, applyMigrations, emptyDatabase } from './helpers';

const pg = await getDisposablePostgres();

beforeAll(async () => {
  await applyMigrations(pg);
});

beforeEach(async () => {
  await emptyDatabase(pg);
});

afterAll(async () => {
  await pg.stop();
});

type CmsTestLocale = 'ar' | 'en';
type FaqInput = { id?: string; question: string; answer: string; visible: boolean };

let arRevision = 0;
let enRevision = 0;

beforeEach(() => {
  arRevision = 0;
  enRevision = 0;
});

function revisionOf(locale: CmsTestLocale): number {
  return locale === 'ar' ? arRevision : enRevision;
}

function bumpRevision(locale: CmsTestLocale, value: number): void {
  if (locale === 'ar') arRevision = value;
  else enRevision = value;
}

function homeValues(locale: CmsTestLocale, headline?: string) {
  const content = composePageContent('home', defaultSectionPayloads('home', locale), undefined, locale);
  const values = extractPageValues('home', content);
  if (headline) (values.hero as Record<string, unknown>).headline = headline;
  return values;
}

async function saveHome(locale: CmsTestLocale, headline: string, faqItems?: FaqInput[]) {
  const result = await savePageDraft(
    {
      pageKey: 'home',
      locale,
      expectedRevision: revisionOf(locale),
      values: homeValues(locale, headline),
      faqItems: faqItems ?? defaultFaqItems(locale),
    },
    { db: pg.db },
  );
  bumpRevision(locale, result.revision);
  return result;
}

function englishFaqInput(): FaqInput[] {
  return defaultFaqItems('en').map(({ id, question, answer, visible }) => ({
    id,
    question,
    answer,
    visible,
  }));
}

async function publishHome(locale: CmsTestLocale) {
  await publishPageContent({ pageKey: 'home', locale, expectedRevision: revisionOf(locale) }, { db: pg.db });
}

describe('CMS locale support (WEBSITE-CMS-I18N-01)', () => {
  test('serves Arabic default content for the default locale', async () => {
    const content = await getPublishedPageContent('home', 'ar', { db: pg.db });
    expect(content.hero.headline).toBe('متجرك في المحادثة. وإدارة طلباتك في مكان واحد.');
  });

  test('serves English default content for the English locale', async () => {
    const content = await getPublishedPageContent('home', 'en', { db: pg.db });
    expect(content.hero.headline).toBe('Your store in the chat. Your orders managed in one place.');
    expect(content.faq.items[0].question).toBe(defaultFaqItems('en')[0].question);
  });

  test('never falls back to published Arabic content when the English translation is unpublished', async () => {
    await saveHome('ar', 'عنوان عربي منشور');
    await publishHome('ar');
    const english = await getPublishedPageBundle('home', 'en', { db: pg.db });
    expect(english.content.hero.headline).toBe('Your store in the chat. Your orders managed in one place.');
    const arabic = await getPublishedPageContent('home', 'ar', { db: pg.db });
    expect(arabic.hero.headline).toBe('عنوان عربي منشور');
  });

  test('falls back to locale defaults when storage is unavailable', async () => {
    const english = await getPublishedPageBundle('home', 'en');
    expect(english.content.hero.headline).toBe('Your store in the chat. Your orders managed in one place.');
    expect(english.seo.title).toBe(getPageSeoDefaults('home', 'en').title);
    const arabic = await getPublishedPageBundle('home', 'ar');
    expect(arabic.content.hero.headline).toBe('متجرك في المحادثة. وإدارة طلباتك في مكان واحد.');
    expect(arabic.seo.title).toBe(getPageSeoDefaults('home', 'ar').title);
  });

  test('rejects unsupported locale values at the service boundary', async () => {
    expect(() => assertCmsLocale('fr')).toThrow(CmsValidationError);
    await expect(getEditorPageData('home', 'fr', { db: pg.db })).resolves.toMatchObject({
      status: 'invalid',
    });
    await expect(
      savePageDraft(
        { pageKey: 'home', locale: 'fr', expectedRevision: 0, values: homeValues('ar') },
        { db: pg.db },
      ),
    ).rejects.toThrow(CmsValidationError);
    await expect(
      publishPageContent({ pageKey: 'home', locale: 'fr', expectedRevision: 0 }, { db: pg.db }),
    ).rejects.toThrow(CmsValidationError);
  });

  test('keeps drafts, revisions and conflicts isolated per locale', async () => {
    const savedEn = await saveHome('en', 'English draft headline');
    expect(savedEn.revision).toBe(1);

    const arabicEditor = await getEditorPageData('home', 'ar', { db: pg.db });
    expect(arabicEditor).toMatchObject({ status: 'ok' });
    if (arabicEditor.status !== 'ok') throw new Error('unreachable');
    expect(arabicEditor.data.hasDraft).toBe(false);
    expect(arabicEditor.data.revision).toBe(0);
    expect(arabicEditor.data.values.hero.headline).toBe('متجرك في المحادثة. وإدارة طلباتك في مكان واحد.');

    const englishEditor = await getEditorPageData('home', 'en', { db: pg.db });
    expect(englishEditor).toMatchObject({ status: 'ok' });
    if (englishEditor.status !== 'ok') throw new Error('unreachable');
    expect(englishEditor.data.hasDraft).toBe(true);
    expect(englishEditor.data.values.hero.headline).toBe('English draft headline');

    await expect(
      publishPageContent({ pageKey: 'home', locale: 'ar', expectedRevision: 0 }, { db: pg.db }),
    ).rejects.toThrow(CmsNoDraftError);
    await expect(
      publishPageContent({ pageKey: 'home', locale: 'en', expectedRevision: 0 }, { db: pg.db }),
    ).rejects.toThrow(CmsConflictError);

    await discardPageDraft({ pageKey: 'home', locale: 'en', expectedRevision: revisionOf('en') }, { db: pg.db });
    bumpRevision('en', revisionOf('en') + 1);
    const discarded = await getEditorPageData('home', 'en', { db: pg.db });
    if (discarded.status !== 'ok') throw new Error('unreachable');
    expect(discarded.data.hasDraft).toBe(false);
  });

  test('publishing English content never changes Arabic content', async () => {
    await saveHome('ar', 'عنوان عربي منشور');
    await publishHome('ar');
    await saveHome('en', 'English published headline');
    await publishHome('en');

    const arabic = await getPublishedPageContent('home', 'ar', { db: pg.db });
    const english = await getPublishedPageContent('home', 'en', { db: pg.db });
    expect(arabic.hero.headline).toBe('عنوان عربي منشور');
    expect(english.hero.headline).toBe('English published headline');
  });

  test('publishing Arabic content never changes English content', async () => {
    await saveHome('en', 'English published headline');
    await publishHome('en');
    await saveHome('ar', 'عنوان عربي منشور');
    await publishHome('ar');

    const english = await getPublishedPageContent('home', 'en', { db: pg.db });
    const arabic = await getPublishedPageContent('home', 'ar', { db: pg.db });
    expect(english.hero.headline).toBe('English published headline');
    expect(arabic.hero.headline).toBe('عنوان عربي منشور');
  });

  test('never leaks drafts into the public site', async () => {
    await saveHome('en', 'English draft headline');
    const english = await getPublishedPageContent('home', 'en', { db: pg.db });
    expect(english.hero.headline).toBe('Your store in the chat. Your orders managed in one place.');
  });

  test('keeps FAQ items, ids and ordering independent per locale', async () => {
    await saveHome('ar', 'عنوان عربي منشور');
    const arabicDefaults = await getPublishedPageBundle('home', 'ar', { db: pg.db });
    expect(arabicDefaults.content.faq.items).toHaveLength(DEFAULT_FAQ_ITEMS.length);

    const englishFaq = englishFaqInput();
    englishFaq[0] = { ...englishFaq[0], question: 'First English question' };
    englishFaq[1] = { ...englishFaq[1], visible: false };
    englishFaq.push({ question: 'Second English question', answer: 'Answer', visible: true });
    await saveHome('en', 'English published headline', englishFaq);
    await publishHome('en');

    const english = await getPublishedPageContent('home', 'en', { db: pg.db });
    const englishQuestions = english.faq.items.map((item) => item.question);
    expect(englishQuestions).toHaveLength(DEFAULT_FAQ_ITEMS.length);
    expect(englishQuestions[0]).toBe('First English question');
    expect(englishQuestions[englishQuestions.length - 1]).toBe('Second English question');

    const arabic = await getPublishedPageContent('home', 'ar', { db: pg.db });
    expect(arabic.faq.items).toEqual(arabicDefaults.content.faq.items);

    await expect(
      savePageDraft(
        {
          pageKey: 'home',
          locale: 'en',
          expectedRevision: revisionOf('en'),
          values: homeValues('en'),
          faqItems: [{ id: 'faq-default-1', question: 'س', answer: 'ج', visible: true }],
        },
        { db: pg.db },
      ),
    ).rejects.toThrow(CmsValidationError);
  });

  test('keeps SEO metadata independent per locale', async () => {
    const arabicDefaults = getPageSeoDefaults('home', 'ar');
    const englishDefaults = getPageSeoDefaults('home', 'en');
    expect(englishDefaults.title).not.toBe(arabicDefaults.title);

    const enEditor = await getEditorPageData('home', 'en', { db: pg.db });
    if (enEditor.status !== 'ok') throw new Error('unreachable');

    const savedSeo = await saveSeoDraft(
      {
        pageKey: 'home',
        locale: 'en',
        expectedRevision: enEditor.data.revision,
        values: {
          title: 'English SEO title',
          description: 'English SEO description for the home page.',
          socialTitle: '',
          socialDescription: '',
          socialImage: '',
        },
      },
      { db: pg.db },
    );
    await publishPageContent(
      { pageKey: 'home', locale: 'en', expectedRevision: savedSeo.revision },
      { db: pg.db },
    );

    const englishSeo = await getPublishedPageBundle('home', 'en', { db: pg.db });
    expect(englishSeo.seo.title).toBe('English SEO title');
    const arabicSeo = await getPublishedPageBundle('home', 'ar', { db: pg.db });
    expect(arabicSeo.seo.title).toBe(arabicDefaults.title);
  });

  test('keeps legal pages on the shared bilingual storage locale', async () => {
    await expect(getEditorPageData('privacy', 'en', { db: pg.db })).resolves.toMatchObject({
      status: 'invalid',
    });
    await expect(
      savePageDraft(
        {
          pageKey: 'privacy',
          locale: 'en',
          expectedRevision: 0,
          values: extractPageValues('privacy', composePageContent('privacy', defaultSectionPayloads('privacy'))),
        },
        { db: pg.db },
      ),
    ).rejects.toThrow(CmsValidationError);
    await expect(
      publishPageContent({ pageKey: 'terms', locale: 'en', expectedRevision: 0 }, { db: pg.db }),
    ).rejects.toThrow(CmsValidationError);
  });

  test('keeps the single shared legal approval covering both public languages', async () => {
    const values = extractPageValues('privacy', composePageContent('privacy', defaultSectionPayloads('privacy')));
    (values.publication as Record<string, unknown>).approved = true;
    (values.publication as Record<string, unknown>).effectiveDate = '2025-01-01';
    (values.publication as Record<string, unknown>).responsibleParty = 'Nokmel';
    const saved = await savePageDraft(
      { pageKey: 'privacy', locale: 'ar', expectedRevision: 0, values },
      { db: pg.db },
    );
    await publishPageContent(
      { pageKey: 'privacy', locale: 'ar', expectedRevision: saved.revision },
      { db: pg.db },
    );

    const arabic = await getPublishedPageBundle('privacy', 'ar', { db: pg.db });
    expect(arabic.content.publication.approved).toBe(true);
    expect(arabic.content.publication.effectiveDate).toBe('2025-01-01');
    expect(arabic.content.page.sections.length).toBeGreaterThan(0);
    expect(arabic.content.en.sections.length).toBeGreaterThan(0);
  });

  test('keeps the publication review scoped to the requested locale', async () => {
    await saveHome('en', 'English draft headline');
    const review = await getPublicationReview(
      { pageKey: 'home', locale: 'en', expectedRevision: revisionOf('en') },
      { db: pg.db },
    );
    const headlineChange = review.sections
      .flatMap((section) => section.fields)
      .find((field) => field.path === 'hero.headline');
    expect(headlineChange?.after).toBe('English draft headline');
    await expect(
      getPublicationReview({ pageKey: 'home', locale: 'ar', expectedRevision: 0 }, { db: pg.db }),
    ).rejects.toThrow(CmsNoDraftError);
  });
});

describe('R1 review fixes (WEBSITE-CMS-I18N-01-R1)', () => {
  test('R1-01: review SEO is resolved with the requested locale, without phantom changes', async () => {
    const enEditor = await getEditorPageData('home', 'en', { db: pg.db });
    if (enEditor.status !== 'ok') throw new Error('unreachable');
    const englishDefaults = getPageSeoDefaults('home', 'en');

    const unchanged = await saveSeoDraft(
      {
        pageKey: 'home',
        locale: 'en',
        expectedRevision: enEditor.data.revision,
        values: {
          title: englishDefaults.title,
          description: englishDefaults.description,
          socialTitle: '',
          socialDescription: '',
          socialImage: '',
        },
      },
      { db: pg.db },
    );
    const unchangedReview = await getPublicationReview(
      { pageKey: 'home', locale: 'en', expectedRevision: unchanged.revision },
      { db: pg.db },
    );
    expect(unchangedReview.seo?.changed).toBe(false);
    expect(unchangedReview.seo?.fields).toEqual([]);

    const changed = await saveSeoDraft(
      {
        pageKey: 'home',
        locale: 'en',
        expectedRevision: unchanged.revision,
        values: {
          title: 'English SEO title',
          description: 'English SEO description for the home page.',
          socialTitle: '',
          socialDescription: '',
          socialImage: '',
        },
      },
      { db: pg.db },
    );
    const changedReview = await getPublicationReview(
      { pageKey: 'home', locale: 'en', expectedRevision: changed.revision },
      { db: pg.db },
    );
    const titleChange = changedReview.seo?.fields.find((field) => field.key === 'title');
    const descriptionChange = changedReview.seo?.fields.find((field) => field.key === 'description');
    expect(titleChange?.before).toBe(englishDefaults.title);
    expect(titleChange?.after).toBe('English SEO title');
    expect(descriptionChange?.before).toBe(englishDefaults.description);
    expect(descriptionChange?.after).toBe('English SEO description for the home page.');

    const enPublished = await publishPageContent(
      { pageKey: 'home', locale: 'en', expectedRevision: changed.revision },
      { db: pg.db },
    );
    expect(enPublished.publishedAt).toBeTruthy();
  });

  test('R1-01: review SEO keeps the Arabic defaults for the default locale', async () => {
    const arEditor = await getEditorPageData('home', 'ar', { db: pg.db });
    if (arEditor.status !== 'ok') throw new Error('unreachable');
    const arabicDefaults = getPageSeoDefaults('home', 'ar');
    const saved = await saveSeoDraft(
      {
        pageKey: 'home',
        locale: 'ar',
        expectedRevision: arEditor.data.revision,
        values: {
          title: 'عنوان SEO عربي',
          description: 'وصف SEO عربي للصفحة الرئيسية.',
          socialTitle: '',
          socialDescription: '',
          socialImage: '',
        },
      },
      { db: pg.db },
    );
    const review = await getPublicationReview(
      { pageKey: 'home', locale: 'ar', expectedRevision: saved.revision },
      { db: pg.db },
    );
    const titleChange = review.seo?.fields.find((field) => field.key === 'title');
    expect(titleChange?.before).toBe(arabicDefaults.title);
    expect(titleChange?.after).toBe('عنوان SEO عربي');
  });

  test('R1-02: rejects a real cross-locale FAQ id collision and leaves state intact', async () => {
    await pg.pool.query(
      "insert into faq_items (id, locale, draft_question, draft_answer, draft_sort_order, draft_visible) values ('faq-default-en-1', 'ar', 'سؤال عربي مزروع', 'جواب مزروع', 0, true)",
    );

    await expect(
      savePageDraft(
        {
          pageKey: 'home',
          locale: 'en',
          expectedRevision: 0,
          values: homeValues('en'),
          faqItems: defaultFaqItems('en'),
        },
        { db: pg.db },
      ),
    ).rejects.toThrow(CmsValidationError);

    const editor = await getEditorPageData('home', 'en', { db: pg.db });
    expect(editor).toMatchObject({ status: 'ok' });
    if (editor.status !== 'ok') throw new Error('unreachable');
    expect(editor.data.revision).toBe(0);
    expect(editor.data.hasDraft).toBe(false);
    expect(editor.data.faqItems).toEqual(defaultFaqItems('en'));

    const sections = await pg.pool.query(
      "select count(*)::int as count from content_sections where page_key = 'home' and locale = 'en'",
    );
    expect(sections.rows[0].count).toBe(0);

    const faqRows = await pg.pool.query('select id, locale, draft_question from faq_items');
    expect(faqRows.rows).toEqual([
      { id: 'faq-default-en-1', locale: 'ar', draft_question: 'سؤال عربي مزروع' },
    ]);
  });

  test('R1-03: the public legal bundle returns the same approved document for ar and en', async () => {
    const values = extractPageValues('privacy', composePageContent('privacy', defaultSectionPayloads('privacy')));
    (values.publication as Record<string, unknown>).approved = true;
    (values.publication as Record<string, unknown>).effectiveDate = '2025-01-01';
    (values.publication as Record<string, unknown>).responsibleParty = 'Nokmel';
    const saved = await savePageDraft(
      { pageKey: 'privacy', locale: 'ar', expectedRevision: 0, values },
      { db: pg.db },
    );
    await publishPageContent(
      { pageKey: 'privacy', locale: 'ar', expectedRevision: saved.revision },
      { db: pg.db },
    );

    const arabic = await getPublicPageBundle('privacy', 'ar', { db: pg.db });
    const english = await getPublicPageBundle('privacy', 'en', { db: pg.db });
    expect(english.content).toEqual(arabic.content);
    expect(english.seo).toEqual(arabic.seo);
    expect(arabic.content.publication.approved).toBe(true);
    expect(arabic.content.publication.effectiveDate).toBe('2025-01-01');
    expect(arabic.content.page.sections.length).toBeGreaterThan(0);
    expect(arabic.content.en.sections.length).toBeGreaterThan(0);
  });

  test('R1-03: unsupported public locales and independent English legal publication stay rejected', async () => {
    expect(() => getPublicPageBundle('home', 'fr' as CmsLocale, { db: pg.db })).toThrow(CmsValidationError);
    await expect(
      savePageDraft(
        {
          pageKey: 'privacy',
          locale: 'en',
          expectedRevision: 0,
          values: extractPageValues('privacy', composePageContent('privacy', defaultSectionPayloads('privacy'))),
        },
        { db: pg.db },
      ),
    ).rejects.toThrow(CmsValidationError);
    await expect(
      publishPageContent({ pageKey: 'terms', locale: 'en', expectedRevision: 0 }, { db: pg.db }),
    ).rejects.toThrow(CmsValidationError);
    await expect(getEditorPageData('security', 'en', { db: pg.db })).resolves.toMatchObject({
      status: 'invalid',
    });
  });
});
