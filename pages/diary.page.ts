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
  addProductButton = this.page.getByRole('button', { name: 'Dodaj' });
  productInMealRow = this.page.getByTestId('entry-row');
  breakfastMealSection = this.page.getByTestId('meal-breakfast');
  lunchMealSection = this.page.getByTestId('meal-lunch');
  dinnerMealSection = this.page.getByTestId('meal-dinner');
  snackMealSection = this.page.getByTestId('meal-snack');
  dailySummarySection = this.page.getByRole('region', { name: 'Podsumowanie dnia' });
  dayTotalProtein = this.page.getByTestId('day-total-protein');
  dayTotalFat = this.page.getByTestId('day-total-fat')
  dayTotalCarbs = this.page.getByTestId('day-total-carbs');
  
  async addProductToMeal(productName: string, mealType: string, weight: string): Promise<void> {
    await this.searchInput.fill(productName);
    await this.productList.click();
    await this.mealSelectList.selectOption(mealType);
    await this.productWeightInput.fill(weight);
    await this.addProductButton.click();
    await this.addEntryDialog.waitFor({ state: 'hidden' });
  }
}
