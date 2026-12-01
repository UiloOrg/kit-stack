import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('stack：方向、数字间距、基线与分布', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const basic = page.locator('#basic .u-stack');
  await expect(basic).toHaveCSS('flex-direction', 'row');
  await expect(basic).toHaveAttribute('style', /gap: var\(--uilo-space-4\)/);

  const features = page.locator('#features .u-stack');
  await expect(features).toHaveCount(2);
  await expect(features.nth(0)).toHaveCSS('flex-wrap', 'wrap');
  await expect(features.nth(0)).toHaveCSS('justify-content', 'space-between');
  await expect(features.nth(1)).toHaveCSS('gap', '24px');
  await expect(features.nth(1)).toHaveCSS('align-items', 'baseline');
  await expect(features.nth(1)).toHaveCSS('justify-content', 'space-evenly');
  await captureStep(page, testInfo, '01-features');
  expect(errors).toEqual([]);
});
