import { expect, test } from '@playwright/test';

const marketing = ['/', '/features', '/pricing', '/join', '/contact'] as const;

for (const path of marketing) {
  test(`English marketing route ${path} preserves navigation and direction`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    const query = path === '/join' ? '?source=pricing&utm_source=qa' : '';
    await page.goto(path + query);
    await page.getByTestId('mobile-nav-toggle').click();
    await page.getByTestId('mobile-nav-panel').getByRole('link', { name: 'Read in English' }).click();
    const english = path === '/' ? '/en' : '/en' + path;
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    expect(new URL(page.url()).pathname).toBe(english);
    expect(new URL(page.url()).search).toBe(query);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).not.toContainText(/[\u0600-\u06ff]/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://nokmel.tech' + english);
    await expect(page.locator('link[hreflang="ar"]')).toHaveCount(1);
    await expect(page.locator('header a[href="/en/join"]')).toBeVisible();
    await expect(page.locator('footer a[href="/en/legal"]:visible')).toHaveCount(1);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    await page.getByTestId('mobile-nav-toggle').click();
    if (path !== '/join') await expect(page.getByTestId('mobile-nav-panel').locator(`a[href="${english}"]`)).toHaveAttribute('aria-current', 'page');
    await page.getByTestId('mobile-nav-panel').getByRole('link', { name: 'اقرأ بالعربية' }).click();
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    expect(new URL(page.url()).pathname).toBe(path);
    expect(new URL(page.url()).search).toBe(query);
  });
}

test('English primary and legal links stay in English', async ({ page }) => {
  await page.goto('/en');
  await expect(page.getByTestId('product-hero-copy').locator('a[href="/en/join"]')).toBeVisible();
  await expect(page.getByTestId('product-hero-copy').locator('a[href="/en/features"]')).toBeVisible();
  await expect(page.locator('main a[href="/en/contact"]').first()).toBeVisible();
  await page.goto('/en/legal');
  for (const route of ['privacy', 'terms', 'data-deletion', 'security']) {
    await expect(page.locator(`main a[href="/en/${route}"]`)).toBeVisible();
  }
  await page.goto('/en/privacy');
  await expect(page.locator('main a[href="/en/contact"]')).toBeVisible();
  await page.goto('/en/join');
  await expect(page.locator('main a[href="/en/privacy"]')).toBeVisible();
  await expect(page.locator('main')).not.toContainText('الخصوصية');
});
