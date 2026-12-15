import { test, expect } from '../fixtures';
import { loginData } from '../test-data/login.data';

test.describe('Register tests', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    await page.goto('/');
    await loginPage.goToRegisterPage();
  });

  test('TC-01: successful registration with valid data', async ({
    registerPage,
    diaryPage,
    page,
  }) => {
    // Arrange
    const uniqueEmail = loginData.uniqueEmail();
    const validPassword = loginData.validPassword;

    // Act
    await registerPage.register(uniqueEmail, validPassword);

    // Assert
    await expect(page).toHaveURL(/\/diary$/);
    await expect(diaryPage.topMenu.logoutButton).toBeVisible();
  });

  test('TC-02.1: registration with an already registered email', async ({
    registerPage,
    account,
  }) => {
    // Arrange: an email of an existing pool account
    const registeredEmail = account.email;
    const validPassword = loginData.validPassword;

    // Act
    await registerPage.submitRegistration(registeredEmail, validPassword);

    // Assert
    await expect(registerPage.emailAlreadyExistsError).toBeVisible();
  });

  test('TC-02.2: unsuccessful registration with too short password', async ({
    registerPage,
  }) => {
    // Arrange
    const uniqueEmail = loginData.uniqueEmail();
    const shortPassword = loginData.shortPassword;

    // Act
    await registerPage.submitRegistration(uniqueEmail, shortPassword);

    // Assert
    await expect(registerPage.incorrectCharacterLengthError).toBeVisible();
  });

  test('TC-02.3: unsuccessful registration with too long password', async ({
    registerPage,
  }) => {
    // Arrange
    const uniqueEmail = loginData.uniqueEmail();
    const tooLongPassword = loginData.tooLongPassword;

    // Act
    await registerPage.submitRegistration(uniqueEmail, tooLongPassword);

    // Assert
    await expect(registerPage.incorrectCharacterLengthError).toBeVisible();
  });

  test('TC-02.4: unsuccessful registration with mismatched passwords', async ({
    registerPage,
  }) => {
    // Arrange
    const uniqueEmail = loginData.uniqueEmail();
    const validPassword = loginData.validPassword;
    const mismatchedPassword = loginData.mismatchedPassword;

    // Act
    await registerPage.submitRegistration(
      uniqueEmail,
      validPassword,
      mismatchedPassword,
    );

    // Assert
    await expect(registerPage.mismatchedPasswordsError).toBeVisible();
  });
});
