import { loggedInTest as test, expect } from '../fixtures';
import type { DiaryPage } from '../pages/diary.page';
import { dateData } from '../test-data/date.data';

const boundaryCases = [
  {
    id: 'TC-14.4.1',
    name: 'previous day button is disabled on the minimum date',
    date: dateData.minDate,
    button: (diaryPage: DiaryPage) => diaryPage.moveToPreviousDayButton,
  },
  {
    id: 'TC-14.4.2',
    name: 'next day button is disabled on the maximum date',
    date: dateData.maxDate,
    button: (diaryPage: DiaryPage) => diaryPage.moveToNextDayButton,
  },
];

test.describe('Diary tests', () => {
  test('TC-06.1: successful product search with full query', async ({
    diaryPage,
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
    diaryPage,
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
    diaryPage,
  }) => {
    // Arrange
    const randomSearchQuery = 'xyz123';

    // Act
    await diaryPage.searchInput.fill(randomSearchQuery);

    // Assert
    await expect(diaryPage.emptyListMessage).toBeVisible();
  });

  test('TC-07.2: successful product list clear', async ({ diaryPage }) => {
    // Arrange
    await diaryPage.searchInput.fill('banan');
    await expect(diaryPage.productList).toBeVisible();

    // Act
    await diaryPage.searchInput.clear();

    // Assert
    await expect(diaryPage.productList).not.toBeVisible();
  });

  test('TC-08: successful add a product to the diary', async ({
    diaryPage,
  }) => {
    // Arrange
    await diaryPage.openDiaryForDate(dateData.TC_08);

    // Act
    await diaryPage.addProductToMeal('banan', 'breakfast', '200');

    // Assert
    await expect(diaryPage.breakfastSection.entries).toBeVisible();
    await expect(diaryPage.dayTotalCalories).toHaveText('178');
    await expect(diaryPage.dayTotalProtein).toHaveText('2.2');
    await expect(diaryPage.dayTotalFat).toHaveText('0.6');
    await expect(diaryPage.dayTotalCarbs).toHaveText('45.6');
  });

  test('TC-09.1: unsuccessful add of a product with weight below the minimum (0 g)', async ({
    diaryPage,
  }) => {
    // Arrange
    await diaryPage.openDiaryForDate(dateData.TC_09_1);
    // Act
    await diaryPage.selectProduct('banan');
    await diaryPage.fillEntryForm('breakfast', '0');
    await diaryPage.submitEntry();

    // Assert
    await expect(diaryPage.entryFormError).toHaveText(
      'Gramatura musi być większa od 0.',
    );
    await expect(diaryPage.addEntryDialog).toBeVisible();
    await expect(diaryPage.breakfastSection.entries).not.toBeVisible();
  });

  test('TC-09.2: successful add of a product with the minimum weight (1 g)', async ({
    diaryPage,
  }) => {
    // Arrange
    await diaryPage.openDiaryForDate(dateData.TC_09_2);

    // Act
    await diaryPage.addProductToMeal('banan', 'breakfast', '1');

    // Assert
    await expect(diaryPage.entryFormError).not.toBeVisible();
    await expect(diaryPage.addEntryDialog).not.toBeVisible();
    await expect(diaryPage.breakfastSection.entries).toBeVisible();
    await expect(diaryPage.dayTotalCalories).toHaveText('1');
  });

  test('TC-09.3: successful add of a product with the maximum weight (5000 g)', async ({
    diaryPage,
  }) => {
    // Arrange
    await diaryPage.openDiaryForDate(dateData.TC_09_3);

    // Act
    await diaryPage.addProductToMeal('banan', 'breakfast', '5000');

    // Assert
    await expect(diaryPage.entryFormError).not.toBeVisible();
    await expect(diaryPage.addEntryDialog).not.toBeVisible();
    await expect(diaryPage.breakfastSection.entries).toBeVisible();
    await expect(diaryPage.dayTotalCalories).toHaveText('4450');
  });

  test('TC-09.4: unsuccessful add of a product with weight above the maximum (5001 g)', async ({
    diaryPage,
  }) => {
    // Arrange
    await diaryPage.openDiaryForDate(dateData.TC_09_4);
    // Act
    await diaryPage.selectProduct('banan');
    await diaryPage.fillEntryForm('breakfast', '5001');
    await diaryPage.submitEntry();

    // Assert
    await expect(diaryPage.entryFormError).toHaveText(
      'Gramatura nie może przekraczać 5000 g.',
    );
    await expect(diaryPage.addEntryDialog).toBeVisible();
    await expect(diaryPage.breakfastSection.entries).not.toBeVisible();
  });

  test('TC-10.1: successful edit of an entry weight with a valid value', async ({
    diaryPage,
  }) => {
    // Arrange
    await diaryPage.openDiaryForDate(dateData.TC_10_1);
    await diaryPage.addProductToMeal('banan', 'breakfast', '200');

    // Act
    await diaryPage.openEditEntryDialog();
    await diaryPage.editProductWeight('150');

    // Assert
    await expect(diaryPage.editEntryFormError).not.toBeVisible();
    await expect(diaryPage.editEntryDialog).not.toBeVisible();
    await expect(diaryPage.dayTotalCalories).toHaveText('134');
    await expect(diaryPage.breakfastSection.entries).toContainText('150 g');
  });

  test('TC-10.2: unsuccessful edit of an entry weight with a value out of range', async ({
    diaryPage,
  }) => {
    // Arrange
    await diaryPage.openDiaryForDate(dateData.TC_10_2);
    await diaryPage.addProductToMeal('banan', 'breakfast', '200');

    // Act
    await diaryPage.openEditEntryDialog();
    await diaryPage.submitEditProductWeightForm('0');

    // Assert
    await expect(diaryPage.editEntryFormError).toHaveText(
      'Gramatura musi być większa od 0.',
    );
    await expect(diaryPage.editEntryDialog).toBeVisible();
    await expect(diaryPage.dayTotalCalories).toHaveText('178');
    await expect(diaryPage.breakfastSection.entries).toContainText('200 g');
  });

  test('TC-11.1: cancelling the deletion keeps the entry in the diary', async ({
    diaryPage,
  }) => {
    // Arrange
    await diaryPage.openDiaryForDate(dateData.TC_11_1);
    await diaryPage.addProductToMeal('banan', 'breakfast', '200');

    // Act
    await diaryPage.cancelEntryRemoval();

    // Assert
    await expect(diaryPage.removeEntryDialog).not.toBeVisible();
    await expect(diaryPage.dayTotalCalories).toHaveText('178');
    await expect(diaryPage.breakfastSection.entries).toContainText('200 g');
  });

  test('TC-11.2: confirming the deletion removes the entry from the diary', async ({
    diaryPage,
  }) => {
    // Arrange
    await diaryPage.openDiaryForDate(dateData.TC_11_2);
    await diaryPage.addProductToMeal('banan', 'breakfast', '200');

    // Act
    await diaryPage.confirmEntryRemoval();

    // Assert
    await expect(diaryPage.removeEntryDialog).not.toBeVisible();
    await expect(diaryPage.breakfastSection.entries).not.toBeVisible();
    await expect(diaryPage.dayTotalCalories).toHaveText('0');
  });

  test('TC-14.1: successful navigation to the next day with the next day button', async ({
    diaryPage,
    page,
  }) => {
    // Arrange
    await diaryPage.openDiaryForDate(dateData.TC_14_1_BASE);
    await diaryPage.addProductToMeal('banan', 'breakfast', '200');

    // Act
    await diaryPage.moveToNextDayButton.click();

    // Assert
    await expect(diaryPage.breakfastSection.entries).not.toBeVisible();
    await expect(diaryPage.dayTotalCalories).toHaveText('0');
    await expect(diaryPage.diaryHeading).toHaveText(
      `Dziennik: ${dateData.TC_14_1_TARGET}`,
    );
    await expect(page).toHaveURL(
      new RegExp(`/diary\\?date=${dateData.TC_14_1_TARGET}$`),
    );
  });

  test('TC-14.2: successful navigation to the previous day with the previous day button', async ({
    diaryPage,
    page,
  }) => {
    // Arrange
    await diaryPage.openDiaryForDate(dateData.TC_14_2_BASE);
    await diaryPage.addProductToMeal('banan', 'breakfast', '200');
    await diaryPage.openDiaryForDate(dateData.TC_14_2_START);
    await expect(page).toHaveURL(
      new RegExp(`/diary\\?date=${dateData.TC_14_2_START}$`),
    );
    await expect(diaryPage.breakfastSection.entries).toHaveCount(0);

    // Act
    await diaryPage.moveToPreviousDayButton.click();

    // Assert
    await expect(page).toHaveURL(
      new RegExp(`/diary\\?date=${dateData.TC_14_2_BASE}$`),
    );
    await expect(diaryPage.diaryHeading).toHaveText(
      `Dziennik: ${dateData.TC_14_2_BASE}`,
    );
    await expect(diaryPage.breakfastSection.entries).toHaveCount(1);
    await expect(diaryPage.breakfastSection.entries).toContainText('Banan');
    await expect(diaryPage.breakfastSection.entries).toContainText('200 g');
  });

  test('TC-14.3: successful navigation to a selected day with the date picker', async ({
    diaryPage,
    page,
  }) => {
    // Arrange
    await diaryPage.openDiaryForDate(dateData.TC_14_3_BASE);
    await diaryPage.addProductToMeal('banan', 'breakfast', '200');
    await expect(diaryPage.breakfastSection.entries).toHaveCount(1);

    // Act
    await diaryPage.selectedDateInput.fill(dateData.TC_14_3_TARGET);

    // Assert
    await expect(page).toHaveURL(
      new RegExp(`/diary\\?date=${dateData.TC_14_3_TARGET}$`),
    );
    await expect(diaryPage.diaryHeading).toHaveText(
      `Dziennik: ${dateData.TC_14_3_TARGET}`,
    );
    await expect(diaryPage.breakfastSection.entries).toHaveCount(0);
  });

  for (const boundary of boundaryCases) {
    test(`${boundary.id}: ${boundary.name} (${boundary.date})`, async ({
      diaryPage,
    }) => {
      // Arrange
      await diaryPage.openDiaryForDate(boundary.date);

      // Assert
      await expect(boundary.button(diaryPage)).toBeDisabled();
    });
  }

  test('TC-14.5.1: invalid date format in the URL shows the current day with an error message', async ({
    diaryPage,
    page,
  }) => {
    // Arrange
    await page.clock.setFixedTime(new Date(`${dateData.fixedToday}T12:00:00`));

    // Act
    await diaryPage.openDiaryForDate(dateData.invalidFormatDate);

    // Assert
    await expect(diaryPage.dateErrorMessage).toHaveText(
      'Nieprawidłowa data. Wyświetlono dzień bieżący.',
    );
    await expect(diaryPage.diaryHeading).toHaveText(
      `Dziennik: ${dateData.fixedToday}`,
    );
  });

  test('TC-14.5.2: date out of range in the URL shows the current day with an error message', async ({
    diaryPage,
    page,
  }) => {
    // Arrange
    await page.clock.setFixedTime(new Date(`${dateData.fixedToday}T12:00:00`));

    // Act
    await diaryPage.openDiaryForDate(dateData.belowRangeDate);

    // Assert
    await expect(diaryPage.dateErrorMessage).toHaveText(
      'Nieprawidłowa data. Wyświetlono dzień bieżący.',
    );
    await expect(diaryPage.diaryHeading).toHaveText(
      `Dziennik: ${dateData.fixedToday}`,
    );
  });

  test('TC-16: day summary shows zero totals for a day without entries', async ({
    diaryPage,
  }) => {
    // Arrange: empty

    // Act
    await diaryPage.openDiaryForDate(dateData.emptyDay);

    // Assert
    await expect(diaryPage.dayTotalProtein).toHaveText('0');
    await expect(diaryPage.dayTotalFat).toHaveText('0');
    await expect(diaryPage.dayTotalCarbs).toHaveText('0');
    await expect(diaryPage.dayTotalCalories).toHaveText('0');
  });
});
