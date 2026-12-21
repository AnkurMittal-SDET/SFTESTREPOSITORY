import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.amazon.co.uk/');
  await page.getByRole('button', { name: 'Continue shopping' }).click();
  await page.locator('div:nth-child(2) > .a-section.a-spacing-none._bnBhY_tile-wrapper_28zca > .a-section._bnBhY_asin-container_EaHh8 > .a-section._bnBhY_asin-image-wrapper_3Ne5X > .a-spacing-none').first().click();
  await page.getByRole('link', { name: 'Amazon.co.uk' }).click();
});