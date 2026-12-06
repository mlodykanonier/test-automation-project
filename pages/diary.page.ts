import { Page } from '@playwright/test';
import { TopMenuComponents } from '../components/top-menu.components';

export class DiaryPage {
  constructor(private page: Page) {}

  topMenu = new TopMenuComponents(this.page);

  searchInput = this.page.getByRole('searchbox', { name: 'Szukaj produktu' });
  productList = this.page.getByTestId('product-item');
  emptyListMessage = this.page.getByText('Brak wyników');
  mealSelectList = this.page.getByLabel('Posiłek');
  productWeightInput = this.page.locator('#grams');
  addEntryDialog = this.page.getByRole('dialog', { name: 'Dodaj wpis' });
  editEntryDialog = this.page.getByRole('dialog', { name: 'Edytuj wpis' });
  removeEntryDialog = this.page.getByRole('dialog', {
    name: 'Potwierdź usunięcie',
  });
  addProductButton = this.page.getByRole('button', { name: 'Dodaj' });
  productInMealRow = this.page.getByTestId('entry-row');
  breakfastMealSection = this.page.getByTestId('meal-breakfast');
  lunchMealSection = this.page.getByTestId('meal-lunch');
  dinnerMealSection = this.page.getByTestId('meal-dinner');
  snackMealSection = this.page.getByTestId('meal-snack');
  dailySummarySection = this.page.getByRole('region', {
    name: 'Podsumowanie dnia',
  });
  dayTotalProtein = this.page.getByTestId('day-total-protein');
  dayTotalFat = this.page.getByTestId('day-total-fat');
  dayTotalCarbs = this.page.getByTestId('day-total-carbs');
  dayTotalCalories = this.page.getByTestId('day-total-kcal');
  dailyRemainingCalories = this.page.getByTestId('day-remaining-kcal');
  entryFormError = this.addEntryDialog.getByRole('alert');
  editEntryFormError = this.editEntryDialog.getByRole('alert');
  saveEditedProductWeightButton = this.page.getByRole('button', {
    name: 'Zapisz',
  });
  removeEntryButton = this.page.getByRole('button', { name: 'Usuń wpis' });
  confirmRemoveEntryButton = this.removeEntryDialog.getByRole('button', {
    name: 'Usuń',
  });
  cancelRemoveEntryButton = this.removeEntryDialog.getByRole('button', {
    name: 'Anuluj',
  });
  moveToPreviousDayButton = this.page.getByRole('button', {
    name: '← Poprzedni dzień',
  });
  moveToNextDayButton = this.page.getByRole('button', {
    name: 'Następny dzień →',
  });
  selectedDateInput = this.page.getByRole('textbox', { name: 'Data' });
  diaryHeading = this.page.locator('h1');
  errorMessage = this.page.getByRole('alert');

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

  async cancelRemoveProductFromMeal(): Promise<void> {
    await this.removeEntryButton.click();
    await this.cancelRemoveEntryButton.click();
  }

  async removeProductFromMeal(): Promise<void> {
    await this.removeEntryButton.click();
    await this.confirmRemoveEntryButton.click();
    await this.removeEntryDialog.waitFor({ state: 'hidden' });
  }
}
