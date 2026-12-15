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

type Account = { email: string; password: string };

// created once per worker
type WorkerFixtures = {
  // worker k uses tester-k, so parallel workers never share an account
  account: Account;
  // last account of the pool, read-only checks only
  observerAccount: Account;
};

// plain test: page objects and test accounts, no side effects
export const test = base.extend<PageObjects, WorkerFixtures>({
  account: [
    async ({}, use, workerInfo) => {
      await use({
        email: loginData.testerEmail(workerInfo.parallelIndex + 1),
        password: loginData.validPassword,
      });
    },
    { scope: 'worker' },
  ],
  observerAccount: [
    async ({}, use, workerInfo) => {
      await use({
        email: loginData.testerEmail(workerInfo.config.workers + 1),
        password: loginData.validPassword,
      });
    },
    { scope: 'worker' },
  ],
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

// the default page is logged in with the worker's account
export const loggedInTest = test.extend({
  page: async ({ page, account }, use) => {
    await page.goto('/');
    await new LoginPage(page).login(account.email, account.password);
    await use(page);
  },
});

export { expect } from '@playwright/test';
