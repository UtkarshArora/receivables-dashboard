import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('dashboard visual baseline and a11y smoke check', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1200 });
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });

  await page.addInitScript(() => {
    localStorage.setItem('dashboard-theme', 'light');
  });

  await page.goto('/');

  await expect(page).toHaveScreenshot('dashboard-home.png', {
    fullPage: true,
    maxDiffPixelRatio: 0.02
  });

  const a11yScanResults = await new AxeBuilder({ page }).analyze();
  expect(a11yScanResults.violations).toEqual([]);
});
