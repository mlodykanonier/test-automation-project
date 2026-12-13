import { test, loggedInTest, expect } from '../fixtures';
import { loginData } from '../test-data/login.data';
import { goalCases } from '../test-data/profile.data';

loggedInTest.describe('Profile tests', () => {
  loggedInTest.describe('Profile tests', () => {
    for (const goalCase of goalCases) {
      loggedInTest(
        `${goalCase.id}: day summary shows ${goalCase.name}`,
        async ({ diaryPage, profilePage }) => {
          // Arrange
          await diaryPage.topMenu.profileLink.click();
          await profilePage.saveProfileGoals(goalCase.goals);
          await diaryPage.openDiaryForDate(goalCase.date);

          // Act
          await diaryPage.addProductToMeal('banan', 'breakfast', '200');

          // Assert
          await expect(diaryPage.dailyRemainingCalories).toHaveText(
            goalCase.expected,
          );
        },
      );
    }
  });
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
