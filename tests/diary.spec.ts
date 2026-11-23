import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { loginData } from '../test-data/login.data';
import { DiaryPage } from '../pages/diary.page';

test.describe('Diary tests', () => {
  let diaryPage: DiaryPage;

  test.beforeEach(async ({ page }) => {
    const validEmail = loginData.validEmail;
    const validPassword = loginData.validPassword;

    await page.goto('/');
    const loginPage = new LoginPage(page);
    await loginPage.login(validEmail, validPassword);

    diaryPage = new DiaryPage(page);
  });

  test('TC-06.1: successful product search with full query', async ({
    page,
  }) => {
    // Arrange
    const fullSearchQuery = 'banan';

    // Act
    await diaryPage.searchInput.fill(fullSearchQuery);

    // Assert
    await expect(diaryPage.productList).toBeVisible();
    await expect(diaryPage.productList).toContainText('89 kcal/100g');
  });

  test('TC-06.2: successful product search with partial query', async ({
    page,
  }) => {
    // Arrange
    const partialSearchQuery = 'ban';

    // Act
    await diaryPage.searchInput.fill(partialSearchQuery);

    // Assert
    await expect(diaryPage.productList).toBeVisible();
    await expect(diaryPage.productList).toContainText('89 kcal/100g');
  });

  test('TC-07.1: unsuccessful product search with random query', async ({
    page,
  }) => {
    // Arrange
    const randomSearchQuery = 'xyz123';

    // Act
    await diaryPage.searchInput.fill(randomSearchQuery);

    // Assert
    await expect(diaryPage.emptyListMessage).toBeVisible();
  });

  test('TC-07.2: successful product list clear', async ({ page }) => {
    // Arrange
    const fullSearchQuery = 'banan';

    // Act
    await diaryPage.searchInput.fill(fullSearchQuery);
    await diaryPage.searchInput.clear();

    // Assert
    await expect(diaryPage.productList).not.toBeVisible();
  });
});
