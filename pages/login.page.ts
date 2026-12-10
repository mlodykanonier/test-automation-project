import { type Locator, type Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly loginPageHeader: Locator;
  readonly loginErrorMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    this.emailInput = page.getByRole('textbox', { name: 'Email' });
    this.passwordInput = page.getByRole('textbox', { name: 'Hasło' });
    this.loginButton = page.getByRole('button', { name: 'Zaloguj się' });
    this.loginPageHeader = page.getByRole('heading', { name: 'Logowanie' });
    this.loginErrorMessage = page.getByRole('alert').filter({
      hasText: 'Nieprawidłowe dane logowania.',
    });
  }

  // happy path only: waits until the user lands on the diary
  async login(email: string, password: string): Promise<void> {
    await this.submitLogin(email, password);
    await this.page.waitForURL('**/diary');
  }
  async submitLogin(email: string, password: string): Promise<void> {
    await this.enterLoginCredentials(email, password);
    await this.loginButton.click();
  }

  async enterLoginCredentials(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
  }

  async goToRegisterPage(): Promise<void> {
    const registerLink = this.page.getByRole('link', {
      name: 'Zarejestruj się',
    });
    await registerLink.click();
  }
}
