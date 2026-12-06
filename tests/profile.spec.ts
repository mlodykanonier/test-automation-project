import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { DiaryPage } from '../pages/diary.page';
import { ProfilePage } from '../pages/profile.page';
import { loginData } from '../test-data/login.data';
import { dateData } from '../test-data/date.data';

test.describe('Profile tests', () => {
  let profilePage: ProfilePage;

  test.beforeEach(async ({ page }) => {
    // ...login as tester-1
    const validEmail = loginData.validEmail;
    const validPassword = loginData.validPassword;

    await page.goto('/');
    const loginPage = new LoginPage(page);
    await loginPage.login(validEmail, validPassword);

    profilePage = new ProfilePage(page);
  });

  test('TC-15.1: day summary shows remaining calories when the total is below the goal', async ({
    page,
  }) => {
    // Arrange
    const diaryPage = new DiaryPage(page);
    await diaryPage.topMenu.profileLink.click();
    await profilePage.saveProfileGoals('2000', '100', '70', '250');

    await diaryPage.gotoDate(dateData.TC_15_1);

    // Act
    await diaryPage.addProductToMeal('banan', 'breakfast', '200');

    // Assert
    await expect(diaryPage.dailyRemainingCalories).toHaveText(
      'Pozostało: 1822 kcal',
    );
  });

  test('TC-15.2: day summary shows zero remaining calories when the total equals the goal', async ({
    page,
  }) => {
    // Arrange
    const diaryPage = new DiaryPage(page);
    await diaryPage.topMenu.profileLink.click();
    await profilePage.saveProfileGoals('178', '10', '7', '25');

    await diaryPage.gotoDate(dateData.TC_15_2);

    // Act
    await diaryPage.addProductToMeal('banan', 'breakfast', '200');

    // Assert
    await expect(diaryPage.dailyRemainingCalories).toHaveText(
      'Pozostało: 0 kcal',
    );
  });

  test('TC-15.3: day summary shows exceeded calories when the total is above the goal', async ({
    page,
  }) => {
    // Arrange
    const diaryPage = new DiaryPage(page);
    await diaryPage.topMenu.profileLink.click();
    await profilePage.saveProfileGoals('100', '10', '7', '7');

    await diaryPage.gotoDate(dateData.TC_15_3);

    // Act
    await diaryPage.addProductToMeal('banan', 'breakfast', '200');

    // Assert
    await expect(diaryPage.dailyRemainingCalories).toHaveText(
      'Przekroczono o 78 kcal',
    );
  });
});

test.describe('Diary tests - observer account', () => {
  let profilePage: ProfilePage;
  test.beforeEach(async ({ page }) => {
    // ...login as the observer
    const validEmail = loginData.observerEmail;
    const validPassword = loginData.validPassword;

    await page.goto('/');
    const loginPage = new LoginPage(page);
    await loginPage.login(validEmail, validPassword);

    profilePage = new ProfilePage(page);
  });

  test('TC-15.4: day summary hides the remaining calories when no goal is set', async ({
    page,
  }) => {
    // Arrange: empty

    // Act: empty

    // Assert
    const diaryPage = new DiaryPage(page);
    await expect(diaryPage.dayTotalCalories).toBeVisible();
    await expect(diaryPage.dailyRemainingCalories).not.toBeVisible();
  });
});
