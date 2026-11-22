import { Page } from '@playwright/test';

export class TopMenuComponents {
  constructor(private page: Page) {}

  diaryLink = this.page.getByRole('link', { name: 'Dziennik' });
  newProductLink = this.page.getByRole('link', { name: 'Nowy produkt' });
  logoutButton = this.page.getByRole('button', { name: 'Wyloguj' });
}
