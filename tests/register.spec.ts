import { test, expect } from '@playwright/test';
import { loginData } from '../test-data/login.data';
import { RegisterPage } from '../pages/register.page';
import { LoginPage } from '../pages/login.page';
import { DiaryPage } from '../pages/diary.page';

test.describe('Register tests', () => {
  let registerPage: RegisterPage;

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    registerPage = new RegisterPage(page);
    const loginPage = new LoginPage(page);
    await loginPage.goToRegisterPage();
  });

  test('TC-01: successful registration with valid data', async ({ page }) => {
    // Arrange
    const uniqueEmail = loginData.uniqueEmail;
    const validPassword = loginData.validPassword;

    // Act
    await registerPage.submitRegistration(
      loginData.uniqueEmail(),
      loginData.validPassword,
    );

    // Assert
    const diaryPage = new DiaryPage(page);
    await expect(page).toHaveURL(/\/diary$/);
    await expect(diaryPage.logoutButton).toBeVisible();
  });

  test('TC-02.1: registration with an already registered email', async ({
    page,
  }) => {
    // Arrange
    const registeredEmail = loginData.validEmail;
    const validPassword = loginData.validPassword;

    // Act
    await registerPage.submitRegistration(registeredEmail, validPassword);

    // Assert
    await expect(registerPage.emailAlreadyExistsError).toBeVisible();
  });

  test('TC-02.2: unsuccessful registration with too short password', async ({
    page,
  }) => {
    // Arrange
    const uniqueEmail = loginData.uniqueEmail;
    const shortPassword = loginData.shortPassword;

    // Act
    await registerPage.submitRegistration(
      loginData.uniqueEmail(),
      shortPassword,
    );

    // Assert
    await expect(registerPage.incorrectCharacterLengthError).toBeVisible();
  });

  test('TC-02.3: unsuccessful registration with too long password', async ({
    page,
  }) => {
    // Arrange
    const uniqueEmail = loginData.uniqueEmail;
    const tooLongPassword = loginData.tooLongPassword;

    // Act
    await registerPage.submitRegistration(
      loginData.uniqueEmail(),
      tooLongPassword,
    );

    // Assert
    await expect(registerPage.incorrectCharacterLengthError).toBeVisible();
  });

  test('TC-02.4: unsuccessful registration with mismatched passwords', async ({
    page,
  }) => {
    // Arrange
    const uniqueEmail = loginData.uniqueEmail;
    const validPassword = loginData.validPassword;
    const mismatchedPassword = loginData.mismatchedPassword;

    // Act
    await registerPage.submitRegistration(
      loginData.uniqueEmail(),
      validPassword,
      mismatchedPassword,
    );

    // Assert
    await expect(registerPage.mismatchedPasswordsError).toBeVisible();
  });
});
