import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { loginData } from '../test-data/login.data';
import { DiaryPage } from '../pages/diary.page';
import { NewProductPage } from '../pages/newProduct.page';
import { NewProduct, productData } from '../test-data/product.data';
import { dateData } from '../test-data/date.data';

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
    await expect(newProductPage.addNewProductMessage).toBeVisible();
    await expect(newProductPage.addNewProductMessage).toContainText(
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
    await newProductPage.submitNewProductForm(product);
    await expect(newProductPage.addNewProductMessage).toContainText(
      product.name,
    );

    // Act
    await page.goBack();
    await expect(page).toHaveURL(/\/diary/);
    await diaryPage.searchInput.fill(product.name);

    // Assert
    await expect(diaryPage.productList).toBeVisible();
    await expect(diaryPage.productList).toContainText(product.kcal);
  });

  test('TC-12.3: custom product is not visible to another user', async ({
    page,
    browser,
  }) => {
    // Arrange: author (default page, logged in by beforeEach) saves the product
    const diaryPage = new DiaryPage(page);
    await diaryPage.topMenu.newProductLink.click();

    const product: NewProduct = {
      ...productData.customProduct,
      name: productData.uniqueProductName(),
    };
    await newProductPage.submitNewProductForm(product);
    await expect(newProductPage.addNewProductMessage).toContainText(
      product.name,
    );

    // Arrange: observer logs in in a separate browser context
    const observerContext = await browser.newContext();
    try {
      const observerPage = await observerContext.newPage();
      const observerLoginPage = new LoginPage(observerPage);
      const observerDiaryPage = new DiaryPage(observerPage);

      await observerPage.goto('/login');
      await observerLoginPage.login(
        loginData.observerEmail,
        loginData.validPassword,
      );

      // Act
      await observerDiaryPage.searchInput.fill(product.name);

      // Assert
      await expect(observerDiaryPage.emptyListMessage).toBeVisible();
      await expect(observerDiaryPage.productList).toHaveCount(0);
    } finally {
      await observerContext.close();
    }
  });

  test('TC-13.1: custom product is not visible to another user', async ({
    page,
  }) => {
    // Arrange
    const diaryPage = new DiaryPage(page);
    await diaryPage.topMenu.newProductLink.click();

    const product: NewProduct = {
      ...productData.customProduct,
      name: '',
    };

    // Act
    await newProductPage.submitNewProductForm(product);

    // Assert
    await expect(newProductPage.addNewProductMessage).toHaveText(
      'Nazwa produktu musi mieć od 1 do 200 znaków.',
    );
  });

  test('TC-13.2: unsuccessful add of a custom product with calories above the maximum (901)', async ({
    page,
  }) => {
    // Arrange
    const diaryPage = new DiaryPage(page);
    await diaryPage.topMenu.newProductLink.click();

    const product: NewProduct = {
      ...productData.customProduct,
      name: productData.uniqueProductName(),
      kcal: '901',
    };

    // Act
    await newProductPage.submitNewProductForm(product);

    // Assert
    await expect(newProductPage.addNewProductMessage).toHaveText(
      'Pole „Kalorie (kcal / 100 g)" musi być liczbą z zakresu 0–900.',
    );
  });

  test('TC-13.3: unsuccessful add of a custom product with protein above the maximum (101)', async ({
    page,
  }) => {
    // Arrange
    const diaryPage = new DiaryPage(page);
    await diaryPage.topMenu.newProductLink.click();

    const product: NewProduct = {
      ...productData.customProduct,
      name: productData.uniqueProductName(),
      protein: '101',
    };

    // Act
    await newProductPage.submitNewProductForm(product);

    // Assert
    await expect(newProductPage.addNewProductMessage).toHaveText(
      'Pole „Białko (g / 100 g)" musi być liczbą z zakresu 0–100.',
    );
  });
});
