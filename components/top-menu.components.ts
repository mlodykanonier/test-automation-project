import { type Locator, type Page } from '@playwright/test';

export class TopMenuComponents {
  readonly page: Page;
  readonly diaryLink: Locator;
  readonly newProductLink: Locator;
  readonly profileLink: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.diaryLink = page.getByRole('link', { name: 'Dziennik' });
    this.newProductLink = page.getByRole('link', { name: 'Nowy produkt' });
    this.profileLink = page.getByRole('link', { name: 'Profil' });
    this.logoutButton = page.getByRole('button', { name: 'Wyloguj' });
  }
}
