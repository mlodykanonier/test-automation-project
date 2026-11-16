import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  emailInput = this.page.getByRole('textbox', { name: 'Email' })
  passwordInput = this.page.getByRole('textbox', { name: 'Hasło' })
  loginButton = this.page.getByRole('button', { name: 'Zaloguj się' }) 

  async login(email: string, password: string): Promise<void> {
    await this.enterLoginCredentials(email, password);
    await this.loginButton.click();
  }

  async enterLoginCredentials(
    email: string,
    password: string,
  ): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
  }
}
