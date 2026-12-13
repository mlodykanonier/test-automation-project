import { test, loggedInTest, expect } from '../fixtures';
import { loginData } from '../test-data/login.data';
import { dateData } from '../test-data/date.data';

loggedInTest.describe('Profile tests', () => {
  loggedInTest(
    'TC-15.1: day summary shows remaining calories when the total is below the goal',
    async ({ diaryPage, profilePage }) => {
      // Arrange
      await diaryPage.topMenu.profileLink.click();
      await profilePage.saveProfileGoals({
        kcal: '2000',
        protein: '100',
        fat: '70',
        carbs: '250',
      });

      await diaryPage.openDiaryForDate(dateData.TC_15_1);

      // Act
      await diaryPage.addProductToMeal('banan', 'breakfast', '200');

      // Assert
      await expect(diaryPage.dailyRemainingCalories).toHaveText(
        'Pozostało: 1822 kcal',
      );
    },
  );

  loggedInTest(
    'TC-15.2: day summary shows zero remaining calories when the total equals the goal',
    async ({ diaryPage, profilePage }) => {
      // Arrange
      await diaryPage.topMenu.profileLink.click();
      await profilePage.saveProfileGoals({
        kcal: '178',
        protein: '10',
        fat: '7',
        carbs: '25',
      });

      await diaryPage.openDiaryForDate(dateData.TC_15_2);

      // Act
      await diaryPage.addProductToMeal('banan', 'breakfast', '200');

      // Assert
      await expect(diaryPage.dailyRemainingCalories).toHaveText(
        'Pozostało: 0 kcal',
      );
    },
  );

  loggedInTest(
    'TC-15.3: day summary shows exceeded calories when the total is above the goal',
    async ({ diaryPage, profilePage }) => {
      // Arrange
      await diaryPage.topMenu.profileLink.click();
      await profilePage.saveProfileGoals({
        kcal: '100',
        protein: '10',
        fat: '7',
        carbs: '7',
      });

      await diaryPage.openDiaryForDate(dateData.TC_15_3);

      // Act
      await diaryPage.addProductToMeal('banan', 'breakfast', '200');

      // Assert
      await expect(diaryPage.dailyRemainingCalories).toHaveText(
        'Przekroczono o 78 kcal',
      );
    },
  );
});

test.describe('Diary tests - observer account', () => {
  test.beforeEach(async ({ page, loginPage }) => {
    // ...login as the observer
    await page.goto('/');
    await loginPage.login(loginData.observerEmail, loginData.validPassword);
  });

  test('TC-15.4: day summary hides the remaining calories when no goal is set', async ({
    diaryPage,
  }) => {
    // Arrange: empty

    // Act: empty

    // Assert
    await expect(diaryPage.dayTotalCalories).toBeVisible();
    await expect(diaryPage.dailyRemainingCalories).not.toBeVisible();
  });
});
