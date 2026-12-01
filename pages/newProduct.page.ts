import { Page } from '@playwright/test';
import { TopMenuComponents } from '../components/top-menu.components';

export class NewProductPage {
  constructor(private page: Page) {}

  topMenu = new TopMenuComponents(this.page);

  newProductNameInput = this.page.getByRole('textbox', {
    name: 'Nazwa produktu',
  });
  newProductCaloriesInput = this.page.getByRole('spinbutton', {
    name: 'Kalorie (kcal / 100 g)',
  });

  newProductProteinInput = this.page.getByRole('spinbutton', {
    name: 'Białko (g / 100 g)',
  });
  newProductFatInput = this.page.getByRole('spinbutton', {
    name: 'Tłuszcze (g / 100 g)',
  });
  newProductCarbsInput = this.page.getByRole('spinbutton', {
    name: 'Węglowodany (g / 100 g)',
  });
  addNewProductSubmitButton = this.page.getByRole('button', {
    name: 'Zapisz produkt',
  });

  addNewProductSuccessMessage = this.page.getByRole('alert');

  async fillNewProductForm(
    name: string,
    calories: string,
    protein: string,
    fat: string,
    carbs: string,
  ) {
    await this.newProductNameInput.fill(name);
    await this.newProductCaloriesInput.fill(calories);
    await this.newProductProteinInput.fill(protein);
    await this.newProductFatInput.fill(fat);
    await this.newProductCarbsInput.fill(carbs);
  }

  async submitNewProductForm(
    name: string,
    calories: string,
    protein: string,
    fat: string,
    carbs: string,
  ) {
    await this.fillNewProductForm(name, calories, protein, fat, carbs);
    await this.addNewProductSubmitButton.click();
  }
}
