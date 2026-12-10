import { type Locator, type Page } from '@playwright/test';
import { TopMenuComponents } from '../components/top-menu.components';
import { MealSectionComponents } from '../components/meal-section.components';

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export class DiaryPage {
  readonly page: Page;
  readonly topMenu: TopMenuComponents;
  readonly breakfastSection: MealSectionComponents;
  readonly searchInput: Locator;
  readonly productList: Locator;
  readonly emptyListMessage: Locator;
  readonly mealSelectList: Locator;
  readonly productWeightInput: Locator;
  readonly addEntryDialog: Locator;
  readonly editEntryDialog: Locator;
  readonly removeEntryDialog: Locator;
  readonly addProductButton: Locator;
  readonly dailySummarySection: Locator;
  readonly dayTotalProtein: Locator;
  readonly dayTotalFat: Locator;
  readonly dayTotalCarbs: Locator;
  readonly dayTotalCalories: Locator;
  readonly dailyRemainingCalories: Locator;
  readonly entryFormError: Locator;
  readonly editEntryFormError: Locator;
  readonly saveEditedProductWeightButton: Locator;
  readonly removeEntryButton: Locator;
  readonly confirmRemoveEntryButton: Locator;
  readonly cancelRemoveEntryButton: Locator;
  readonly moveToPreviousDayButton: Locator;
  readonly moveToNextDayButton: Locator;
  readonly selectedDateInput: Locator;
  readonly diaryHeading: Locator;
  readonly dateErrorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.topMenu = new TopMenuComponents(page);
    this.breakfastSection = new MealSectionComponents(
      page.getByTestId('meal-breakfast'),
    );
    this.searchInput = page.getByRole('searchbox', { name: 'Szukaj produktu' });
    this.productList = page.getByTestId('product-item');
    this.emptyListMessage = page.getByText('Brak wyników');
    this.mealSelectList = page.getByLabel('Posiłek');
    this.productWeightInput = page.getByLabel('Gramatura (g)');
    this.addEntryDialog = page.getByRole('dialog', { name: 'Dodaj wpis' });
    this.editEntryDialog = page.getByRole('dialog', { name: 'Edytuj wpis' });
    this.removeEntryDialog = page.getByRole('dialog', {
      name: 'Potwierdź usunięcie',
    });
    this.addProductButton = this.addEntryDialog.getByRole('button', {
      name: 'Dodaj',
      exact: true,
    });
    this.dailySummarySection = page.getByRole('region', {
      name: 'Podsumowanie dnia',
    });
    this.dayTotalProtein = page.getByTestId('day-total-protein');
    this.dayTotalFat = page.getByTestId('day-total-fat');
    this.dayTotalCarbs = page.getByTestId('day-total-carbs');
    this.dayTotalCalories = page.getByTestId('day-total-kcal');
    this.dailyRemainingCalories = page.getByTestId('day-remaining-kcal');
    this.entryFormError = this.addEntryDialog.getByRole('alert');
    this.editEntryFormError = this.editEntryDialog.getByRole('alert');
    this.saveEditedProductWeightButton = this.editEntryDialog.getByRole(
      'button',
      {
        name: 'Zapisz',
        exact: true,
      },
    );
    this.removeEntryButton = this.breakfastSection.entries.getByRole('button', {
      name: 'Usuń wpis',
    });
    this.confirmRemoveEntryButton = this.removeEntryDialog.getByRole('button', {
      name: 'Usuń',
    });
    this.cancelRemoveEntryButton = this.removeEntryDialog.getByRole('button', {
      name: 'Anuluj',
    });
    this.moveToPreviousDayButton = page.getByRole('button', {
      name: '← Poprzedni dzień',
    });
    this.moveToNextDayButton = page.getByRole('button', {
      name: 'Następny dzień →',
    });
    this.selectedDateInput = page.getByRole('textbox', { name: 'Data' });
    this.diaryHeading = page.getByRole('heading', { level: 1 });
    this.dateErrorMessage = page.getByRole('alert').filter({
      hasText: 'Nieprawidłowa data. Wyświetlono dzień bieżący.',
    });
  }

  async selectProduct(productName: string): Promise<void> {
    await this.searchInput.fill(productName);
    await this.productList.filter({ hasText: productName }).first().click();
  }

  async fillEntryForm(mealType: MealType, weight: string): Promise<void> {
    await this.mealSelectList.selectOption(mealType);
    await this.productWeightInput.fill(weight);
  }

  async submitEntry(): Promise<void> {
    await this.addProductButton.click();
  }

  // happy path only: waits until the dialog closes
  async addProductToMeal(
    productName: string,
    mealType: MealType,
    weight: string,
  ): Promise<void> {
    await this.selectProduct(productName);
    await this.fillEntryForm(mealType, weight);
    await this.submitEntry();
    await this.addEntryDialog.waitFor({ state: 'hidden' });
  }

  async openDiaryForDate(date: string): Promise<void> {
    await this.page.goto(`/diary?date=${date}`);
    await this.breakfastSection.root.waitFor();
  }

  async submitEditProductWeightForm(newWeight: string): Promise<void> {
    await this.productWeightInput.fill(newWeight);
    await this.saveEditedProductWeightButton.click();
  }

  async editProductWeight(newWeight: string): Promise<void> {
    await this.submitEditProductWeightForm(newWeight);
    await this.editEntryDialog.waitFor({ state: 'hidden' });
  }

  async cancelEntryRemoval(): Promise<void> {
    await this.removeEntryButton.click();
    await this.cancelRemoveEntryButton.click();
  }

  async confirmEntryRemoval(): Promise<void> {
    await this.removeEntryButton.click();
    await this.confirmRemoveEntryButton.click();
    await this.removeEntryDialog.waitFor({ state: 'hidden' });
  }

  async openEditEntryDialog(): Promise<void> {
    await this.breakfastSection.entries
      .getByRole('button', { name: 'Edytuj wpis' })
      .click();
  }
}
