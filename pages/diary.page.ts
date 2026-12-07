import { type Locator, type Page } from '@playwright/test';
import { TopMenuComponents } from '../components/top-menu.components';

export class DiaryPage {
  readonly page: Page;
  readonly topMenu: TopMenuComponents;
  readonly searchInput: Locator;
  readonly productList: Locator;
  readonly emptyListMessage: Locator;
  readonly mealSelectList: Locator;
  readonly productWeightInput: Locator;
  readonly addEntryDialog: Locator;
  readonly editEntryDialog: Locator;
  readonly removeEntryDialog: Locator;
  readonly addProductButton: Locator;
  readonly productInMealRow: Locator;
  readonly breakfastMealSection: Locator;
  readonly lunchMealSection: Locator;
  readonly dinnerMealSection: Locator;
  readonly snackMealSection: Locator;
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
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.topMenu = new TopMenuComponents(page);

    this.searchInput = page.getByRole('searchbox', { name: 'Szukaj produktu' });
    this.productList = page.getByTestId('product-item');
    this.emptyListMessage = page.getByText('Brak wyników');
    this.mealSelectList = page.getByLabel('Posiłek');
    this.productWeightInput = page.locator('#grams');
    this.addEntryDialog = page.getByRole('dialog', { name: 'Dodaj wpis' });
    this.editEntryDialog = page.getByRole('dialog', { name: 'Edytuj wpis' });
    this.removeEntryDialog = page.getByRole('dialog', {
      name: 'Potwierdź usunięcie',
    });
    this.addProductButton = page.getByRole('button', { name: 'Dodaj' });
    this.productInMealRow = page.getByTestId('entry-row');
    this.breakfastMealSection = page.getByTestId('meal-breakfast');
    this.lunchMealSection = page.getByTestId('meal-lunch');
    this.dinnerMealSection = page.getByTestId('meal-dinner');
    this.snackMealSection = page.getByTestId('meal-snack');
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
    this.saveEditedProductWeightButton = page.getByRole('button', {
      name: 'Zapisz',
    });
    this.removeEntryButton = page.getByRole('button', { name: 'Usuń wpis' });
    this.confirmRemoveEntryButton = this.removeEntryDialog.getByRole(
      'button',
      { name: 'Usuń' },
    );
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
    this.diaryHeading = page.locator('h1');
    this.errorMessage = page.getByRole('alert');
  }

  async selectProduct(productName: string): Promise<void> {
    await this.searchInput.fill(productName);
    await this.productList.filter({ hasText: productName }).first().click();
  }

  async fillEntryForm(mealType: string, weight: string): Promise<void> {
    await this.mealSelectList.selectOption(mealType);
    await this.productWeightInput.fill(weight);
  }

  async submitEntry(): Promise<void> {
    await this.addProductButton.click();
  }

  // happy path only: waits until the dialog closes
  async addProductToMeal(
    productName: string,
    mealType: string,
    weight: string,
  ): Promise<void> {
    await this.selectProduct(productName);
    await this.fillEntryForm(mealType, weight);
    await this.submitEntry();
    await this.addEntryDialog.waitFor({ state: 'hidden' });
  }

  async gotoDate(date: string): Promise<void> {
    await this.page.goto(`/diary?date=${date}`);
  }

  async fillEditProductWeightForm(newWeight: string): Promise<void> {
    await this.productWeightInput.fill(newWeight);
    await this.saveEditedProductWeightButton.click();
  }

  async editProductWeight(newWeight: string): Promise<void> {
    await this.fillEditProductWeightForm(newWeight);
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
}
