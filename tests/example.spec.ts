import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('successful login with valid credentials', async ({ page }) => {
  await page
    .getByRole('textbox', { name: 'Email' })
    .fill('tester-1@nutrilog.test');
  await page.getByRole('textbox', { name: 'Hasło' }).fill('D7c96ff5@');
  await page.getByRole('button', { name: 'Zaloguj się' }).click();
  await expect(page).toHaveURL(/\/diary$/);
  await expect(page.getByRole('button', { name: 'Wyloguj' })).toBeVisible();
});
