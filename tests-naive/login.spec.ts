// Naive version (Stage 2 experiment): no page objects, no fixtures, no shared helpers.
// Same scenarios, data and assertions as tests/login.spec.ts; locators and steps are
// written directly in every test.
import { test, expect } from '@playwright/test';
import { loginData } from '../test-data/login.data';

test.describe('Login tests (naive)', () => {
  test('TC-03: successful login with valid credentials', async ({ page }) => {
    // Arrange
    await page.goto('/');

    // Act
    await page
      .getByRole('textbox', { name: 'Email' })
      .fill(loginData.validEmail);
    await page
      .getByRole('textbox', { name: 'Hasło' })
      .fill(loginData.validPassword);
    await page.getByRole('button', { name: 'Zaloguj się' }).click();
    await page.waitForURL('**/diary');

    // Assert
    await expect(page).toHaveURL(/\/diary$/);
    await expect(page.getByRole('button', { name: 'Wyloguj' })).toBeVisible();
  });

  test('TC-04.1: unsuccessful login with existing email and incorrect password', async ({
    page,
  }) => {
    // Arrange
    await page.goto('/');

    // Act
    await page
      .getByRole('textbox', { name: 'Email' })
      .fill(loginData.validEmail);
    await page
      .getByRole('textbox', { name: 'Hasło' })
      .fill(loginData.mismatchedPassword);
    await page.getByRole('button', { name: 'Zaloguj się' }).click();

    // Assert
    await expect(
      page
        .getByRole('alert')
        .filter({ hasText: 'Nieprawidłowe dane logowania.' }),
    ).toBeVisible();
    await expect(page).toHaveURL(/\/login$/);
  });

  test('TC-04.2: unsuccessful login with unregistered email', async ({
    page,
  }) => {
    // Arrange
    await page.goto('/');

    // Act
    await page
      .getByRole('textbox', { name: 'Email' })
      .fill(loginData.uniqueEmail());
    await page
      .getByRole('textbox', { name: 'Hasło' })
      .fill(loginData.validPassword);
    await page.getByRole('button', { name: 'Zaloguj się' }).click();

    // Assert
    await expect(
      page
        .getByRole('alert')
        .filter({ hasText: 'Nieprawidłowe dane logowania.' }),
    ).toBeVisible();
    await expect(page).toHaveURL(/\/login$/);
  });
});
