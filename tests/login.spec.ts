import { test, expect } from '@playwright/test';
import { loginData } from '../test-data/login.data';
import { LoginPage } from '../pages/login.page';
import { DiaryPage } from '../pages/diary.page';

test.describe('Login tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    loginPage = new LoginPage(page);
  });

  test('TC-04: successful login with valid credentials', async ({ page }) => {
    // Arrange
    const validEmail = loginData.validEmail;
    const validPassword = loginData.validPassword;
    
    // Act
    await loginPage.login(validEmail, validPassword); 
  
    // Assert
    const diaryPage = new DiaryPage(page);
    await expect(page).toHaveURL(/\/diary$/);
    await expect(diaryPage.logoutButton).toBeVisible();
  });
});
