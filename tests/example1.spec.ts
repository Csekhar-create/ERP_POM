import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://google.com/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Google/);
});

test('has test1', async ({ page }) => {
  await page.goto('https://gmail.com/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Gmail/);
});

test('has title2', async ({ page }) => {
  await page.goto('https://facebook.com/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Facebook/);
}); 