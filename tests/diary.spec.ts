import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { loginData } from '../test-data/login.data';
import { DiaryPage } from '../pages/diary.page';
import { NewProductPage } from '../pages/newProduct.page';
import { dateData } from '../test-data/date.data';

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
    // Arrange: empty

    // Act
    await diaryPage.searchInput.fill('banan');
    await diaryPage.searchInput.clear();

    // Assert
    await expect(diaryPage.productList).not.toBeVisible();
  });

  test('TC-08: successful add a product to the diary', async ({ page }) => {
    // Arrange
    await diaryPage.gotoDate(dateData.TC_08);

    // Act
    await diaryPage.addProductToMeal('banan', 'breakfast', '200');

    // Assert
    await expect(
      diaryPage.breakfastMealSection.getByTestId('entry-row'),
    ).toBeVisible();
    await expect(diaryPage.dailySummarySection).toContainText('178');
    await expect(diaryPage.dayTotalProtein).toContainText('2.2');
    await expect(diaryPage.dayTotalFat).toContainText('0.6');
    await expect(diaryPage.dayTotalCarbs).toContainText('45.6');
  });

  test('TC-09.1: unsuccessful add of a product with weight below the minimum (0 g)', async ({
    page,
  }) => {
    // Arrange
    await diaryPage.gotoDate(dateData.TC_09_1);
    // Act
    await diaryPage.selectProduct('banan');
    await diaryPage.fillEntryForm('breakfast', '0');
    await diaryPage.submitEntry();

    // Assert
    await expect(diaryPage.entryFormError).toHaveText(
      'Gramatura musi być większa od 0.',
    );
    await expect(diaryPage.addEntryDialog).toBeVisible();
    await expect(
      diaryPage.breakfastMealSection.getByTestId('entry-row'),
    ).not.toBeVisible();
  });

  test('TC-09.2: successful add of a product with the minimum weight (1 g)', async ({
    page,
  }) => {
    // Arrange
    await diaryPage.gotoDate(dateData.TC_09_2);

    // Act
    await diaryPage.addProductToMeal('banan', 'breakfast', '1');

    // Assert
    await expect(diaryPage.entryFormError).not.toBeVisible();
    await expect(diaryPage.addEntryDialog).not.toBeVisible();
    await expect(
      diaryPage.breakfastMealSection.getByTestId('entry-row'),
    ).toBeVisible();
    await expect(diaryPage.dailySummarySection).toContainText('1');
  });

  test('TC-09.3: successful add of a product with the maximum weight (5000 g)', async ({
    page,
  }) => {
    // Arrange
    await diaryPage.gotoDate(dateData.TC_09_3);

    // Act
    await diaryPage.addProductToMeal('banan', 'breakfast', '5000');

    // Assert
    await expect(diaryPage.entryFormError).not.toBeVisible();
    await expect(diaryPage.addEntryDialog).not.toBeVisible();
    await expect(
      diaryPage.breakfastMealSection.getByTestId('entry-row'),
    ).toBeVisible();
    await expect(diaryPage.dailySummarySection).toContainText('4450');
  });

  test('TC-09.4: unsuccessful add of a product with weight above the maximum (5001 g)', async ({
    page,
  }) => {
    // Arrange
    await diaryPage.gotoDate(dateData.TC_09_4);
    // Act
    await diaryPage.selectProduct('banan');
    await diaryPage.fillEntryForm('breakfast', '5001');
    await diaryPage.submitEntry();

    // Assert
    await expect(diaryPage.entryFormError).toHaveText(
      'Gramatura nie może przekraczać 5000 g.',
    );
    await expect(diaryPage.addEntryDialog).toBeVisible();
    await expect(
      diaryPage.breakfastMealSection.getByTestId('entry-row'),
    ).not.toBeVisible();
  });

  test('TC-10.1: successful edit of an entry weight with a valid value', async ({
    page,
  }) => {
    // Arrange
    await diaryPage.gotoDate(dateData.TC_10_1);
    await diaryPage.addProductToMeal('banan', 'breakfast', '200');

    // Act
    await diaryPage.productInMealRow
      .getByRole('button', { name: 'Edytuj' })
      .click();
    await diaryPage.editProductWeight('150');

    // Assert
    await expect(diaryPage.editEntryFormError).not.toBeVisible();
    await expect(diaryPage.editEntryDialog).not.toBeVisible();
    await expect(diaryPage.dailySummarySection).toContainText('134');
    await expect(
      diaryPage.breakfastMealSection.getByTestId('entry-row'),
    ).toContainText('150 g');
  });

  test('TC-10.2: unsuccessful edit of an entry weight with a value out of range', async ({
    page,
  }) => {
    // Arrange
    await diaryPage.gotoDate(dateData.TC_10_2);
    await diaryPage.addProductToMeal('banan', 'breakfast', '200');

    // Act
    await diaryPage.productInMealRow
      .getByRole('button', { name: 'Edytuj' })
      .click();
    await diaryPage.fillEditProductWeightForm('0');

    // Assert
    await expect(diaryPage.editEntryFormError).toHaveText(
      'Gramatura musi być większa od 0.',
    );
    await expect(diaryPage.editEntryDialog).toBeVisible();
    await expect(diaryPage.dailySummarySection).toContainText('178');
    await expect(
      diaryPage.breakfastMealSection.getByTestId('entry-row'),
    ).toContainText('200 g');
  });

  test('TC-11.1: cancelling the deletion keeps the entry in the diary', async ({
    page,
  }) => {
    // Arrange
    await diaryPage.gotoDate(dateData.TC_11_1);
    await diaryPage.addProductToMeal('banan', 'breakfast', '200');

    // Act
    await diaryPage.productInMealRow
      .getByRole('button', { name: 'Usuń wpis' })
      .click();
    await diaryPage.cancelRemoveProductFromMeal();

    // Assert
    await expect(diaryPage.removeEntryDialog).not.toBeVisible();
    await expect(diaryPage.dailySummarySection).toContainText('178');
    await expect(
      diaryPage.breakfastMealSection.getByTestId('entry-row'),
    ).toContainText('200 g');
  });

  test('TC-11.2: confirming the deletion removes the entry from the diary', async ({
    page,
  }) => {
    // Arrange
    await diaryPage.gotoDate(dateData.TC_11_2);
    await diaryPage.addProductToMeal('banan', 'breakfast', '200');

    // Act
    await diaryPage.productInMealRow
      .getByRole('button', { name: 'Usuń wpis' })
      .click();
    await diaryPage.removeProductFromMeal();

    // Assert
    await expect(diaryPage.removeEntryDialog).not.toBeVisible();
    await expect(
      diaryPage.breakfastMealSection.getByTestId('entry-row'),
    ).not.toBeVisible();
    await expect(diaryPage.dailySummarySection).toContainText('0');
  });

  test('TC-14.1: successful navigation to the next day with the next day button', async ({
    page,
  }) => {
    // Arrange
    await diaryPage.gotoDate(dateData.TC_14_1_BASE);
    await diaryPage.addProductToMeal('banan', 'breakfast', '200');

    // Act
    await diaryPage.moveToNextDayButton.click();

    // Assert
    await expect(
      diaryPage.breakfastMealSection.getByTestId('entry-row'),
    ).not.toBeVisible();
    await expect(diaryPage.dailySummarySection).toContainText('0');
    await expect(diaryPage.diaryHeading).toHaveText(
      `Dziennik: ${dateData.TC_14_1_TARGET}`,
    );
    await expect(page).toHaveURL(
      new RegExp(`/diary\\?date=${dateData.TC_14_1_TARGET}$`),
    );
  });

  test('TC-14.2: successful navigation to the previous day with the previous day buttonn', async ({
    page,
  }) => {
    // Arrange
    await diaryPage.gotoDate(dateData.TC_14_2_BASE);
    await diaryPage.addProductToMeal('banan', 'breakfast', '200');
    await diaryPage.gotoDate(dateData.TC_14_2_START);
    await expect(page).toHaveURL(
      new RegExp(`/diary\\?date=${dateData.TC_14_2_START}$`),
    );
    await expect(
      diaryPage.breakfastMealSection.getByTestId('entry-row'),
    ).toHaveCount(0);

    // Act
    await diaryPage.moveToPreviousDayButton.click();

    // Assert
    await expect(page).toHaveURL(
      new RegExp(`/diary\\?date=${dateData.TC_14_2_BASE}$`),
    );
    await expect(diaryPage.diaryHeading).toHaveText(
      `Dziennik: ${dateData.TC_14_2_BASE}`,
    );
    await expect(
      diaryPage.breakfastMealSection.getByTestId('entry-row'),
    ).toHaveCount(1);
    await expect(
      diaryPage.breakfastMealSection.getByTestId('entry-row'),
    ).toContainText('Banan');
    await expect(
      diaryPage.breakfastMealSection.getByTestId('entry-row'),
    ).toContainText('200 g');
  });

  test('TC-14.3: successful navigation to a selected day with the date picker', async ({
    page,
  }) => {
    // Arrange
    await diaryPage.gotoDate(dateData.TC_14_3_BASE);
    await diaryPage.addProductToMeal('banan', 'breakfast', '200');
    await expect(
      diaryPage.breakfastMealSection.getByTestId('entry-row'),
    ).toHaveCount(1);

    // Act
    await diaryPage.selectedDateInput.fill(dateData.TC_14_3_TARGET);

    // Assert
    await expect(page).toHaveURL(
      new RegExp(`/diary\\?date=${dateData.TC_14_3_TARGET}$`),
    );
    await expect(diaryPage.diaryHeading).toHaveText(
      `Dziennik: ${dateData.TC_14_3_TARGET}`,
    );
    await expect(
      diaryPage.breakfastMealSection.getByTestId('entry-row'),
    ).toHaveCount(0);
  });

  test('TC-14.4.1: previous day button is disabled on the minimum date (2000-01-01)', async ({
    page,
  }) => {
    // Arrange

    // Act
    await diaryPage.gotoDate(dateData.minDate);

    // Assert
    await expect(diaryPage.moveToPreviousDayButton).toBeDisabled();
  });

  test('TC-14.4.2: next day button is disabled on the maximum date (2100-12-31)', async ({
    page,
  }) => {
    // Arrange

    // Act
    await diaryPage.gotoDate(dateData.maxDate);

    // Assert
    await expect(diaryPage.moveToNextDayButton).toBeDisabled();
  });

  test('TC-14.5.1: invalid date format in the URL shows the current day with an error message', async ({
    page,
  }) => {
    // Arrange
    await page.clock.setFixedTime(new Date('2031-03-15T12:00:00'));

    // Act
    await diaryPage.gotoDate(dateData.invalidFormatDate);

    // Assert
    await expect(diaryPage.errorMessage).toHaveText(
      'Nieprawidłowa data. Wyświetlono dzień bieżący.',
    );
    await expect(diaryPage.diaryHeading).toHaveText('Dziennik: 2031-03-15');
  });

  test('TC-14.5.2: date out of range in the URL shows the current day with an error message', async ({
    page,
  }) => {
    // Arrange
    await page.clock.setFixedTime(new Date('2031-03-15T12:00:00'));

    // Act
    await diaryPage.gotoDate(dateData.belowRangeDate);

    // Assert
    await expect(diaryPage.errorMessage).toHaveText(
      'Nieprawidłowa data. Wyświetlono dzień bieżący.',
    );
    await expect(diaryPage.diaryHeading).toHaveText('Dziennik: 2031-03-15');
  });

  test('TC-16: day summary shows zero totals for a day without entries', async ({
    page,
  }) => {
    // Arrange: empty

    // Act
    await diaryPage.gotoDate(dateData.emptyDay);

    // Assert
    await expect(diaryPage.dayTotalProtein).toHaveText('0');
    await expect(diaryPage.dayTotalFat).toHaveText('0');
    await expect(diaryPage.dayTotalCarbs).toHaveText('0');
    await expect(diaryPage.dayTotalCalories).toHaveText('0');
    await expect(diaryPage.dayTotalCalories).toHaveText('0');
  });
});
