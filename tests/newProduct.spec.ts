import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { loginData } from '../test-data/login.data';
import { DiaryPage } from '../pages/diary.page';
import { NewProductPage } from '../pages/newProduct.page';
import { NewProduct, productData } from '../test-data/product.data';

test.describe('Product tests', () => {
  let newProductPage: NewProductPage;

  test.beforeEach(async ({ page }) => {
    const validEmail = loginData.validEmail;
    const validPassword = loginData.validPassword;

    await page.goto('/');
    const loginPage = new LoginPage(page);
    await loginPage.login(validEmail, validPassword);

    newProductPage = new NewProductPage(page);
  });

  test('TC-12.1: successful add of a custom product', async ({ page }) => {
    // Arrange
    const diaryPage = new DiaryPage(page);
    await diaryPage.topMenu.newProductLink.click();

    const product: NewProduct = {
      ...productData.customProduct,
      name: productData.uniqueProductName(),
    };

    // Act
    await newProductPage.submitNewProductForm(product);

    // Assert
    await expect(newProductPage.addNewProductSuccessMessage).toBeVisible();
    await expect(newProductPage.addNewProductSuccessMessage).toContainText(
      product.name,
    );
  });

  test('TC-12.2: successful search of a custom product by its author', async ({
    page,
  }) => {
    // Arrange
    const diaryPage = new DiaryPage(page);
    await diaryPage.topMenu.newProductLink.click();

    const product: NewProduct = {
      ...productData.customProduct,
      name: productData.uniqueProductName(),
    };

    // Act
    await newProductPage.submitNewProductForm(product);
    await page.goBack();
    await expect(page).toHaveURL(/\/diary/);
    await diaryPage.searchInput.fill(product.name);

    // Assert
    await expect(diaryPage.productList).toBeVisible();
    await expect(diaryPage.productList).toContainText(product.kcal);
  });
});
