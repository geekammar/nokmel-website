import { expect, test } from '@playwright/test';

for (const path of ['/data-deletion', '/security']) {
  test(`public approved trust route ${path} is accessible without sign-in`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.locator('main section[lang="en"]')).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://nokmel.tech${path}`);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(page.locator('main a[href="/contact"]')).toBeVisible();
    await expect(page.locator('main a[href^="mailto:"]')).toBeVisible();
    await expect(page.locator('main time')).toBeVisible();
    await expect(page.locator('main')).not.toContainText(/قيد الإعداد|إرشادات أولية/);
    await expect(page.locator('script[data-nokmel-ga]')).toHaveCount(0);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });
  test(`mobile footer legal hub leads to ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.locator('footer a[href="/legal"]:visible').click();
    await page.locator(`main a[href="${path}"]`).click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
  });
}

test('legal hub links to all four localized public policies', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto('/legal');
  for (const path of ['/privacy', '/terms', '/data-deletion', '/security']) {
    await expect(page.locator(`main a[href="${path}"]`)).toBeVisible();
  }
  for (const path of ['/privacy', '/terms']) {
    await page.goto(path);
    await expect(page.locator('main time')).toBeVisible();
    await expect(page.locator('main')).not.toContainText(/قيد الإعداد|إرشادات أولية/);
    await expect(page.locator('main a[href^="mailto:"]')).toBeVisible();
  }
});

test('public contact is functional and legal pages use a compact hierarchy', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 720 });
  await page.goto('/contact');
  await expect(page.getByTestId('contact-channels').locator('a[href^="mailto:"]')).toBeVisible();
  await expect(page.locator('main')).not.toContainText('لم تُحدَّد وسائل التواصل الرسمية بعد');
  await page.goto('/privacy');
  await expect(page.locator('main a[href="/legal"]')).toHaveCount(1);
  await expect(page.locator('main a[href="/terms"]')).toHaveCount(0);
  await expect(page.locator('main a[href="#section-1"]')).toBeVisible();
});

for (const path of ['/legal', '/privacy', '/terms', '/data-deletion', '/security']) {
  test(`language switch preserves page and direction: ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    await page.goto(path + '?source=test' + (path === '/legal' ? '' : '#section-1'));
    await page.getByTestId('mobile-nav-toggle').click();
    await page.getByTestId('mobile-nav-panel').getByRole('link', { name: 'Read in English' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    expect(new URL(page.url()).pathname).toBe('/en' + path);
    expect(new URL(page.url()).search).toBe('?source=test');
    if (path !== '/legal') expect(new URL(page.url()).hash).toBe('#section-1');
    await expect(page.locator('main h1')).not.toContainText(/[\u0600-\u06ff]/);
    await expect(page.locator('main section[lang="en"]')).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://nokmel.tech/en' + path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    await page.getByTestId('mobile-nav-toggle').click();
    await page.getByTestId('mobile-nav-panel').getByRole('link', { name: 'اقرأ بالعربية' }).click();
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    expect(new URL(page.url()).pathname).toBe(path);
  });
}
