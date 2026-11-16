import { Page } from '@playwright/test';

export class DiaryPage {
  constructor(private page: Page) {}

  logoutButton = this.page.getByRole('button', { name: 'Wyloguj' });
}
