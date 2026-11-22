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
  emailAlreadyExistsError = this.page.getByText('Podany adres e-mail jest już');
  incorrectCharacterLengthError = this.page.getByText(
    'Hasło musi mieć od 8 do 128',
  );
  mismatchedPasswordsError = this.page.getByText('Hasła nie są zgodne');
  registerPageHeader = this.page.getByRole('heading', { name: 'Rejestracja' });
  async submitRegistration(
    email: string,
    password: string,
    confirmPassword: string = password,
  ): Promise<void> {
    await this.enterRegistrationCredentials(email, password, confirmPassword);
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
