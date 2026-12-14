// Naive version (Stage 2 experiment): no page objects, no fixtures, no shared helpers.
// Same scenarios, data and assertions as tests/diary.spec.ts; locators and steps
// (including logging in) are written directly in every test.
import { test, expect } from '@playwright/test';
import { loginData } from '../test-data/login.data';
import { dateData } from '../test-data/date.data';

test.describe('Diary tests (naive)', () => {
  test('TC-08: successful add a product to the diary', async ({ page }) => {
    // Arrange
    await page.goto('/');
    await page
      .getByRole('textbox', { name: 'Email' })
      .fill(loginData.validEmail);
    await page
      .getByRole('textbox', { name: 'Hasło' })
      .fill(loginData.validPassword);
    await page.getByRole('button', { name: 'Zaloguj się' }).click();
    await page.waitForURL('**/diary');
    await page.goto(`/diary?date=${dateData.TC_08}`);
    await page.getByTestId('meal-breakfast').waitFor();

    // Act
    await page.getByRole('searchbox', { name: 'Szukaj produktu' }).fill('banan');
    await page
      .getByTestId('product-item')
      .filter({ hasText: 'banan' })
      .first()
      .click();
    await page.getByLabel('Posiłek').selectOption('breakfast');
    await page.getByLabel('Gramatura (g)').fill('200');
    await page
      .getByRole('dialog', { name: 'Dodaj wpis' })
      .getByRole('button', { name: 'Dodaj', exact: true })
      .click();
    await page
      .getByRole('dialog', { name: 'Dodaj wpis' })
      .waitFor({ state: 'hidden' });

    // Assert
    await expect(
      page.getByTestId('meal-breakfast').getByTestId('entry-row'),
    ).toBeVisible();
    await expect(page.getByTestId('day-total-kcal')).toHaveText('178');
    await expect(page.getByTestId('day-total-protein')).toHaveText('2.2');
    await expect(page.getByTestId('day-total-fat')).toHaveText('0.6');
    await expect(page.getByTestId('day-total-carbs')).toHaveText('45.6');
  });

  test('TC-10.1: successful edit of an entry weight with a valid value', async ({
    page,
  }) => {
    // Arrange
    await page.goto('/');
    await page
      .getByRole('textbox', { name: 'Email' })
      .fill(loginData.validEmail);
    await page
      .getByRole('textbox', { name: 'Hasło' })
      .fill(loginData.validPassword);
    await page.getByRole('button', { name: 'Zaloguj się' }).click();
    await page.waitForURL('**/diary');
    await page.goto(`/diary?date=${dateData.TC_10_1}`);
    await page.getByTestId('meal-breakfast').waitFor();
    await page.getByRole('searchbox', { name: 'Szukaj produktu' }).fill('banan');
    await page
      .getByTestId('product-item')
      .filter({ hasText: 'banan' })
      .first()
      .click();
    await page.getByLabel('Posiłek').selectOption('breakfast');
    await page.getByLabel('Gramatura (g)').fill('200');
    await page
      .getByRole('dialog', { name: 'Dodaj wpis' })
      .getByRole('button', { name: 'Dodaj', exact: true })
      .click();
    await page
      .getByRole('dialog', { name: 'Dodaj wpis' })
      .waitFor({ state: 'hidden' });

    // Act
    await page
      .getByTestId('meal-breakfast')
      .getByTestId('entry-row')
      .getByRole('button', { name: 'Edytuj wpis' })
      .click();
    await page.getByLabel('Gramatura (g)').fill('150');
    await page
      .getByRole('dialog', { name: 'Edytuj wpis' })
      .getByRole('button', { name: 'Zapisz', exact: true })
      .click();
    await page
      .getByRole('dialog', { name: 'Edytuj wpis' })
      .waitFor({ state: 'hidden' });

    // Assert
    await expect(
      page.getByRole('dialog', { name: 'Edytuj wpis' }).getByRole('alert'),
    ).not.toBeVisible();
    await expect(
      page.getByRole('dialog', { name: 'Edytuj wpis' }),
    ).not.toBeVisible();
    await expect(page.getByTestId('day-total-kcal')).toHaveText('134');
    await expect(
      page.getByTestId('meal-breakfast').getByTestId('entry-row'),
    ).toContainText('150 g');
  });

  test('TC-10.2: unsuccessful edit of an entry weight with a value out of range', async ({
    page,
  }) => {
    // Arrange
    await page.goto('/');
    await page
      .getByRole('textbox', { name: 'Email' })
      .fill(loginData.validEmail);
    await page
      .getByRole('textbox', { name: 'Hasło' })
      .fill(loginData.validPassword);
    await page.getByRole('button', { name: 'Zaloguj się' }).click();
    await page.waitForURL('**/diary');
    await page.goto(`/diary?date=${dateData.TC_10_2}`);
    await page.getByTestId('meal-breakfast').waitFor();
    await page.getByRole('searchbox', { name: 'Szukaj produktu' }).fill('banan');
    await page
      .getByTestId('product-item')
      .filter({ hasText: 'banan' })
      .first()
      .click();
    await page.getByLabel('Posiłek').selectOption('breakfast');
    await page.getByLabel('Gramatura (g)').fill('200');
    await page
      .getByRole('dialog', { name: 'Dodaj wpis' })
      .getByRole('button', { name: 'Dodaj', exact: true })
      .click();
    await page
      .getByRole('dialog', { name: 'Dodaj wpis' })
      .waitFor({ state: 'hidden' });

    // Act
    await page
      .getByTestId('meal-breakfast')
      .getByTestId('entry-row')
      .getByRole('button', { name: 'Edytuj wpis' })
      .click();
    await page.getByLabel('Gramatura (g)').fill('0');
    await page
      .getByRole('dialog', { name: 'Edytuj wpis' })
      .getByRole('button', { name: 'Zapisz', exact: true })
      .click();

    // Assert
    await expect(
      page.getByRole('dialog', { name: 'Edytuj wpis' }).getByRole('alert'),
    ).toHaveText('Gramatura musi być większa od 0.');
    await expect(page.getByRole('dialog', { name: 'Edytuj wpis' })).toBeVisible();
    await expect(page.getByTestId('day-total-kcal')).toHaveText('178');
    await expect(
      page.getByTestId('meal-breakfast').getByTestId('entry-row'),
    ).toContainText('200 g');
  });

  test('TC-11.1: cancelling the deletion keeps the entry in the diary', async ({
    page,
  }) => {
    // Arrange
    await page.goto('/');
    await page
      .getByRole('textbox', { name: 'Email' })
      .fill(loginData.validEmail);
    await page
      .getByRole('textbox', { name: 'Hasło' })
      .fill(loginData.validPassword);
    await page.getByRole('button', { name: 'Zaloguj się' }).click();
    await page.waitForURL('**/diary');
    await page.goto(`/diary?date=${dateData.TC_11_1}`);
    await page.getByTestId('meal-breakfast').waitFor();
    await page.getByRole('searchbox', { name: 'Szukaj produktu' }).fill('banan');
    await page
      .getByTestId('product-item')
      .filter({ hasText: 'banan' })
      .first()
      .click();
    await page.getByLabel('Posiłek').selectOption('breakfast');
    await page.getByLabel('Gramatura (g)').fill('200');
    await page
      .getByRole('dialog', { name: 'Dodaj wpis' })
      .getByRole('button', { name: 'Dodaj', exact: true })
      .click();
    await page
      .getByRole('dialog', { name: 'Dodaj wpis' })
      .waitFor({ state: 'hidden' });

    // Act
    await page
      .getByTestId('meal-breakfast')
      .getByTestId('entry-row')
      .getByRole('button', { name: 'Usuń wpis' })
      .click();
    await page
      .getByRole('dialog', { name: 'Potwierdź usunięcie' })
      .getByRole('button', { name: 'Anuluj' })
      .click();

    // Assert
    await expect(
      page.getByRole('dialog', { name: 'Potwierdź usunięcie' }),
    ).not.toBeVisible();
    await expect(page.getByTestId('day-total-kcal')).toHaveText('178');
    await expect(
      page.getByTestId('meal-breakfast').getByTestId('entry-row'),
    ).toContainText('200 g');
  });

  test('TC-11.2: confirming the deletion removes the entry from the diary', async ({
    page,
  }) => {
    // Arrange
    await page.goto('/');
    await page
      .getByRole('textbox', { name: 'Email' })
      .fill(loginData.validEmail);
    await page
      .getByRole('textbox', { name: 'Hasło' })
      .fill(loginData.validPassword);
    await page.getByRole('button', { name: 'Zaloguj się' }).click();
    await page.waitForURL('**/diary');
    await page.goto(`/diary?date=${dateData.TC_11_2}`);
    await page.getByTestId('meal-breakfast').waitFor();
    await page.getByRole('searchbox', { name: 'Szukaj produktu' }).fill('banan');
    await page
      .getByTestId('product-item')
      .filter({ hasText: 'banan' })
      .first()
      .click();
    await page.getByLabel('Posiłek').selectOption('breakfast');
    await page.getByLabel('Gramatura (g)').fill('200');
    await page
      .getByRole('dialog', { name: 'Dodaj wpis' })
      .getByRole('button', { name: 'Dodaj', exact: true })
      .click();
    await page
      .getByRole('dialog', { name: 'Dodaj wpis' })
      .waitFor({ state: 'hidden' });

    // Act
    await page
      .getByTestId('meal-breakfast')
      .getByTestId('entry-row')
      .getByRole('button', { name: 'Usuń wpis' })
      .click();
    await page
      .getByRole('dialog', { name: 'Potwierdź usunięcie' })
      .getByRole('button', { name: 'Usuń' })
      .click();
    await page
      .getByRole('dialog', { name: 'Potwierdź usunięcie' })
      .waitFor({ state: 'hidden' });

    // Assert
    await expect(
      page.getByRole('dialog', { name: 'Potwierdź usunięcie' }),
    ).not.toBeVisible();
    await expect(
      page.getByTestId('meal-breakfast').getByTestId('entry-row'),
    ).not.toBeVisible();
    await expect(page.getByTestId('day-total-kcal')).toHaveText('0');
  });
});
