import { Page } from '@playwright/test';
import { TopMenuComponents } from '../components/top-menu.components';
import { NewProduct } from '../test-data/product.data';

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

  addNewProductMessage = this.page.getByRole('alert');

  async fillNewProductForm(product: NewProduct): Promise<void> {
    await this.newProductNameInput.fill(product.name);
    await this.newProductCaloriesInput.fill(product.kcal);
    await this.newProductProteinInput.fill(product.protein);
    await this.newProductFatInput.fill(product.fat);
    await this.newProductCarbsInput.fill(product.carbs);
  }

  async submitNewProductForm(product: NewProduct): Promise<void> {
    await this.fillNewProductForm(product);
    await this.addNewProductSubmitButton.click();
  }
}
