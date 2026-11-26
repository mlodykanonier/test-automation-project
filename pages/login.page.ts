import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  emailInput = this.page.getByRole('textbox', { name: 'Email' });
  passwordInput = this.page.getByRole('textbox', { name: 'Hasło' });
  loginButton = this.page.getByRole('button', { name: 'Zaloguj się' });
  loginPageHeader = this.page.getByRole('heading', { name: 'Logowanie' });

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
