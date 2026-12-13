import { type Locator, type Page } from '@playwright/test';

export class RegisterPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly registerButton: Locator;
  readonly emailAlreadyExistsError: Locator;
  readonly incorrectCharacterLengthError: Locator;
  readonly mismatchedPasswordsError: Locator;
  readonly registerPageHeader: Locator;

  constructor(page: Page) {
    this.page = page;

    this.emailInput = page.getByRole('textbox', { name: 'Adres e-mail' });
    this.passwordInput = page.getByRole('textbox', {
      name: 'Hasło',
      exact: true,
    });
    this.confirmPasswordInput = page.getByRole('textbox', {
      name: 'Powtórz hasło',
    });
    this.registerButton = page.getByRole('button', { name: 'Zarejestruj się' });
    this.emailAlreadyExistsError = page.getByText(
      'Podany adres e-mail jest już',
    );
    this.incorrectCharacterLengthError = page.getByText(
      'Hasło musi mieć od 8 do 128',
    );
    this.mismatchedPasswordsError = page.getByText('Hasła nie są zgodne');
    this.registerPageHeader = page.getByRole('heading', {
      name: 'Rejestracja',
    });
  }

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

  // happy path only: waits until the user lands on the diary
  async register(email: string, password: string): Promise<void> {
    await this.submitRegistration(email, password);
    await this.page.waitForURL('**/diary');
  }
}
