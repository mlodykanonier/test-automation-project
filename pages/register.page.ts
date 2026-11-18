import { Page } from '@playwright/test';

export class RegisterPage {
  constructor(private page: Page) {}

  emailInput = this.page.getByRole('textbox', { name: 'Adres e-mail' });
  passwordInput = this.page.getByRole('textbox', {
    name: 'Hasło',
    exact: true,
  });
  confirmPasswordInput = this.page.getByRole('textbox', {
    name: 'Powtórz hasło',
  });
  registerButton = this.page.getByRole('button', { name: 'Zarejestruj się' });

  async submitRegistration(email: string, password: string): Promise<void> {
    await this.enterRegistrationCredentials(email, password, password);
    await this.registerButton.click();
  }

  async enterRegistrationCredentials(
    email: string,
    password: string,
    confirmPassword: string,
  ): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(confirmPassword);
  }
}
