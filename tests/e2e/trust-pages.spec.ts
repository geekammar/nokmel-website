import { expect, test } from '@playwright/test';

for (const path of ['/data-deletion', '/security']) {
  test(`public draft trust route ${path} is accessible without sign-in`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('main [lang="en"]').first()).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://nokmel.tech${path}`);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(page.locator('main a[href="/contact"]')).toBeVisible();
    await expect(page.locator('script[data-nokmel-ga]')).toHaveCount(0);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });
  test(`mobile footer links to ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.locator(`footer a[href="${path}"]:visible`).click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
  });
}
