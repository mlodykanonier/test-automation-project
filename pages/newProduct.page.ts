import { type Locator, type Page } from '@playwright/test';
import { TopMenuComponents } from '../components/top-menu.components';
import { NewProduct } from '../test-data/product.data';

export class NewProductPage {
  readonly page: Page;
  readonly topMenu: TopMenuComponents;
  readonly newProductNameInput: Locator;
  readonly newProductCaloriesInput: Locator;
  readonly newProductProteinInput: Locator;
  readonly newProductFatInput: Locator;
  readonly newProductCarbsInput: Locator;
  readonly addNewProductSubmitButton: Locator;
  readonly addNewProductMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.topMenu = new TopMenuComponents(page);

    this.newProductNameInput = page.getByRole('textbox', {
      name: 'Nazwa produktu',
    });
    this.newProductCaloriesInput = page.getByRole('spinbutton', {
      name: 'Kalorie (kcal / 100 g)',
    });
    this.newProductProteinInput = page.getByRole('spinbutton', {
      name: 'Białko (g / 100 g)',
    });
    this.newProductFatInput = page.getByRole('spinbutton', {
      name: 'Tłuszcze (g / 100 g)',
    });
    this.newProductCarbsInput = page.getByRole('spinbutton', {
      name: 'Węglowodany (g / 100 g)',
    });
    this.addNewProductSubmitButton = page.getByRole('button', {
      name: 'Zapisz produkt',
    });
    this.addNewProductMessage = page.getByRole('alert');
  }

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

  // happy path only: waits until the success message with the product name appears
  async addProduct(product: NewProduct): Promise<void> {
    await this.submitNewProductForm(product);
    await this.addNewProductMessage.filter({ hasText: product.name }).waitFor();
  }
}
