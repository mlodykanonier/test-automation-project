import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { RegisterPage } from '../pages/register.page';
import { DiaryPage } from '../pages/diary.page';
import { ProfilePage } from '../pages/profile.page';
import { NewProductPage } from '../pages/newProduct.page';
import { loginData } from '../test-data/login.data';

type PageObjects = {
  loginPage: LoginPage;
  registerPage: RegisterPage;
  diaryPage: DiaryPage;
  profilePage: ProfilePage;
  newProductPage: NewProductPage;
};

// plain test: page objects only, no side effects
export const test = base.extend<PageObjects>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
  diaryPage: async ({ page }, use) => {
    await use(new DiaryPage(page));
  },
  profilePage: async ({ page }, use) => {
    await use(new ProfilePage(page));
  },
  newProductPage: async ({ page }, use) => {
    await use(new NewProductPage(page));
  },
});

// the default page is logged in with the main test account
export const loggedInTest = test.extend({
  page: async ({ page }, use) => {
    await page.goto('/');
    await new LoginPage(page).login(
      loginData.validEmail,
      loginData.validPassword,
    );
    await use(page);
  },
});

export { expect } from '@playwright/test';
