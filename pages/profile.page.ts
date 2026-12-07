import { type Locator, type Page } from '@playwright/test';
import { TopMenuComponents } from '../components/top-menu.components';

export class ProfilePage {
  readonly page: Page;
  readonly topMenu: TopMenuComponents;
  readonly profileHeader: Locator;
  readonly profileKcalInput: Locator;
  readonly profileProteinInput: Locator;
  readonly profileFatInput: Locator;
  readonly profileCarbsInput: Locator;
  readonly saveProfileGoalsButton: Locator;
  readonly alertMessage: Locator;
  readonly goalsSavedMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.topMenu = new TopMenuComponents(page);

    this.profileHeader = page.getByRole('heading', { name: 'Profil' });
    this.profileKcalInput = page.getByRole('spinbutton', {
      name: 'Cel kcal',
    });
    this.profileProteinInput = page.getByRole('spinbutton', {
      name: 'Cel białka (g)',
    });
    this.profileFatInput = page.getByRole('spinbutton', {
      name: 'Cel tłuszczów (g)',
    });
    this.profileCarbsInput = page.getByRole('spinbutton', {
      name: 'Cel węglowodanów (g)',
    });
    this.saveProfileGoalsButton = page.getByRole('button', {
      name: 'Zapisz cele',
    });
    this.alertMessage = page.getByRole('alert');
    this.goalsSavedMessage = page
      .getByRole('alert')
      .filter({ hasText: 'Cele zostały zapisane.' });
  }

  async fillProfileGoals(
    kcal: string,
    protein: string,
    fat: string,
    carbs: string,
  ): Promise<void> {
    await this.profileKcalInput.fill(kcal);
    await this.profileProteinInput.fill(protein);
    await this.profileFatInput.fill(fat);
    await this.profileCarbsInput.fill(carbs);
  }

  async saveProfileGoals(
    kcal: string,
    protein: string,
    fat: string,
    carbs: string,
  ): Promise<void> {
    await this.fillProfileGoals(kcal, protein, fat, carbs);
    await this.saveProfileGoalsButton.click();
    await this.goalsSavedMessage.waitFor();
  }
}
