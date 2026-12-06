import { Page } from '@playwright/test';
import { TopMenuComponents } from '../components/top-menu.components';

export class ProfilePage {
  constructor(private page: Page) {}

  topMenu = new TopMenuComponents(this.page);

  profileHeader = this.page.getByRole('heading', { name: 'Profil' });
  profileKcalInput = this.page.getByRole('spinbutton', {
    name: 'Cel kcal',
  });
  profileProteinInput = this.page.getByRole('spinbutton', {
    name: 'Cel białka (g)',
  });
  profileFatInput = this.page.getByRole('spinbutton', {
    name: 'Cel tłuszczów (g)',
  });
  profileCarbsInput = this.page.getByRole('spinbutton', {
    name: 'Cel węglowodanów (g)',
  });
  saveProfileGoalsButton = this.page.getByRole('button', {
    name: 'Zapisz cele',
  });
  alertMessage = this.page.getByRole('alert');

  goalsSavedMessage = this.page
    .getByRole('alert')
    .filter({ hasText: 'Cele zostały zapisane.' });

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
