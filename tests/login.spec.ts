import { test, expect } from '../fixtures';
import { loginData } from '../test-data/login.data';
import { protectedRoutes } from '../test-data/route.data';

test.describe('Login tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });
  test('TC-03: successful login with valid credentials', async ({
    loginPage,
    diaryPage,
    page,
  }) => {
    // Arrange
    const validEmail = loginData.validEmail;
    const validPassword = loginData.validPassword;

    // Act
    await loginPage.login(validEmail, validPassword);

    // Assert
    await expect(page).toHaveURL(/\/diary$/);
    await expect(diaryPage.topMenu.logoutButton).toBeVisible();
  });

  test('TC-04.1: unsuccessful login with existing email and incorrect password', async ({
    loginPage,
    page,
  }) => {
    // Arrange
    const validEmail = loginData.validEmail;
    const wrongPassword = loginData.mismatchedPassword;

    // Act
    await loginPage.submitLogin(validEmail, wrongPassword);

    // Assert
    await expect(loginPage.loginErrorMessage).toBeVisible();
    await expect(page).toHaveURL(/\/login$/);
  });

  test('TC-04.2: unsuccessful login with unregistered email', async ({
    loginPage,
    page,
  }) => {
    // Arrange
    const unregisteredEmail = loginData.uniqueEmail();
    const validPassword = loginData.validPassword;

    // Act
    await loginPage.submitLogin(unregisteredEmail, validPassword);

    // Assert
    await expect(loginPage.loginErrorMessage).toBeVisible();
    await expect(page).toHaveURL(/\/login$/);
  });

  test('TC-05.1: successful logout', async ({ loginPage, diaryPage, page }) => {
    // Arrange
    const validEmail = loginData.validEmail;
    const validPassword = loginData.validPassword;
    await loginPage.login(validEmail, validPassword);

    // Act
    await diaryPage.topMenu.logoutButton.click();

    // Assert
    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.loginPageHeader).toBeVisible();
  });

  for (const route of protectedRoutes) {
    test(`${route.id}: logged-out user cannot access ${route.name}`, async ({
      loginPage,
      diaryPage,
      page,
    }) => {
      // Arrange
      const validEmail = loginData.validEmail;
      const validPassword = loginData.validPassword;
      await loginPage.login(validEmail, validPassword);
      await diaryPage.topMenu.logoutButton.click();
      await expect(loginPage.loginPageHeader).toBeVisible();

      // Act
      await page.goto(route.path);

      // Assert
      await expect(page).toHaveURL(/\/login$/);
      await expect(loginPage.loginPageHeader).toBeVisible();
      await expect(diaryPage.topMenu.logoutButton).not.toBeVisible();
    });
  }

  test('TC-05.5: registration page is accessible without logging in', async ({
    registerPage,
    page,
  }) => {
    // Arrange: empty, as the test starts from the login page

    // Act
    await page.goto('/register');

    // Assert
    await expect(page).toHaveURL(/\/register$/);
    await expect(registerPage.registerPageHeader).toBeVisible();
  });
});
