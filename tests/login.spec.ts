import { test, expect } from '@playwright/test';
import { loginData } from '../test-data/login.data';
import { LoginPage } from '../pages/login.page';
import { DiaryPage } from '../pages/diary.page';
import { RegisterPage } from '../pages/register.page';

test.describe('Login tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    loginPage = new LoginPage(page);
  });

  test('TC-03: successful login with valid credentials', async ({ page }) => {
    // Arrange
    const validEmail = loginData.validEmail;
    const validPassword = loginData.validPassword;

    // Act
    await loginPage.login(validEmail, validPassword);

    // Assert
    const diaryPage = new DiaryPage(page);
    await expect(page).toHaveURL(/\/diary$/);
    await expect(diaryPage.topMenu.logoutButton).toBeVisible();
  });

  test('TC-04.1: unsuccessful login with existing email and incorrect password', async ({
    page,
  }) => {
    // Arrange
    const validEmail = loginData.validEmail;
    const wrongPassword = loginData.mismatchedPassword;

    // Act
    await loginPage.submitLogin(validEmail, wrongPassword);

    // Assert
    await expect(page.getByText('Nieprawidłowe dane logowania.')).toBeVisible();
    await expect(page).toHaveURL(/\/login$/);
  });

  test('TC-04.2: unsuccessful login with unregistered email', async ({
    page,
  }) => {
    // Arrange
    const unregisteredEmail = loginData.uniqueEmail();
    const validPassword = loginData.validPassword;

    // Act
    await loginPage.submitLogin(unregisteredEmail, validPassword);

    // Assert
    await expect(page.getByText('Nieprawidłowe dane logowania.')).toBeVisible();
    await expect(page).toHaveURL(/\/login$/);
  });

  test('TC-05.1: successful logout', async ({ page }) => {
    // Arrange
    const validEmail = loginData.validEmail;
    const validPassword = loginData.validPassword;
    await loginPage.login(validEmail, validPassword);

    // Act
    const diaryPage = new DiaryPage(page);
    await diaryPage.topMenu.logoutButton.click();

    // Assert
    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.loginPageHeader).toBeVisible();
  });

  test('TC-05.2: logged-out user cannot access the diary', async ({ page }) => {
    // Arrange
    const validEmail = loginData.validEmail;
    const validPassword = loginData.validPassword;
    await loginPage.login(validEmail, validPassword);

    // Act
    const diaryPage = new DiaryPage(page);
    await diaryPage.topMenu.logoutButton.click();
    await page.goto('/diary');

    // Assert
    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.loginPageHeader).toBeVisible();
    await expect(diaryPage.topMenu.logoutButton).not.toBeVisible();
  });

  test('TC-05.3: logged-out user cannot access the new product form', async ({
    page,
  }) => {
    // Arrange
    const validEmail = loginData.validEmail;
    const validPassword = loginData.validPassword;
    await loginPage.login(validEmail, validPassword);

    // Act
    const diaryPage = new DiaryPage(page);
    await diaryPage.topMenu.logoutButton.click();
    await page.goto('/products/new');

    // Assert
    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.loginPageHeader).toBeVisible();
    await expect(diaryPage.topMenu.logoutButton).not.toBeVisible();
  });

  test('TC-05.4: logged-out user cannot access the profile', async ({
    page,
  }) => {
    // Arrange
    const validEmail = loginData.validEmail;
    const validPassword = loginData.validPassword;
    await loginPage.login(validEmail, validPassword);

    // Act
    const diaryPage = new DiaryPage(page);
    await diaryPage.topMenu.logoutButton.click();
    await page.goto('/profile');

    // Assert
    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.loginPageHeader).toBeVisible();
    await expect(diaryPage.topMenu.logoutButton).not.toBeVisible();
  });

  test('TC-05.5: registration page is accessible without logging in', async ({
    page,
  }) => {
    // Arrange: empty, as the test starts from the login page

    // Act
    await page.goto('/register');

    // Assert
    const registerPage = new RegisterPage(page);
    await expect(page).toHaveURL(/\/register$/);
    await expect(registerPage.registerPageHeader).toBeVisible();
  });
});
